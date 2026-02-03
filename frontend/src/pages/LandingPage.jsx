import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, AlertTriangle, CheckCircle, Droplet, ArrowRight, Activity } from 'lucide-react'
import ThemeToggle from '../components/ThemeToggle'
import api from '../api'

export default function LandingPage() {
  const navigate = useNavigate()
  const [areaStatus, setAreaStatus] = useState('loading')
  const [activeReports, setActiveReports] = useState([])
  const [reportedIssues, setReportedIssues] = useState([])
  const [statistics, setStatistics] = useState({})
  const [userLocation, setUserLocation] = useState(null)
  const [showStatusPopup, setShowStatusPopup] = useState(true)
  const [contaminatedAreas, setContaminatedAreas] = useState([])
  const [nearbyContaminatedAreas, setNearbyContaminatedAreas] = useState([])
  const [locationStatus, setLocationStatus] = useState('loading')

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    if (typeof lat1 !== 'number' || typeof lon1 !== 'number' ||
      typeof lat2 !== 'number' || typeof lon2 !== 'number') {
      console.error('Invalid coordinate types:', { lat1, lon1, lat2, lon2 })
      return Infinity
    }

    if (Math.abs(lat1) > 90 || Math.abs(lon1) > 180 ||
      Math.abs(lat2) > 90 || Math.abs(lon2) > 180) {
      console.error('Coordinates out of valid range:', { lat1, lon1, lat2, lon2 })
      return Infinity
    }

    const R = 6371
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLon = (lon2 - lon1) * Math.PI / 180
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    const distance = R * c

    return distance
  }

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setUserLocation({ latitude, longitude })
          setLocationStatus('granted')
          fetchAreaStatus(latitude, longitude)
        },
        (error) => {
          setLocationStatus('denied')
        },
        {
          enableHighAccuracy: false,
          timeout: 10000,
          maximumAge: 300000
        }
      )
    }

    fetchActiveReports()
    fetchReportedIssues()
    fetchStatistics()
    fetchContaminatedAreas()
  }, [])

  useEffect(() => {
    if (userLocation) {
      fetchContaminatedAreas()
    }
  }, [userLocation])

  const fetchAreaStatus = async (lat, lon) => {
    try {
      const response = await api.get('/water-quality/area-status', {
        params: { latitude: lat, longitude: lon, radius: 1 }
      })
      setAreaStatus(response.data.status)
    } catch (error) {
      setAreaStatus('unknown')
    }
  }

  const fetchActiveReports = async () => {
    try {
      const response = await api.get('/water-quality/active-reports')
      setActiveReports(Object.values(response.data.data || {}))
    } catch (error) {
      console.error('Error fetching active reports:', error)
    }
  }

  const fetchReportedIssues = async () => {
    try {
      const response = await api.get('/reporting/reported-issues')
      setReportedIssues(Object.values(response.data.data || {}))
    } catch (error) {
      console.error('Error fetching reported issues:', error)
    }
  }

  const fetchStatistics = async () => {
    try {
      const response = await api.get('/water-quality/statistics')
      setStatistics(response.data)
    } catch (error) {
      console.error('Error fetching statistics:', error)
    }
  }

  const fetchContaminatedAreas = async () => {
    try {
      const response = await api.get('/phc/contaminated-areas')
      const areas = Object.values(response.data.data || [])

      setContaminatedAreas(areas)

      if (userLocation) {
        const nearby = []
        areas.forEach(area => {
          if (typeof area.latitude !== 'number' || typeof area.longitude !== 'number') {
            return
          }

          const distance = calculateDistance(
            userLocation.latitude,
            userLocation.longitude,
            area.latitude,
            area.longitude
          )

          if (distance <= 2) {
            area.distance = distance
            nearby.push(area)
          }
        })

        setNearbyContaminatedAreas(nearby)
      }
    } catch (error) {
      console.error('Error fetching contaminated areas:', error)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header - Lusion Style */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b" style={{ borderColor: 'var(--border-secondary)' }}>
        <nav className="container mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3 animate-fade-in">
            <Droplet style={{ color: 'var(--text-primary)' }} size={28} strokeWidth={1.5} />
            <h1 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>LUIT</h1>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button onClick={() => navigate('/login')} className="btn btn-secondary">
              Login
            </button>
            <button onClick={() => navigate('/report')} className="btn btn-primary">
              Report Issue
            </button>
          </div>
        </nav>
      </header>

      {/* Status Popup - Minimalist */}
      {showStatusPopup && (
        <div className="fixed inset-0 flex items-center justify-center z-50 backdrop-blur-sm" style={{ background: 'rgba(0, 0, 0, 0.8)' }}>
          <div className="card max-w-md w-full mx-4 animate-fade-in">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Area Status</h2>
              <button
                onClick={() => setShowStatusPopup(false)}
                className="transition-colors text-2xl leading-none"
                style={{ color: 'var(--text-tertiary)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-tertiary)'}
              >
                ×
              </button>
            </div>

            <div className={`p-6 rounded-lg mb-6 flex items-center gap-4 border ${areaStatus === 'clean'
              ? 'bg-green-500 bg-opacity-10 border-green-500'
              : areaStatus === 'contaminated'
                ? 'bg-red-500 bg-opacity-10 border-red-500'
                : 'bg-yellow-500 bg-opacity-10 border-yellow-500'
              }`}>
              {areaStatus === 'clean' ? (
                <CheckCircle className="text-green-500 flex-shrink-0" size={36} strokeWidth={1.5} />
              ) : areaStatus === 'contaminated' ? (
                <AlertTriangle className="text-red-500 flex-shrink-0" size={36} strokeWidth={1.5} />
              ) : (
                <Droplet className="text-yellow-500 flex-shrink-0" size={36} strokeWidth={1.5} />
              )}
              <div>
                <h3 className="font-bold text-lg mb-1" style={{ color: 'var(--text-primary)' }}>
                  {areaStatus === 'clean' ? 'Clean Water' : areaStatus === 'contaminated' ? 'Contaminated' : 'Unknown'}
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Current status at your location</p>
              </div>
            </div>

            <button
              onClick={() => setShowStatusPopup(false)}
              className="btn btn-primary w-full"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <main className="pt-32 pb-20">
        <section className="container mx-auto px-6 mb-32">
          <div className="max-w-4xl animate-fade-in">
            <h1 className="mb-6 leading-tight" style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: '700',
              letterSpacing: '-0.02em',
              lineHeight: '1.2',
              color: 'var(--text-primary)'
            }}>
              Clean Water for Everyone
            </h1>
            <p className="text-xl mb-8 max-w-2xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              A community-driven platform to report and track water quality issues across Assam.
              Together, we ensure clean drinking water for all.
            </p>
            <div className="flex gap-4">
              <button onClick={() => navigate('/report')} className="btn btn-primary">
                Report Issue
                <ArrowRight size={18} />
              </button>
              <button onClick={() => navigate('/login')} className="btn btn-outline">
                Dashboard Access
              </button>
            </div>
          </div>
        </section>

        {/* Statistics Grid */}
        <section className="container mx-auto px-6 mb-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card text-center group">
              <Activity className="mx-auto mb-4 group-hover:scale-110 transition-transform" style={{ color: 'var(--text-tertiary)' }} size={32} strokeWidth={1.5} />
              <h3 className="text-5xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                {statistics.totalReports || 0}
              </h3>
              <p className="text-sm uppercase tracking-wider" style={{ color: 'var(--text-tertiary)' }}>Total Reports</p>
            </div>
            <div className="card text-center group">
              <AlertTriangle className="mx-auto mb-4 text-red-500 group-hover:scale-110 transition-transform" size={32} strokeWidth={1.5} />
              <h3 className="text-5xl font-bold text-red-500 mb-2">
                {statistics.activeReports || 0}
              </h3>
              <p className="text-sm uppercase tracking-wider" style={{ color: 'var(--text-tertiary)' }}>Active Issues</p>
            </div>
            <div className="card text-center group">
              <CheckCircle className="mx-auto mb-4 text-green-500 group-hover:scale-110 transition-transform" size={32} strokeWidth={1.5} />
              <h3 className="text-5xl font-bold text-green-500 mb-2">
                {statistics.cleanAreas || 0}
              </h3>
              <p className="text-sm uppercase tracking-wider" style={{ color: 'var(--text-tertiary)' }}>Clean Areas</p>
            </div>
          </div>
        </section>

        {/* Location Permission Notice */}
        {locationStatus === 'denied' && (
          <section className="container mx-auto px-6 mb-20">
            <div className="card border-yellow-500 bg-yellow-500 bg-opacity-5">
              <div className="flex items-start gap-4">
                <MapPin className="text-yellow-500 flex-shrink-0 mt-1" size={24} strokeWidth={1.5} />
                <div className="flex-1">
                  <h3 className="font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Enable Location Access</h3>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    Allow location access to receive real-time contamination alerts for areas within 2km.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Contaminated Areas Alert */}
        {nearbyContaminatedAreas.length > 0 && (
          <section className="container mx-auto px-6 mb-32">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3" style={{ color: 'var(--text-primary)' }}>
              <AlertTriangle className="text-red-500" size={32} strokeWidth={1.5} />
              Nearby Contamination Alert
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {nearbyContaminatedAreas.map((area, idx) => (
                <div key={idx} className="card border-red-500 bg-red-500 bg-opacity-5">
                  <div className="flex items-start gap-4 mb-4">
                    <AlertTriangle className="text-red-500 flex-shrink-0 mt-1" size={24} strokeWidth={1.5} />
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-1" style={{ color: 'var(--text-primary)' }}>PIN: {area.pinCode}</h3>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{area.localityName}, {area.district}</p>
                      <p className="text-xs text-red-500 mt-2">📍 {area.distance?.toFixed(1)}km from you</p>
                    </div>
                  </div>
                  <div className="rounded-lg p-3 mb-3 space-y-1" style={{ background: 'var(--bg-tertiary)' }}>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <span style={{ color: 'var(--text-primary)' }} className="font-medium">Status:</span> Testing in Progress
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <span style={{ color: 'var(--text-primary)' }} className="font-medium">Reports:</span> {area.reportCount} ({area.severity})
                    </p>
                  </div>
                  <p className="text-sm text-red-500 font-medium">⚠️ Avoid using water from this area</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Active Reports */}
        <section className="container mx-auto px-6 mb-32">
          <h2 className="text-3xl font-bold mb-8" style={{ color: 'var(--text-primary)' }}>Active Reports</h2>
          {activeReports.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeReports.slice(0, 6).map((report, idx) => (
                <div key={idx} className="card border-l-2 border-red-500">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>{report.areaName}</h3>
                    <span className={`status-badge ${report.severity === 'high' ? 'status-contaminated' :
                      report.severity === 'medium' ? 'status-pending' :
                        'status-info'
                      }`}>
                      {report.severity}
                    </span>
                  </div>
                  <p className="mb-3 text-sm" style={{ color: 'var(--text-secondary)' }}>{report.problem}</p>
                  <div className="flex justify-between text-xs" style={{ color: 'var(--text-tertiary)' }}>
                    <span>Source: {report.sourceType}</span>
                    <span>Upvotes: {report.upvotes || 0}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card text-center py-12">
              <CheckCircle className="mx-auto text-green-500 mb-4" size={48} strokeWidth={1.5} />
              <p style={{ color: 'var(--text-secondary)' }}>No active reports in your area</p>
            </div>
          )}
        </section>

        {/* Recent Issues */}
        <section className="container mx-auto px-6 mb-20">
          <h2 className="text-3xl font-bold mb-8" style={{ color: 'var(--text-primary)' }}>Recent Reports</h2>
          {reportedIssues.length > 0 ? (
            <div className="space-y-4">
              {reportedIssues.slice(0, 5).map((issue, idx) => (
                <div key={idx} className="card flex justify-between items-center">
                  <div className="flex-1">
                    <h3 className="font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{issue.areaName}</h3>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{issue.problem}</p>
                  </div>
                  <span className={`status-badge ${issue.status === 'clean' ? 'status-clean' :
                    issue.status === 'contaminated' ? 'status-contaminated' :
                      'status-pending'
                    }`}>
                    {issue.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="card text-center py-12">
              <p style={{ color: 'var(--text-secondary)' }}>No recent issues reported</p>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8" style={{ borderColor: 'var(--border-secondary)' }}>
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>© 2024 LUIT Clean Water. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
