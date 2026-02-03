import { useNavigate } from 'react-router-dom'
import { Home, AlertCircle } from 'lucide-react'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="text-center animate-fade-in">
        <AlertCircle className="mx-auto text-gray-600 mb-6" size={64} strokeWidth={1} />
        <h1 className="text-6xl font-bold text-white mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-400 mb-6">Page Not Found</h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <button onClick={() => navigate('/')} className="btn btn-primary">
          <Home size={18} />
          Back to Home
        </button>
      </div>
    </div>
  )
}
