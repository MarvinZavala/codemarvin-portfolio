import Link from 'next/link'
import { ArrowLeft, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        {/* 404 Animation */}
        <div className="mb-8">
          <h1 className="text-9xl font-bold gradient-text mb-4">404</h1>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </div>

        {/* Error Message */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Page Not Found
        </h2>
        <p className="text-xl text-slate-300 mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. 
          Let&apos;s get you back to exploring my work.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/en"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 via-blue-600 to-emerald-500 text-white font-bold rounded-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 shadow-2xl hover:shadow-blue-500/25"
          >
            <Home className="w-6 h-6" />
            Go Home
          </Link>
          
          <Link
            href="/en/projects"
            className="inline-flex items-center gap-3 px-8 py-4 bg-slate-800/80 backdrop-blur-xl text-white font-bold rounded-2xl border-2 border-slate-600/50 hover:border-emerald-400/80 hover:bg-slate-700/80 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 shadow-xl hover:shadow-emerald-500/10"
          >
            <ArrowLeft className="w-6 h-6" />
            View Projects
          </Link>
        </div>

        {/* Additional Links */}
        <div className="mt-12 pt-8 border-t border-slate-700/50">
          <p className="text-slate-400 mb-4">Or explore these sections:</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link href="/en#about" className="text-blue-400 hover:text-blue-300 transition-colors">
              About Me
            </Link>
            <Link href="/en#skills" className="text-emerald-400 hover:text-emerald-300 transition-colors">
              Skills
            </Link>
            <Link href="/en#contact" className="text-blue-400 hover:text-blue-300 transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}