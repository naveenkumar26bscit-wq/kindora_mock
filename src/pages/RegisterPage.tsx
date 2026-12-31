import { useState, type FormEvent } from 'react'
import { ArrowLeft, Eye, EyeOff, Lock, Mail, User } from 'lucide-react'
import { kindoraMark } from '../assets'
import { registerUser, type UserProfile } from '../services'

interface RegisterPageProps {
  onBack: () => void
  onGoToLogin: () => void
  onRegistered: (profile: UserProfile) => void
}

interface FormErrors {
  name?: string
  email?: string
  password?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(name: string, email: string, password: string): FormErrors {
  const errors: FormErrors = {}

  if (!name.trim()) {
    errors.name = 'Please enter your full name.'
  } else if (name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Enter a valid email address (e.g. you@example.com).'
  }

  if (!password) {
    errors.password = 'Please create a password.'
  } else if (password.length < 8) {
    errors.password = 'Password must be at least 8 characters.'
  }

  return errors
}

function getPasswordStrength(password: string): { label: string; level: 0 | 1 | 2 | 3 } {
  if (!password) return { label: '', level: 0 }
  let score = 0
  if (password.length >= 8) score += 1
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1
  if (/[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)) score += 1

  if (score <= 1) return { label: 'Weak', level: 1 }
  if (score === 2) return { label: 'Fair', level: 2 }
  return { label: 'Strong', level: 3 }
}

export function RegisterPage({ onBack, onGoToLogin, onRegistered }: RegisterPageProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const strength = getPasswordStrength(password)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)

    const nextErrors = validate(name, email, password)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    const profile = registerUser(name, email)
    onRegistered(profile)
  }

  const updateField = (field: 'name' | 'email' | 'password', value: string) => {
    const nextName = field === 'name' ? value : name
    const nextEmail = field === 'email' ? value : email
    const nextPassword = field === 'password' ? value : password

    if (field === 'name') setName(value)
    if (field === 'email') setEmail(value)
    if (field === 'password') setPassword(value)

    if (submitted) {
      setErrors(validate(nextName, nextEmail, nextPassword))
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

      <section className="kd-auth-intro" aria-labelledby="register-title">
        <h1 id="register-title" className="kd-auth-title">
          Create your account
        </h1>
        <p className="kd-auth-copy">
          Join Kindora to log daily acts of care and build steady, mindful habits.
        </p>
      </section>

      <form className="kd-form" onSubmit={handleSubmit} noValidate>
        <div className="kd-field">
          <label htmlFor="reg-name" className="kd-label">
            Full Name
          </label>
          <div className={`kd-input-wrap ${errors.name ? 'has-error' : ''}`}>
            <User size={18} className="kd-input-icon" aria-hidden="true" />
            <input
              id="reg-name"
              type="text"
              className="kd-input"
              placeholder="e.g. Aarav Kumar"
              autoComplete="name"
              value={name}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'reg-name-error' : undefined}
              onChange={(event) => updateField('name', event.target.value)}
            />
          </div>
          {errors.name && (
            <span id="reg-name-error" className="kd-error" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="kd-field">
          <label htmlFor="reg-email" className="kd-label">
            Email Address
          </label>
          <div className={`kd-input-wrap ${errors.email ? 'has-error' : ''}`}>
            <Mail size={18} className="kd-input-icon" aria-hidden="true" />
            <input
              id="reg-email"
              type="email"
              className="kd-input"
              placeholder="you@example.com"
              autoComplete="email"
              inputMode="email"
              value={email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'reg-email-error' : undefined}
              onChange={(event) => updateField('email', event.target.value)}
            />
          </div>
          {errors.email && (
            <span id="reg-email-error" className="kd-error" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="kd-field">
          <label htmlFor="reg-password" className="kd-label">
            Password
          </label>
          <div className={`kd-input-wrap ${errors.password ? 'has-error' : ''}`}>
            <Lock size={18} className="kd-input-icon" aria-hidden="true" />
            <input
              id="reg-password"
              type={showPassword ? 'text' : 'password'}
              className="kd-input"
              placeholder="At least 8 characters"
              autoComplete="new-password"
              value={password}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'reg-password-error' : undefined}
              onChange={(event) => updateField('password', event.target.value)}
            />
            <button
              type="button"
              className="kd-input-action"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {password && (
            <div className="kd-strength" aria-live="polite">
              <div className="kd-strength-bars" aria-hidden="true">
                <span className={`kd-strength-bar ${strength.level >= 1 ? `is-l${strength.level}` : ''}`} />
                <span className={`kd-strength-bar ${strength.level >= 2 ? `is-l${strength.level}` : ''}`} />
                <span className={`kd-strength-bar ${strength.level >= 3 ? `is-l${strength.level}` : ''}`} />
              </div>
              <span className="kd-strength-label">{strength.label}</span>
            </div>
          )}
          {errors.password && (
            <span id="reg-password-error" className="kd-error" role="alert">
              {errors.password}
            </span>
          )}
        </div>

        <button type="submit" className="kd-btn kd-btn-primary kd-btn-block kd-auth-submit">
          Create Account
        </button>
      </form>

      <p className="kd-auth-footer">
        Already have an account?{' '}
        <button type="button" className="kd-link-btn" onClick={onGoToLogin}>
          Log In
        </button>
      </p>
    </div>
  )
}
