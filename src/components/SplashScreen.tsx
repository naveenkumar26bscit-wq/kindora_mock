import { kindoraMark } from '../assets'

interface SplashScreenProps {
  isExiting: boolean
}

export function SplashScreen({ isExiting }: SplashScreenProps) {
  return (
    <div
      className={`kd-splash ${isExiting ? 'is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Kindora"
    >
      <div className="kd-splash-orb kd-splash-orb--top" aria-hidden="true" />
      <div className="kd-splash-orb kd-splash-orb--bottom" aria-hidden="true" />

      <div className="kd-splash-content">
        <div className="kd-splash-logo-wrap">
          <div className="kd-splash-ring" aria-hidden="true" />
          <img src={kindoraMark} alt="Kindora logo" className="kd-splash-logo" />
        </div>

        <h1 className="kd-splash-title">Kindora</h1>
        <p className="kd-splash-tagline">Small acts of care, every day</p>

        <div className="kd-splash-loader" aria-hidden="true">
          <div className="kd-splash-loader-bar" />
        </div>
        <span className="kd-splash-status">Preparing your space…</span>
      </div>
    </div>
  )
}
