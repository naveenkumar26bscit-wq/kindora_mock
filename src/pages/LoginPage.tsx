import { useState, type FormEvent } from 'react'
import { ArrowLeft, Eye, EyeOff, Lock, Mail } from 'lucide-react'
import { kindoraMark } from '../assets'
import { loadUserProfile, registerUser, type UserProfile } from '../services'

interface LoginPageProps {
  onBack: () => void
  onGoToRegister: () => void
  onLoggedIn: (profile: UserProfile) => void
}

interface LoginErrors {
  email?: string
  password?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateLogin(email: string, password: string): LoginErrors {
  const errors: LoginErrors = {}

  if (!email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!password) {
    errors.password = 'Please enter your password.'
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }

  return errors
}

export function LoginPage({ onBack, onGoToRegister, onLoggedIn }: LoginPageProps) {
  const existingProfile = loadUserProfile()
  const [email, setEmail] = useState(existingProfile?.email ?? '')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<LoginErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)

    const nextErrors = validateLogin(email, password)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    const derivedName =
      existingProfile?.email === email.trim().toLowerCase()
        ? existingProfile.name
        : email.trim().split('@')[0] || 'Kindora Member'

    const profile = registerUser(derivedName, email)
    onLoggedIn(profile)
  }

  const updateField = (field: 'email' | 'password', value: string) => {
    const nextEmail = field === 'email' ? value : email
    const nextPassword = field === 'password' ? value : password

    if (field === 'email') setEmail(value)
    if (field === 'password') setPassword(value)

    if (submitted) {
      setErrors(validateLogin(nextEmail, nextPassword))
    }
  }

  return (
    <div className="kd-auth">
      <div className="kd-auth-header">
        <button type="button" className="kd-icon-btn" onClick={onBack} aria-label="Back to welcome">
          <ArrowLeft size={20} />
        </button>
        <img src={kindoraMark} alt="" className="kd-brand-badge" aria-hidden="true" />
      </div>

      <section className="kd-auth-intro" aria-labelledby="login-title">
        <h1 id="login-title" className="kd-auth-title">
          Welcome back
        </h1>
        <p className="kd-auth-copy">
          Log in to continue your kindness streak and connect with your circles.
        </p>
      </section>

      <form className="kd-form" onSubmit={handleSubmit} noValidate>
        <div className="kd-field">
          <label htmlFor="login-email" className="kd-label">
            Email Address
          </label>
          <div className={`kd-input-wrap ${errors.email ? 'has-error' : ''}`}>
            <Mail size={18} className="kd-input-icon" aria-hidden="true" />
            <input
              id="login-email"
              type="email"
              className="kd-input"
              placeholder="you@example.com"
              autoComplete="email"
              inputMode="email"
              value={email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'login-email-error' : undefined}
              onChange={(event) => updateField('email', event.target.value)}
            />
          </div>
          {errors.email && (
            <span id="login-email-error" className="kd-error" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="kd-field">
          <label htmlFor="login-password" className="kd-label">
            Password
          </label>
          <div className={`kd-input-wrap ${errors.password ? 'has-error' : ''}`}>
            <Lock size={18} className="kd-input-icon" aria-hidden="true" />
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              className="kd-input"
              placeholder="Enter your password"
              autoComplete="current-password"
              value={password}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'login-password-error' : undefined}
              onChange={(event) => updateField('password', event.target.value)}
            />
            <button
              type="button"
              className="kd-input-action"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && (
            <span id="login-password-error" className="kd-error" role="alert">
              {errors.password}
            </span>
          )}
        </div>

        <button type="submit" className="kd-btn kd-btn-primary kd-btn-block kd-auth-submit">
          Log In
        </button>
      </form>

      <p className="kd-auth-footer">
        New to Kindora?{' '}
        <button type="button" className="kd-link-btn" onClick={onGoToRegister}>
          Create Account
        </button>
      </p>
    </div>
  )
}
