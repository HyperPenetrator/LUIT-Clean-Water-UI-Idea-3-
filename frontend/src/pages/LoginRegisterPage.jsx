import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, Lock, Building2, MapPin, Droplet, AlertCircle, ArrowLeft } from 'lucide-react'
import ThemeToggle from '../components/ThemeToggle'
import api from '../api'
import { useAuth } from '../AuthContext'

export default function LoginRegisterPage() {
  const navigate = useNavigate()
  const { setAuthState } = useAuth()
  const navigationAttempted = useRef(false)
  const [isLogin, setIsLogin] = useState(true)
  const [userType, setUserType] = useState('phc')
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    organizationName: '',
    district: 'Assam'
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    return () => {
      navigationAttempted.current = false
    }
  }, [])

  if (!navigate) {
    return <div className="flex items-center justify-center h-screen text-red-500">Error: Navigation not available</div>
  }

  const assam_districts = [
    'Assam', 'Barpeta', 'Bongaigaon', 'Cachar', 'Darrang',
    'Dhemaji', 'Dhubri', 'Dibrugarh', 'Goalpara', 'Golaghat',
    'Hailakandi', 'Jorhat', 'Kamrup', 'Kamrup Metropolitan', 'Karbi Anglong',
    'Karimganj', 'Lakhimpur', 'Morigaon', 'Nagaland', 'Nalbari',
    'Sichar', 'Sonitpur', 'Tinsukia'
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (isLogin) {
        const response = await api.post('/auth/login', {
          email: formData.email,
          password: formData.password,
          userType: userType
        })

        if (response.data.success) {
          if (navigationAttempted.current) {
            return
          }
          navigationAttempted.current = true

          localStorage.setItem('authToken', response.data.token)
          localStorage.setItem('userType', userType)
          localStorage.setItem('email', response.data.email)
          localStorage.setItem('district', response.data.district || 'Assam')

          setAuthState(response.data.email, userType)

          setTimeout(() => {
            if (userType === 'phc') {
              navigate('/phc-dashboard', { replace: true })
            } else {
              navigate('/lab-dashboard', { replace: true })
            }
          }, 0)
        } else {
          setError('Login failed')
        }
      } else {
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match')
          setLoading(false)
          return
        }

        if (!formData.organizationName) {
          setError('Organization name is required')
          setLoading(false)
          return
        }

        const response = await api.post('/auth/register', {
          email: formData.email,
          password: formData.password,
          userType: userType,
          organizationName: formData.organizationName,
          district: formData.district
        })

        if (response.data.success) {
          setError('')
          setFormData({
            email: '',
            password: '',
            confirmPassword: '',
            organizationName: '',
            district: 'Assam'
          })
          setIsLogin(true)
          alert('Registration successful! Please login.')
        }
      }
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b" style={{ borderColor: 'var(--border-secondary)' }}>
        <nav className="container mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Droplet style={{ color: 'var(--text-primary)' }} size={28} strokeWidth={1.5} />
            <h1 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>LUIT</h1>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button onClick={() => navigate('/')} className="btn btn-secondary">
              <ArrowLeft size={18} />
              Back
            </button>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md animate-fade-in">
          <div className="card">
            {/* User Type Selection */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-400 mb-4 uppercase tracking-wider">
                Select User Type
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setUserType('phc')}
                  className={`p-5 border rounded-lg transition-all ${userType === 'phc'
                    ? 'border-white bg-white bg-opacity-5'
                    : 'border-gray-800 bg-transparent hover:border-gray-700'
                    }`}
                >
                  <Building2 className={`mx-auto mb-2 ${userType === 'phc' ? 'text-white' : 'text-gray-500'}`} size={24} strokeWidth={1.5} />
                  <p className={`font-medium text-sm ${userType === 'phc' ? 'text-white' : 'text-gray-400'}`}>PHC</p>
                  <p className="text-xs text-gray-500 mt-1">Public Health Center</p>
                </button>
                <button
                  onClick={() => setUserType('lab')}
                  className={`p-5 border rounded-lg transition-all ${userType === 'lab'
                    ? 'border-white bg-white bg-opacity-5'
                    : 'border-gray-800 bg-transparent hover:border-gray-700'
                    }`}
                >
                  <Building2 className={`mx-auto mb-2 ${userType === 'lab' ? 'text-white' : 'text-gray-500'}`} size={24} strokeWidth={1.5} />
                  <p className={`font-medium text-sm ${userType === 'lab' ? 'text-white' : 'text-gray-400'}`}>Water Lab</p>
                  <p className="text-xs text-gray-500 mt-1">Treatment Lab</p>
                </button>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex gap-6 mb-8 border-b border-gray-800">
              <button
                onClick={() => {
                  setIsLogin(true)
                  setError('')
                }}
                className={`pb-3 font-medium transition-all uppercase text-sm tracking-wider ${isLogin
                  ? 'text-white border-b-2 border-white'
                  : 'text-gray-500 hover:text-gray-300'
                  }`}
              >
                Login
              </button>
              <button
                onClick={() => {
                  setIsLogin(false)
                  setError('')
                }}
                className={`pb-3 font-medium transition-all uppercase text-sm tracking-wider ${!isLogin
                  ? 'text-white border-b-2 border-white'
                  : 'text-gray-500 hover:text-gray-300'
                  }`}
              >
                Register
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-500 bg-opacity-10 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-6 flex items-center gap-2">
                <AlertCircle size={20} strokeWidth={1.5} />
                <span className="text-sm">{error}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
                  Email
                </label>
                <div className="relative">
                  <Mail size={18} className="absolute left-4 top-3.5 text-gray-500" strokeWidth={1.5} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className="input pl-12"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-3.5 text-gray-500" strokeWidth={1.5} />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Enter password"
                    className="input pl-12"
                    required
                  />
                </div>
              </div>

              {/* Confirm Password (Register only) */}
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-4 top-3.5 text-gray-500" strokeWidth={1.5} />
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="Confirm password"
                      className="input pl-12"
                      required={!isLogin}
                    />
                  </div>
                </div>
              )}

              {/* Organization Name (Register only) */}
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
                    Organization Name
                  </label>
                  <div className="relative">
                    <Building2 size={18} className="absolute left-4 top-3.5 text-gray-500" strokeWidth={1.5} />
                    <input
                      type="text"
                      name="organizationName"
                      value={formData.organizationName}
                      onChange={handleInputChange}
                      placeholder={userType === 'phc' ? 'PHC Name' : 'Lab Name'}
                      className="input pl-12"
                      required={!isLogin}
                    />
                  </div>
                </div>
              )}

              {/* District (Register only) */}
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
                    District
                  </label>
                  <div className="relative">
                    <MapPin size={18} className="absolute left-4 top-3.5 text-gray-500 pointer-events-none" strokeWidth={1.5} />
                    <select
                      name="district"
                      value={formData.district}
                      onChange={handleInputChange}
                      className="input pl-12"
                    >
                      {assam_districts.map(district => (
                        <option key={district} value={district}>{district}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full btn btn-primary py-3 font-medium disabled:opacity-50 disabled:cursor-not-allowed mt-6"
              >
                {loading ? 'Please wait...' : isLogin ? 'Login' : 'Register'}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  )
}
