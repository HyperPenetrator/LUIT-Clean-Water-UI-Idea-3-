import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, Droplet, Copy, MessageSquare, CheckCircle, ArrowLeft } from 'lucide-react'
import ThemeToggle from '../components/ThemeToggle'
import api from '../api'

export default function ReportingPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    problem: '',
    sourceType: '',
    pinCode: '',
    localityName: '',
    district: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [smsFormat, setSmsFormat] = useState('')
  const [smsCompact, setSmsCompact] = useState('')
  const [copied, setCopied] = useState(false)
  const [smsInput, setSmsInput] = useState('')
  const [smsSubmitting, setSmsSubmitting] = useState(false)
  const [smsSuccess, setSmsSuccess] = useState(false)
  const [smsError, setSmsError] = useState('')

  const assam_districts = [
    'Assam', 'Barpeta', 'Bongaigaon', 'Cachar', 'Darrang',
    'Dhemaji', 'Dhubri', 'Dibrugarh', 'Goalpara', 'Golaghat',
    'Hailakandi', 'Jorhat', 'Kamrup', 'Kamrup Metropolitan', 'Karbi Anglong',
    'Karimganj', 'Lakhimpur', 'Morigaon', 'Nagaland', 'Nalbari',
    'Sichar', 'Sonitpur', 'Tinsukia'
  ]

  const waterSources = [
    'Handpump',
    'Dug well/Open well',
    'Tube well/Borewell',
    'Piped water supply',
    'River water',
    'Ponds/Reservoir'
  ]

  const waterProblems = [
    'Muddy water',
    'Reddish brown water',
    'Pungent smell',
    'Metallic taste',
    'Health symptom'
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const generateSMSFormat = async () => {
    try {
      const response = await api.post('/reporting/sms/format', formData)
      if (response.data.success) {
        setSmsFormat(response.data.sms_format)
        setSmsCompact(response.data.sms_compact)
      }
    } catch (err) {
      console.error('Error generating SMS format:', err)
    }
  }

  const copySMS = (text) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSMSSubmit = async (e) => {
    e.preventDefault()
    setSmsSubmitting(true)
    setSmsError('')
    setSmsSuccess(false)

    try {
      const response = await api.post('/reporting/sms/parse', {
        sms_text: smsInput
      })

      if (response.data.success) {
        setSmsSuccess(true)
        setSmsInput('')
        setTimeout(() => {
          setSmsSuccess(false)
        }, 3000)
      }
    } catch (err) {
      setSmsError(err.response?.data?.error || 'Failed to parse SMS')
    } finally {
      setSmsSubmitting(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      if (!formData.problem || !formData.sourceType || !formData.pinCode || !formData.localityName || !formData.district) {
        setError('Please fill in all required fields')
        setLoading(false)
        return
      }

      const response = await api.post('/reporting/submit-report', {
        problem: formData.problem,
        sourceType: formData.sourceType,
        pinCode: formData.pinCode,
        localityName: formData.localityName,
        district: formData.district
      })

      if (response.data.success) {
        setSuccess(true)
        setFormData({
          problem: '',
          sourceType: '',
          pinCode: '',
          localityName: '',
          district: ''
        })
        setSmsFormat('')

        setTimeout(() => {
          navigate('/')
        }, 2000)
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit report')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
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
      <main className="container mx-auto px-6 py-16 max-w-3xl">
        <div className="card animate-fade-in">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-white mb-3">Report Contamination</h2>
            <p className="text-gray-400">Help us track water quality issues in your area</p>
          </div>

          {error && (
            <div className="bg-red-500 bg-opacity-10 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-6 flex items-center gap-2">
              <AlertCircle size={20} strokeWidth={1.5} />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {success && (
            <div className="bg-green-500 bg-opacity-10 border border-green-500 text-green-500 px-4 py-3 rounded-lg mb-6 flex items-center gap-2">
              <CheckCircle size={20} strokeWidth={1.5} />
              <span className="text-sm">Report submitted successfully! Redirecting...</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Problem */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
                Water Problem
              </label>
              <select
                name="problem"
                value={formData.problem}
                onChange={handleInputChange}
                className="input"
                required
              >
                <option value="">-- Select Problem --</option>
                {waterProblems.map(problem => (
                  <option key={problem} value={problem}>{problem}</option>
                ))}
              </select>
            </div>

            {/* Source Type */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
                Type of Source
              </label>
              <select
                name="sourceType"
                value={formData.sourceType}
                onChange={handleInputChange}
                className="input"
                required
              >
                <option value="">-- Select Source --</option>
                {waterSources.map(source => (
                  <option key={source} value={source}>{source}</option>
                ))}
              </select>
            </div>

            {/* Pin Code */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
                Pin Code
              </label>
              <input
                type="text"
                name="pinCode"
                value={formData.pinCode}
                onChange={handleInputChange}
                placeholder="Enter pin code"
                className="input"
                required
              />
            </div>

            {/* Locality */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
                Locality Name
              </label>
              <input
                type="text"
                name="localityName"
                value={formData.localityName}
                onChange={handleInputChange}
                placeholder="Enter locality name"
                className="input"
                required
              />
            </div>

            {/* District */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
                District
              </label>
              <select
                name="district"
                value={formData.district}
                onChange={handleInputChange}
                className="input"
                required
              >
                <option value="">-- Select District --</option>
                {assam_districts.map(district => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
            </div>

            {/* SMS Format Section */}
            <div className="bg-gray-900 bg-opacity-50 p-6 rounded-lg border border-gray-800">
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2 text-white">
                <MessageSquare className="text-gray-400" strokeWidth={1.5} />
                Offline SMS Format
              </h3>
              <p className="text-sm text-gray-400 mb-4">
                Generate SMS format to save for later submission when you have internet.
              </p>
              <button
                type="button"
                onClick={generateSMSFormat}
                className="btn btn-secondary mb-4"
              >
                Generate SMS
              </button>

              {smsFormat && (
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-semibold text-gray-300">Compact Format</p>
                      <button
                        type="button"
                        onClick={() => copySMS(smsCompact)}
                        className="text-white hover:text-gray-300 text-sm flex items-center gap-1 font-medium"
                      >
                        {copied ? <CheckCircle size={16} strokeWidth={1.5} /> : <Copy size={16} strokeWidth={1.5} />}
                        {copied ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                    <div className="bg-black p-3 border border-gray-700 rounded text-sm font-mono break-words text-gray-300">
                      {smsCompact}
                    </div>
                  </div>

                  <div className="bg-yellow-500 bg-opacity-10 border border-yellow-500 rounded p-3">
                    <p className="text-xs text-yellow-500">
                      💡 <strong>Tip:</strong> Copy this text and save it. Paste it in the SMS submission section below when you have internet.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4 pt-6">
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary flex-1 disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit Report'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="btn btn-secondary flex-1"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* SMS Submission Section */}
        <div className="card mt-8 border-green-500 bg-green-500 bg-opacity-5">
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-2 text-white">
            <MessageSquare className="text-green-500" size={28} strokeWidth={1.5} />
            Submit SMS Report
          </h2>
          <p className="text-gray-400 mb-6">
            Have an SMS format saved? Paste it here to submit your offline report.
          </p>

          <form onSubmit={handleSMSSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
                Paste SMS Content
              </label>
              <textarea
                value={smsInput}
                onChange={(e) => setSmsInput(e.target.value)}
                placeholder="Paste your SMS format here..."
                className="input font-mono text-sm"
                rows="4"
                required
              />
            </div>

            {smsError && (
              <div className="mb-4 p-3 bg-red-500 bg-opacity-10 border border-red-500 rounded-lg">
                <p className="text-red-500 text-sm flex items-center gap-2">
                  <AlertCircle size={16} strokeWidth={1.5} />
                  {smsError}
                </p>
              </div>
            )}

            {smsSuccess && (
              <div className="mb-4 p-3 bg-green-500 bg-opacity-10 border border-green-500 rounded-lg">
                <p className="text-green-500 text-sm flex items-center gap-2">
                  <CheckCircle size={16} strokeWidth={1.5} />
                  SMS report submitted successfully!
                </p>
              </div>
            )}

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={smsSubmitting}
                className="btn btn-success flex-1 disabled:opacity-50"
              >
                {smsSubmitting ? 'Processing...' : 'Submit SMS Report'}
              </button>
              <button
                type="button"
                onClick={() => setSmsInput('')}
                className="btn btn-secondary"
              >
                Clear
              </button>
            </div>

            <div className="mt-4 bg-gray-900 bg-opacity-50 border border-gray-800 rounded p-3">
              <p className="text-xs text-gray-400">
                <strong className="text-white">Supported Formats:</strong>
              </p>
              <p className="text-xs text-gray-500 mt-1 font-mono">
                • WQ|PINCODE|ISSUE|SOURCE|DESCRIPTION
              </p>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
