import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

const schema = yup.object({
  email: yup.string().required('Email address is required.').email('Please enter a valid email address.'),
  password: yup.string().required('Password is required.').min(6, 'Password must be at least 6 characters.'),
  remember: yup.boolean().default(false),
})

type LoginFields = yup.InferType<typeof schema>

function LoginFeature() {
  const [showPassword, setShowPassword] = useState(false)
  const [globalError, setGlobalError] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFields>({
    resolver: yupResolver(schema),
    defaultValues: { email: '', password: '', remember: false },
  })

  async function onSubmit(_data: LoginFields) {
    setGlobalError(false)
    await new Promise((r) => setTimeout(r, 1800))
    setGlobalError(true)
  }

  return (
    <div className="flex w-full min-h-screen">
      {/* Left illustration panel */}
      <div
        className="hidden lg:flex flex-col justify-between bg-background-primary border-r border-border-primary relative overflow-hidden"
        style={{ width: '60%' }}
      >
        {/* Grid overlay */}
        <div className="absolute inset-0 pointer-events-none login-grid-overlay" />

        {/* SVG geometric pattern */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 900 900"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="dots" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.8" fill="rgba(96,200,240,0.12)" />
            </pattern>
          </defs>
          <rect width="900" height="900" fill="url(#dots)" />
          <circle cx="150" cy="180" r="240" fill="none" stroke="rgba(96,200,240,0.06)" strokeWidth="1" />
          <circle cx="150" cy="180" r="170" fill="none" stroke="rgba(96,200,240,0.09)" strokeWidth="1" />
          <circle cx="150" cy="180" r="100" fill="none" stroke="rgba(96,200,240,0.12)" strokeWidth="1" />
          <circle cx="760" cy="720" r="280" fill="none" stroke="rgba(46,163,140,0.07)" strokeWidth="1" />
          <circle cx="760" cy="720" r="200" fill="none" stroke="rgba(46,163,140,0.1)" strokeWidth="1" />
          <circle cx="760" cy="720" r="120" fill="none" stroke="rgba(46,163,140,0.13)" strokeWidth="1" />
          <circle cx="450" cy="450" r="200" fill="none" stroke="rgba(96,200,240,0.05)" strokeWidth="50" />
          <circle cx="450" cy="450" r="80" fill="none" stroke="rgba(46,163,140,0.07)" strokeWidth="30" />
          <line x1="0" y1="0" x2="900" y2="900" stroke="rgba(96,200,240,0.05)" strokeWidth="0.8" />
          <line x1="900" y1="0" x2="0" y2="900" stroke="rgba(46,163,140,0.04)" strokeWidth="0.8" />
          <line x1="0" y1="300" x2="900" y2="900" stroke="rgba(255,184,31,0.03)" strokeWidth="0.8" />
          <polygon points="200,50 480,520 -80,520" fill="none" stroke="rgba(96,200,240,0.04)" strokeWidth="1" />
          <polygon points="700,380 920,820 480,820" fill="none" stroke="rgba(46,163,140,0.04)" strokeWidth="1" />
          <rect x="0" y="0" width="100" height="2" fill="rgba(96,200,240,0.4)" />
          <rect x="0" y="0" width="2" height="100" fill="rgba(96,200,240,0.4)" />
          <rect x="800" y="898" width="100" height="2" fill="rgba(46,163,140,0.4)" />
          <rect x="898" y="800" width="2" height="100" fill="rgba(46,163,140,0.4)" />
          <line x1="440" y1="420" x2="460" y2="420" stroke="rgba(96,200,240,0.5)" strokeWidth="1.5" />
          <line x1="450" y1="410" x2="450" y2="430" stroke="rgba(96,200,240,0.5)" strokeWidth="1.5" />
          <circle cx="450" cy="420" r="3" fill="none" stroke="rgba(96,200,240,0.6)" strokeWidth="1" />
        </svg>

        {/* Glow blobs */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{ width: 320, height: 320, background: 'var(--color-primary-soft)', top: -80, left: -80, opacity: 0.2, filter: 'blur(80px)' }}
        />
        <div
          className="absolute rounded-full pointer-events-none"
          style={{ width: 400, height: 400, background: 'var(--color-secondary-soft)', bottom: -100, right: -100, opacity: 0.18, filter: 'blur(80px)' }}
        />
        <div
          className="absolute rounded-full pointer-events-none"
          style={{ width: 200, height: 200, background: 'var(--color-tertiary-soft)', top: '38%', left: '38%', opacity: 0.1, filter: 'blur(80px)' }}
        />

        {/* Brand wordmark */}
        <div className="relative z-10 p-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary flex items-center justify-center">
              <i className="ph-bold ph-brackets-curly text-font-on-accent" style={{ fontSize: 15 }} />
            </div>
            <span className="text-h6 font-bold text-font-primary tracking-tight">vibedesign</span>
          </div>
        </div>

        {/* Hero copy */}
        <div className="relative z-10 flex-1 flex flex-col items-start justify-center px-10 pb-6">
          <div style={{ maxWidth: 360 }}>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1.5 h-5 bg-primary" />
              <span className="text-label-md font-semibold text-primary tracking-widest uppercase">Command Interface</span>
            </div>
            <h1 className="text-h2 font-bold text-font-primary leading-tight mb-4">
              Operate at<br />full precision.
            </h1>
            <p className="text-body-lg font-regular text-font-secondary leading-relaxed">
              A command-grade dashboard engineered for signal over noise. Every pixel is load-bearing.
            </p>
            <div className="flex flex-col gap-3 mt-8">
              {[
                { bg: 'bg-primary-soft', border: 'border-primary', check: 'text-primary', label: 'Real-time operational intelligence' },
                { bg: 'bg-secondary-soft', border: 'border-secondary', check: 'text-secondary', label: 'Multi-layer data visualization' },
                { bg: 'bg-tertiary-soft', border: 'border-tertiary', check: 'text-tertiary', label: 'Agent-driven automation workflows' },
              ].map(({ bg, border, check, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className={`w-5 h-5 ${bg} border ${border} flex items-center justify-center flex-shrink-0`}>
                    <i className={`ph-bold ph-check ${check}`} style={{ fontSize: 10 }} />
                  </div>
                  <span className="text-label-md font-medium text-font-secondary">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Status bar */}
        <div className="relative z-10 px-10 pb-8">
          <div className="flex items-center gap-6 border-t border-border-primary pt-6">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-success" />
              <span className="text-label-sm font-medium text-font-secondary">All systems operational</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="ph ph-shield-check text-success" style={{ fontSize: 14 }} />
              <span className="text-label-sm font-medium text-font-secondary">SOC2 Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="ph ph-lock-key text-primary" style={{ fontSize: 14 }} />
              <span className="text-label-sm font-medium text-font-secondary">E2E Encrypted</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: login form */}
      <div className="flex-1 flex flex-col items-center justify-center min-h-screen bg-background-base-soft border-l border-border-primary px-6 py-12">
        {/* Mobile brand */}
        <div className="flex lg:hidden items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-primary flex items-center justify-center">
            <i className="ph-bold ph-brackets-curly text-font-on-accent" style={{ fontSize: 15 }} />
          </div>
          <span className="text-h6 font-bold text-font-primary tracking-tight">vibedesign</span>
        </div>

        <div className="w-full" style={{ maxWidth: 360 }}>
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-h4 font-bold text-font-primary leading-tight mb-2">Access your dashboard</h2>
            <p className="text-body-sm font-regular text-font-secondary">Enter your credentials to continue</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="flex flex-col gap-5">
              {/* Email */}
              <div>
                <label className="block text-label-md font-medium text-font-secondary mb-1.5" htmlFor="login-email">
                  Email address
                </label>
                <div className="relative">
                  <i className="ph ph-envelope text-font-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ fontSize: 16 }} />
                  <input
                    id="login-email"
                    type="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    {...register('email')}
                    className={`w-full bg-background-primary border pl-10 pr-3 py-2.5 text-body-lg font-regular text-font-primary placeholder:text-font-placeholder focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors ${errors.email ? 'border-error' : 'border-border-primary'}`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-label-sm font-medium text-error">
                    <i className="ph ph-warning-triangle" style={{ fontSize: 14 }} />
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-label-md font-medium text-font-secondary" htmlFor="login-password">
                    Password
                  </label>
                  <a href="#" className="text-label-sm font-medium text-primary hover:text-primary-bold transition-colors">
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <i className="ph ph-lock text-font-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ fontSize: 16 }} />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    {...register('password')}
                    className={`w-full bg-background-primary border pl-10 pr-10 py-2.5 text-body-lg font-regular text-font-primary placeholder:text-font-placeholder focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors ${errors.password ? 'border-error' : 'border-border-primary'}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-font-secondary hover:text-font-primary transition-colors"
                    tabIndex={-1}
                    aria-label="Toggle password visibility"
                  >
                    <i className={`ph ${showPassword ? 'ph-eye-slash' : 'ph-eye'}`} style={{ fontSize: 16 }} />
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-label-sm font-medium text-error">
                    <i className="ph ph-warning-triangle" style={{ fontSize: 14 }} />
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Remember me */}
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  id="login-remember"
                  {...register('remember')}
                  className="w-4 h-4 border border-border-primary bg-background-primary accent-primary cursor-pointer"
                />
                <label htmlFor="login-remember" className="text-label-md font-medium text-font-secondary cursor-pointer select-none">
                  Remember me for 30 days
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-font-on-accent text-body-sm font-semibold px-4 py-3 flex items-center justify-center gap-2 mt-1 hover:bg-primary-bold transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" strokeDasharray="28" strokeDashoffset="10" strokeLinecap="round" />
                    </svg>
                    <span>Signing in…</span>
                  </>
                ) : (
                  <span>Sign in to dashboard</span>
                )}
              </button>

              {/* Global error */}
              {globalError && (
                <div className="bg-error-light border border-error-soft px-4 py-3 flex items-start gap-2.5">
                  <i className="ph ph-warning-triangle text-error flex-shrink-0 mt-0.5" style={{ fontSize: 16 }} />
                  <div>
                    <p className="text-body-sm font-semibold text-error">Authentication failed</p>
                    <p className="text-body-sm font-regular text-font-secondary mt-0.5">Invalid email or password. Please try again.</p>
                  </div>
                </div>
              )}
            </div>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-border-primary" />
            <span className="text-label-sm font-medium text-font-secondary whitespace-nowrap">Alternative sign in</span>
            <div className="flex-1 h-px bg-border-primary" />
          </div>

          {/* Social login */}
          <div className="flex gap-3">
            <button
              type="button"
              className="flex-1 flex items-center justify-center gap-2.5 bg-background-primary border border-border-primary px-4 py-2.5 hover:bg-neutral-soft transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="var(--color-primary)" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="var(--color-secondary)" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="var(--color-tertiary)" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="var(--color-quaternary)" />
              </svg>
              <span className="text-label-md font-medium text-font-primary">Google</span>
            </button>
            <button
              type="button"
              className="flex-1 flex items-center justify-center gap-2.5 bg-background-primary border border-border-primary px-4 py-2.5 hover:bg-neutral-soft transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  fill="var(--color-font-primary)"
                  d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.604-3.369-1.341-3.369-1.341-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.607.069-.607 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.647.35-1.087.636-1.337-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.841-2.337 4.687-4.565 4.934.359.31.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.579.688.481C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"
                />
              </svg>
              <span className="text-label-md font-medium text-font-primary">GitHub</span>
            </button>
          </div>

          {/* Sign up link */}
          <p className="text-center text-label-md font-regular text-font-secondary mt-6">
            Don&apos;t have an account?{' '}
            <a href="#" className="text-primary font-medium hover:text-primary-bold transition-colors">
              Request access
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginFeature
