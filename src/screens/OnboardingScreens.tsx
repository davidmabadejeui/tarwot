import { useRef, useState } from 'react';
import type { ChangeEvent, ReactElement, ReactNode } from 'react';
import { Breadcrumbs, Brand, Button } from '../components';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { IconArrowRight, IconBell, IconBook, IconCheck, IconChevronDownSmall, IconFire, IconSearch, IconTarget } from '../components/icons';
import { showToast } from '../app/toast';
import { navigate } from '../app/router';
import { updateOnboarding, useOnboarding } from '../app/onboarding';

const SKILLS = [
  'Graphic Design',
  'PHP',
  'Javascript',
  'NodeJS',
  'Social Media Marketing',
  'Video Editing',
  'Ruby on Rails',
  'Film Making',
  'Others',
];

type FrameProps = {
  step: number;
  crumb: string;
  title: string;
  helper: string;
  children: ReactNode;
  footer: ReactNode;
};

function OnboardingFrame({ step, crumb, title, helper, children, footer }: FrameProps): ReactElement {
  return (
    <main className="ob-page">
      <div className="ob-shell">
        <aside className="ob-art" aria-hidden="true">
          <div className="ob-art__inner">
            <Brand className="ob-art__brand" />
            <img className="ob-art__image" src="/onboarding-panel.png" alt="" />
            <div className="ob-art__copy">
              <p className="ob-art__eyebrow">TARWOT</p>
              <h2 className="ob-art__title">Build skills. Earn proof.</h2>
              <p className="ob-art__text">Learn with structured courses, track real progress, and grow a portfolio you can share.</p>
            </div>
          </div>
        </aside>
        <div className="ob-panel">
      <section className="ob-card" aria-labelledby="ob-title">
        <div className="ob-progress-row">
          <div className="ob-steps" aria-label={`Step ${step} of 5`}>
            {[1, 2, 3, 4, 5].map((value) => (
              <span
                key={value}
                className={[
                  'ob-step',
                  value <= step ? 'is-filled' : '',
                  value <= step && step <= 2 ? 'is-dark' : '',
                ].filter(Boolean).join(' ')}
              />
            ))}
          </div>
        </div>
        <div className="ob-breadcrumb-row">
          <div className="ob-breadcrumb">
            <Breadcrumbs items={[{ label: 'Onboarding', to: '/onboarding/skills' }, { label: crumb }]} />
          </div>
          <span className="ob-step-label">Step {step} of 5</span>
        </div>
        <h1 className="ob-title" id="ob-title">{title}</h1>
        <p className="ob-helper">{helper}</p>
        {children}
        <div className="ob-actions">{footer}</div>
      </section>
        </div>
      </div>
    </main>
  );
}

export function OnboardingSkillsScreen(): ReactElement {
  const onboarding = useOnboarding();
  const [query, setQuery] = useState('');
  const visible = SKILLS.filter((skill) => skill.toLowerCase().includes(query.trim().toLowerCase()));

  function toggle(skill: string): void {
    const skills = onboarding.skills.includes(skill)
      ? onboarding.skills.filter((entry) => entry !== skill)
      : [...onboarding.skills, skill];
    updateOnboarding({ skills });
  }

  return (
    <OnboardingFrame
      step={1}
      crumb="Skills"
      title="What do you want to learn?"
      helper="Select one or more skills. You can change this later."
      footer={
        <>
          <Button className="ob-primary" onClick={() => navigate('/onboarding/experience')}>
            Continue
          </Button>
          <Button className="ob-secondary" variant="outline" onClick={() => navigate('/onboarding/experience')}>
            Skip for now
          </Button>
        </>
      }
    >
      <div className="ob-chips">
        {visible.map((skill) => {
          const selected = onboarding.skills.includes(skill);
          return (
            <button
              key={skill}
              type="button"
              className={['ob-chip', selected ? 'is-selected' : ''].filter(Boolean).join(' ')}
              onClick={() => toggle(skill)}
              aria-pressed={selected}
            >
              <span>{skill}</span>
              <span className="ob-chip__mark" aria-hidden="true">{selected ? '✓' : '+'}</span>
            </button>
          );
        })}
        {visible.length === 0 ? <p className="ob-inline-empty">No skills match “{query}”.</p> : null}
      </div>
      <label className="ob-search">
        <IconSearch size={16} />
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search for a skill..."
          aria-label="Search for a skill"
        />
      </label>
    </OnboardingFrame>
  );
}

export function OnboardingExperienceScreen(): ReactElement {
  const onboarding = useOnboarding();

  return (
    <OnboardingFrame
      step={2}
      crumb="Experience"
      title="What's your experience level?"
      helper="This helps us recommend a starting point."
      footer={
        <>
          <Button
            className="ob-primary"
            onClick={() => navigate('/onboarding/account')}
          >
            Continue
          </Button>
          <Button className="ob-secondary" variant="outline" onClick={() => navigate('/onboarding/account')}>Skip</Button>
        </>
      }
    >
      <div className="ob-select-field">
        <Select
          value={onboarding.experience}
          onValueChange={(value) => updateOnboarding({
            experience: value as 'Beginner' | 'Intermediate' | 'Advanced',
          })}
        >
          <SelectTrigger className="ob-select" aria-label="Experience level">
            <SelectValue />
            <span className="ob-select__chevron" aria-hidden="true"><IconChevronDownSmall /></span>
          </SelectTrigger>
          <SelectContent className="ob-select-content">
            {(['Beginner', 'Intermediate', 'Advanced'] as const).map((level) => (
              <SelectItem key={level} value={level} className="ob-select-item">{level}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </OnboardingFrame>
  );
}

export function OnboardingAccountScreen(): ReactElement {
  const onboarding = useOnboarding();
  const [email, setEmail] = useState(onboarding.email);
  const [error, setError] = useState('');
  const [consentError, setConsentError] = useState('');

  function continueWith(provider: 'google' | 'apple'): void {
    updateOnboarding({ provider });
    showToast(`Continuing with ${provider === 'google' ? 'Google' : 'Apple'} (demo).`, 'info');
    navigate('/onboarding/profile');
  }

  function toggleConsent(): void {
    const accepted = !onboarding.acceptedTerms;
    updateOnboarding({ acceptedTerms: accepted });
    if (accepted) setConsentError('');
  }

  function signUp(): void {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address to create your account.');
      return;
    }
    if (!onboarding.acceptedTerms) {
      setConsentError('Please agree to the Terms & Privacy Policy to continue.');
      return;
    }
    updateOnboarding({ email: email.trim(), provider: 'email' });
    navigate('/onboarding/profile');
  }

  return (
    <OnboardingFrame
      step={3}
      crumb="Account"
      title="Create your account"
      helper="You are almost there. Create an account to save your progress across devices."
      footer={
        <Button className="ob-primary" onClick={signUp}>Sign Up</Button>
      }
    >
      <div className="ob-social">
        <Button className="ob-social-btn" variant="outline" onClick={() => continueWith('google')}>Continue with Google</Button>
        <Button className="ob-social-btn" variant="outline" onClick={() => continueWith('apple')}>Continue with Apple</Button>
      </div>
      <div className="ob-divider" aria-hidden="true" />
      <label className="ob-field">
        <span className="ob-field__label">Email</span>
        <Input
          className="ob-input"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setError('');
          }}
          placeholder="example@gmail.com"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'ob-email-error' : undefined}
        />
        {error ? <span className="ob-error" id="ob-email-error">{error}</span> : null}
      </label>
      <label className="ob-legal">
        <input
          className="ob-checkbox-input"
          type="checkbox"
          checked={onboarding.acceptedTerms}
          onChange={toggleConsent}
          aria-label="Agree to Terms and Privacy Policy"
        />
        <span className={['ob-checkbox', onboarding.acceptedTerms ? 'is-checked' : ''].filter(Boolean).join(' ')} aria-hidden="true">
          {onboarding.acceptedTerms ? <IconCheck /> : null}
        </span>
        <span>
          By continuing, you agree to our{' '}
          <Button
            className="ob-inline-link"
            onClick={(event) => {
              event.preventDefault();
              showToast('Terms copy is available in the V1 design only.', 'info');
            }}
          >
            Terms
          </Button>
          {' & '}
          <Button
            className="ob-inline-link"
            onClick={(event) => {
              event.preventDefault();
              showToast('Privacy Policy copy is available in the V1 design only.', 'info');
            }}
          >
            Privacy Policy
          </Button>.
        </span>
      </label>
      {consentError ? <span className="ob-error ob-error--legal" role="alert">{consentError}</span> : null}
    </OnboardingFrame>
  );
}

export function OnboardingProfileScreen(): ReactElement {
  const onboarding = useOnboarding();
  const fileInput = useRef<HTMLInputElement>(null);
  const handle = onboarding.username.replace(/^@/, '').toLowerCase();

  function upload(event: ChangeEvent<HTMLInputElement>): void {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => updateOnboarding({ avatar: String(reader.result ?? '') });
    reader.readAsDataURL(file);
  }

  return (
    <OnboardingFrame
      step={4}
      crumb="Profile"
      title="Set up your profile"
      helper="This will appear on your public portfolio and certificate showcase."
      footer={
        <Button className="ob-primary" onClick={() => navigate('/onboarding/notifications')}>Continue</Button>
      }
    >
      <div className="ob-avatar-row">
        <span className="ob-avatar">
          {onboarding.avatar ? <img src={onboarding.avatar} alt="Profile preview" /> : null}
        </span>
        <Button className="ob-upload" variant="outline" onClick={() => fileInput.current?.click()}>Upload Photo</Button>
        <input ref={fileInput} className="ob-file-input" type="file" accept="image/*" onChange={upload} aria-label="Upload profile photo" />
      </div>
      <label className="ob-field">
        <span className="ob-field__label">Full Name</span>
        <input
          className="ob-input"
          value={onboarding.fullName}
          onChange={(event) => updateOnboarding({ fullName: event.target.value })}
          placeholder="John Hakim"
        />
      </label>
      <label className="ob-field">
        <span className="ob-field__label">Username</span>
        <input
          className="ob-input"
          value={onboarding.username}
          onChange={(event) => updateOnboarding({ username: event.target.value })}
          placeholder="@Hakim63548"
        />
        <span className="ob-url">tarwot.com/{handle}</span>
      </label>
      <label className="ob-field">
        <span className="ob-field__label">Bio</span>
        <textarea
          className="ob-textarea"
          value={onboarding.bio}
          maxLength={160}
          onChange={(event) => updateOnboarding({ bio: event.target.value })}
          placeholder="Tell the community about your goals and interests..."
        />
        <span className="ob-counter">{onboarding.bio.length}/160</span>
      </label>
    </OnboardingFrame>
  );
}

const PREFERENCES = [
  {
    key: 'reminders' as const,
    title: 'Learning Reminders',
    body: 'Daily nudges to protect your streak and complete bite-sized sessions.',
    icon: <IconBell />,
    color: 'var(--tarwot-color-accent-500, #007ba7)',
  },
  {
    key: 'achievements' as const,
    title: 'Achievements',
    body: 'Alerts when you earn badges, rank up, or unlock new projects.',
    icon: <IconFire />,
    color: 'var(--tarwot-color-warning-500, #eb4e14)',
  },
  {
    key: 'feedback' as const,
    title: 'Feedback',
    body: 'Instant notice when your project or coding challenge is evaluated.',
    icon: <IconTarget />,
    color: 'var(--tarwot-color-brand-900, #003446)',
  },
  {
    key: 'updates' as const,
    title: 'Product Updates',
    body: 'New studio tracks, and ecosystem news.',
    icon: <IconBook />,
    color: 'var(--tarwot-color-warning-700, #625901)',
  },
];

export function OnboardingNotificationsScreen(): ReactElement {
  const onboarding = useOnboarding();

  function finish(): void {
    updateOnboarding({ complete: true });
    navigate('/onboarding/complete');
  }

  return (
    <OnboardingFrame
      step={5}
      crumb="Notifications"
      title="Stay on track"
      helper="Choose how you want to be notified. You can change this anytime in the settings."
      footer={
        <>
          <Button className="ob-primary" onClick={finish}>Finish Setup</Button>
          <Button className="ob-secondary" variant="outline" onClick={finish}>Skip</Button>
        </>
      }
    >
      <div className="ob-preferences">
        {PREFERENCES.map((preference) => {
          const checked = onboarding.notifications[preference.key];
          return (
            <div className="ob-preference" key={preference.key}>
              <span className="ob-preference__icon" style={{ color: preference.color }}>{preference.icon}</span>
              <div className="ob-preference__copy">
                <p className="ob-preference__title">{preference.title}</p>
                <p className="ob-preference__body">{preference.body}</p>
              </div>
              <button
                type="button"
                className={['ob-toggle', checked ? 'is-on' : ''].filter(Boolean).join(' ')}
                role="switch"
                aria-checked={checked}
                aria-label={`${preference.title} notifications`}
                onClick={() => updateOnboarding({
                  notifications: { ...onboarding.notifications, [preference.key]: !checked },
                })}
              >
                <span />
              </button>
            </div>
          );
        })}
      </div>
    </OnboardingFrame>
  );
}

export function OnboardingCompleteScreen(): ReactElement {
  return (
    <main className="ob-page">
      <div className="ob-shell">
        <aside className="ob-art" aria-hidden="true">
          <div className="ob-art__inner">
            <Brand className="ob-art__brand" />
            <img className="ob-art__image" src="/onboarding-panel.png" alt="" />
            <div className="ob-art__copy">
              <p className="ob-art__eyebrow">TARWOT</p>
              <h2 className="ob-art__title">You're all set.</h2>
              <p className="ob-art__text">Your learning space is ready. Start a course and build your portfolio.</p>
            </div>
          </div>
        </aside>
        <div className="ob-panel">
      <section className="ob-card ob-card--complete" aria-labelledby="ob-complete-title">
        <div className="ob-breadcrumb">
          <Breadcrumbs items={[{ label: 'Onboarding', to: '/onboarding/skills' }, { label: 'Complete' }]} />
        </div>
        <div className="ob-success" aria-hidden="true"><IconCheck /></div>
        <h1 className="ob-title" id="ob-complete-title">You're all set!</h1>
        <p className="ob-helper">Your learning journey starts now.</p>
        <Button className="ob-primary" onClick={() => navigate('/')}>
          Start Learning <IconArrowRight color="#FFFFFF" />
        </Button>
        <p className="ob-footnote">You can fine-tune learning goals anytime in Profile settings</p>
      </section>
        </div>
      </div>
    </main>
  );
}

type AuthFrameProps = {
  crumb: string;
  title: string;
  helper: string;
  children: ReactNode;
};

function AuthFrame({ crumb, title, helper, children }: AuthFrameProps): ReactElement {
  return (
    <main className="ob-page">
      <div className="ob-shell">
        <aside className="ob-art" aria-hidden="true">
          <div className="ob-art__inner">
            <Brand className="ob-art__brand" />
            <img className="ob-art__image" src="/onboarding-panel.png" alt="" />
            <div className="ob-art__copy">
              <p className="ob-art__eyebrow">TARWOT</p>
              <h2 className="ob-art__title">Welcome back.</h2>
              <p className="ob-art__text">Pick up where you left off and keep building.</p>
            </div>
          </div>
        </aside>
        <div className="ob-panel">
      <section className="ob-card ob-card--auth" aria-labelledby="auth-title">
        <div className="ob-breadcrumb">
          <Breadcrumbs items={[{ label: crumb }]} />
        </div>
        <div className="ob-brand"><Brand /></div>
        <h1 className="ob-title" id="auth-title">{title}</h1>
        <p className="ob-helper">{helper}</p>
        {children}
      </section>
        </div>
      </div>
    </main>
  );
}

export function WelcomeScreen(): ReactElement {
  return (
    <AuthFrame
      crumb="Welcome"
      title="Learn practical digital skills."
      helper="Practice what you learn. Build your portfolio."
    >
      <Button className="ob-primary" onClick={() => navigate('/onboarding/skills')}>Get Started</Button>
      <Button className="ob-secondary" variant="outline" onClick={() => navigate('/login')}>I already have an account</Button>
    </AuthFrame>
  );
}

export function LoginScreen(): ReactElement {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  function login(): void {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address to sign in.');
      return;
    }
    updateOnboarding({ email: email.trim() });
    navigate('/');
  }

  return (
    <AuthFrame
      crumb="Login"
      title="Welcome back"
      helper="Sign in to access your course content, projects and streak."
    >
      <div className="ob-social">
        <Button className="ob-social-btn" variant="outline" onClick={() => navigate('/')}>Continue with Google</Button>
        <Button className="ob-social-btn" variant="outline" onClick={() => navigate('/')}>Continue with Apple</Button>
      </div>
      <div className="ob-divider" aria-hidden="true" />
      <label className="ob-field">
        <span className="ob-field__label">Email</span>
        <Input
          className="ob-input"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setError('');
          }}
          placeholder="example@gmail.com"
        />
        {error ? <span className="ob-error">{error}</span> : null}
      </label>
      <Button className="ob-primary" onClick={login}>Login</Button>
      <p className="ob-legal ob-legal--center">
        Don't have an account?{' '}
        <Button className="ob-inline-link" variant="link" onClick={() => navigate('/onboarding/skills')}>Sign up</Button>
      </p>
    </AuthFrame>
  );
}

export function VerifyScreen(): ReactElement {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  function update(index: number, value: string): void {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...code];
    next[index] = digit;
    setCode(next);
    if (digit && index < 5) inputs.current[index + 1]?.focus();
  }

  return (
    <AuthFrame
      crumb="Verify email"
      title="Verify your email"
      helper="We sent a 6-digit code to example@gmail.com"
    >
      <div className="ob-code">
        {code.map((digit, index) => (
          <input
            key={index}
            ref={(element) => { inputs.current[index] = element; }}
            className="ob-code__input"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(event) => update(index, event.target.value)}
            aria-label={`Verification digit ${index + 1}`}
          />
        ))}
      </div>
      <p className="ob-footnote">Verification codes expire after 10 minutes</p>
      <Button className="ob-primary" onClick={() => navigate('/onboarding/profile')}>Verify</Button>
      <p className="ob-legal ob-legal--center">
        Didn't receive it?{' '}
        <Button className="ob-inline-link" variant="link" onClick={() => showToast('A new code has been sent (demo).', 'info')}>Resend</Button>
      </p>
    </AuthFrame>
  );
}
