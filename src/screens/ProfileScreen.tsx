import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useState } from 'react';
import type { ReactElement } from 'react';
import {
  AchievementTile,
  Badge,
  Breadcrumbs,
  Button,
  Card,
  Page,
  ProgressBar,
  TrophyIcon,
} from '../components';
import {
  IconAlert,
  IconAlertCircle,
  IconCopy,
  IconHelp,
  IconLock,
  IconPencil,
  IconShield,
  IconTrophy,
  IconTrash,
  IconUser,
  IconVerified,
} from '../components/icons';
import { formatUnlockDate, useAchievements } from '../app/achievements';
import type { Trophy } from '../app/achievements';
import { showToast } from '../app/toast';
import { navigate } from '../app/router';
import { PROFILE } from '../data/portfolio';

const HELP_LINKS = [
  { label: 'Privacy Policy', icon: <IconShield /> },
  { label: 'Help & Support', icon: <IconHelp /> },
  { label: 'About TARWOT', icon: <IconUser /> },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,20}$/;

type ProfileDraft = {
  name: string;
  username: string;
  email: string;
  bio: string;
};

type FieldErrors = Partial<Record<keyof ProfileDraft, string>>;
type DeleteErrors = { email?: string; form?: string };

function slugify(value: string): string {
  return (
    value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'your-name'
  );
}

function validateProfile(draft: ProfileDraft): FieldErrors {
  const errors: FieldErrors = {};

  if (!draft.name.trim()) errors.name = 'Full name is required.';
  else if (draft.name.trim().length < 2) errors.name = 'Enter at least 2 characters.';

  if (!draft.username.trim()) errors.username = 'Public username is required.';
  else if (!USERNAME_PATTERN.test(draft.username.trim()))
    errors.username = 'Use 3–20 letters, numbers or underscores only.';

  if (!draft.email.trim()) errors.email = 'Email address is required.';
  else if (!EMAIL_PATTERN.test(draft.email.trim())) errors.email = 'Enter a valid email address.';

  if (!draft.bio.trim()) errors.bio = 'Bio cannot be empty.';

  return errors;
}

function validateDeleteEmail(value: string): string | undefined {
  const email = value.trim();
  if (!email) return 'Enter your email address to continue.';
  if (!EMAIL_PATTERN.test(email)) return 'That does not look like a valid email address.';
  if (email.toLowerCase() !== PROFILE.registeredEmail.toLowerCase())
    return 'This email does not match the address registered to your account.';
  return undefined;
}

export default function ProfileScreen(): ReactElement {
  const saved: ProfileDraft = {
    name: PROFILE.name,
    username: PROFILE.username,
    email: PROFILE.email,
    bio: PROFILE.bio,
  };
  const [draft, setDraft] = useState<ProfileDraft>(saved);
  const [editing, setEditing] = useState(false);
  const [profileErrors, setProfileErrors] = useState<FieldErrors>({});
  const [deleteEmail, setDeleteEmail] = useState('');
  const [reason, setReason] = useState(PROFILE.deleteReason);
  const [deleteErrors, setDeleteErrors] = useState<DeleteErrors>({});
  const { trophies, stats, unlockedCount, total, nextTrophy } = useAchievements();

  const latestUnlocked = trophies
    .filter((trophy) => trophy.unlocked)
    .sort((a, b) => b.xp - a.xp)
    .slice(0, 2);
  const upcoming = trophies
    .filter((trophy) => !trophy.unlocked)
    .sort(
      (a, b) =>
        a.progress / a.threshold - b.progress / b.threshold || a.threshold - b.threshold,
    )
    .slice(0, 4 - latestUnlocked.length);
  const previewTrophies: Trophy[] = [...latestUnlocked, ...upcoming];

  const changed = (Object.keys(saved) as (keyof ProfileDraft)[]).some(
    (key) => draft[key] !== saved[key],
  );

  const publicHost = `tarwot.dev/p/${slugify(draft.name)}`;
  const publicUrl = `https://${publicHost}`;
  const usernameUrl = `tarwot.com/${draft.username.trim() || PROFILE.username}`;

  const updateField = (key: keyof ProfileDraft, value: string) => {
    setDraft((current) => ({ ...current, [key]: value }));
    setProfileErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const startEditing = () => {
    setEditing(true);
    setProfileErrors({});
  };

  const cancelEditing = () => {
    setDraft(saved);
    setEditing(false);
    setProfileErrors({});
    showToast('Profile changes discarded.', 'info');
  };

  const saveProfile = () => {
    const errors = validateProfile(draft);
    setProfileErrors(errors);
    if (Object.keys(errors).length) {
      showToast('Please fix the highlighted fields before saving.', 'error');
      return;
    }
    setEditing(false);
    showToast('Profile changes saved.');
  };

  const copyPublicLink = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      showToast('Public link copied to your clipboard.');
    } catch {
      showToast('Copy is blocked in this browser — select the link manually.', 'info');
    }
  };

  const submitDelete = () => {
    const error = validateDeleteEmail(deleteEmail);
    setDeleteErrors({
      email: error,
      form: error ? 'Account deletion was not started. Fix the highlighted field and try again.' : undefined,
    });
    if (error) {
      showToast('Please fix the highlighted field before continuing.', 'error');
      return;
    }
    showToast('Account deletion is disabled in this demo.', 'info');
  };

  return (
    <Page
      className="pf-profile-page"
      eyebrow={<Breadcrumbs items={[{ label: 'Profile & Settings' }]} />}
      title="Profile & Settings"
      actions={
        <>
          <Button
            className="tw-btn--ghost"
            onClick={() => {
              showToast('You have been logged out in this demo.', 'info');
              navigate('/welcome');
            }}
          >
            Logout
          </Button>
          {editing ? (
            <>
              <Button className="tw-btn--ghost" onClick={cancelEditing}>
                Cancel
              </Button>
              <Button onClick={saveProfile} disabled={!changed}>
                {changed ? 'Save Changes' : 'Editing'}
              </Button>
            </>
          ) : (
            <Button onClick={startEditing}>Edit Profile</Button>
          )}
        </>
      }
    >
      <div className="pf-profile-layout">
        <div className="pf-profile-side">
          <Card className="pf-profile-card">
            <div className="pf-profile-identity">
              <span className="pf-avatar">
                <img src="/frame-image-0.jpg" alt={PROFILE.name} />
              </span>
              <div>
                <h2>{draft.name}</h2>
                <p>@{draft.username}</p>
              </div>
            </div>
            <p className="pf-profile-role">{PROFILE.role}</p>
            <div className="pf-profile-url">
              <span>{publicHost}</span>
              <Button size="sm" className="tw-btn--ghost" icon={<IconCopy />} onClick={copyPublicLink}>
                Copy
              </Button>
            </div>
            <p className="pf-profile-url-note">Updates automatically from your full name.</p>
          </Card>

          <Card className="pf-profile-card pf-trophy-panel">
            <div className="pf-trophy-panel__head">
              <h3 className="pf-profile-section-title">
                <IconTrophy /> Trophy Hall
              </h3>
              <Badge tone="progress">Level {stats.level}</Badge>
            </div>
            <div className="pf-trophy-panel__level">
              {stats.xp} XP · {unlockedCount} of {total} trophies
            </div>
            <div className="pf-trophy-panel__meter">
              <ProgressBar
                percent={(stats.levelXp / stats.nextLevelXp) * 100}
                label={`${stats.levelXp} of ${stats.nextLevelXp} XP to Level ${stats.level + 1}`}
              />
            </div>
            <div className="pf-trophy-panel__tiles">
              {previewTrophies.map((trophy) => (
                <AchievementTile
                  key={trophy.id}
                  icon={trophy.unlocked ? <TrophyIcon icon={trophy.icon} /> : <IconLock />}
                  name={trophy.name}
                  date={
                    trophy.unlocked
                      ? formatUnlockDate(trophy.unlockedOn)
                      : `${trophy.progress}/${trophy.threshold} · ${trophy.requirement}`
                  }
                  tone={trophy.tone}
                  locked={!trophy.unlocked}
                />
              ))}
            </div>
            {nextTrophy ? (
              <p className="pf-trophy-panel__next">
                Next unlock: <strong>{nextTrophy.name}</strong> — {nextTrophy.requirement} (
                {nextTrophy.progress}/{nextTrophy.threshold})
              </p>
            ) : (
              <p className="pf-trophy-panel__next">
                <strong>Every trophy unlocked!</strong> You have completed the Trophy Hall.
              </p>
            )}
            <Button
              className="tw-btn--ghost"
              iconRight={<IconTrophy />}
              onClick={() => navigate('/achievements')}
            >
              View Trophy Hall
            </Button>
          </Card>

          <Card className="pf-profile-card">
            <h3 className="pf-profile-section-title">
              <IconLock /> Account Credentials
            </h3>
            <div className="pf-profile-credential">
              <span>Registered Email</span>
              <strong>{PROFILE.registeredEmail}</strong>
            </div>
            <div className="pf-profile-credential">
              <span>Cohort Enrollment</span>
              <strong>{PROFILE.cohort}</strong>
            </div>
          </Card>

          <Card className="pf-profile-card pf-profile-card--links">
            {HELP_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => showToast(`${item.label} is a Figma demo link.`, 'info')}
              >
                <span>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </Card>

          <button type="button" className="pf-profile-back" onClick={() => navigate('/portfolio')}>
            Back to portfolio
          </button>
        </div>

        <div className="pf-profile-main">
          <Card className="pf-profile-card">
            <div className="pf-profile-card__head">
              <h3 className="pf-profile-section-title">Personal Information</h3>
              {editing ? (
                <button type="button" className="pf-profile-edit-toggle" onClick={cancelEditing}>
                  Cancel edit
                </button>
              ) : (
                <button type="button" className="pf-profile-edit-toggle" onClick={startEditing}>
                  <IconPencil /> Edit
                </button>
              )}
            </div>

            {editing && !changed ? (
              <p className="pf-profile-edit-hint">Make a change to enable saving.</p>
            ) : null}

            {Object.keys(profileErrors).length ? (
              <div className="pf-profile-alert pf-profile-alert--error" role="alert">
                <IconAlertCircle />
                <span>Please fix the highlighted fields before saving.</span>
              </div>
            ) : null}

            <label className={`pf-profile-field${profileErrors.name ? ' has-error' : ''}`}>
              <span>Full Name</span>
              <Input
                value={draft.name}
                readOnly={!editing}
                aria-invalid={Boolean(profileErrors.name)}
                onChange={(event) => updateField('name', event.target.value)}
              />
              {profileErrors.name ? (
                <small className="pf-profile-error" role="alert">
                  <IconAlertCircle /> {profileErrors.name}
                </small>
              ) : null}
            </label>

            <label className={`pf-profile-field${profileErrors.username ? ' has-error' : ''}`}>
              <span>Public Username</span>
              <Input
                value={draft.username}
                readOnly={!editing}
                aria-invalid={Boolean(profileErrors.username)}
                onChange={(event) => updateField('username', event.target.value)}
              />
              <small>{usernameUrl}</small>
              {profileErrors.username ? (
                <small className="pf-profile-error" role="alert">
                  <IconAlertCircle /> {profileErrors.username}
                </small>
              ) : null}
            </label>

            <label className={`pf-profile-field${profileErrors.bio ? ' has-error' : ''}`}>
              <span>Bio</span>
              <Textarea
                rows={4}
                value={draft.bio}
                readOnly={!editing}
                maxLength={500}
                aria-invalid={Boolean(profileErrors.bio)}
                onChange={(event) => updateField('bio', event.target.value)}
              />
              <small className="pf-profile-count">{draft.bio.length}/500 Characters</small>
              {profileErrors.bio ? (
                <small className="pf-profile-error" role="alert">
                  <IconAlertCircle /> {profileErrors.bio}
                </small>
              ) : null}
            </label>

            <label className={`pf-profile-field${profileErrors.email ? ' has-error' : ''}`}>
              <span>Email Address</span>
              <div className="pf-profile-email">
                <Input
                  value={draft.email}
                  readOnly={!editing}
                  aria-invalid={Boolean(profileErrors.email)}
                  onChange={(event) => updateField('email', event.target.value)}
                />
                <span className="pf-profile-verified">
                  <IconVerified /> VERIFIED
                </span>
              </div>
              {profileErrors.email ? (
                <small className="pf-profile-error" role="alert">
                  <IconAlertCircle /> {profileErrors.email}
                </small>
              ) : null}
            </label>
          </Card>

          <Card className="pf-profile-card pf-profile-delete">
            <div className="pf-profile-delete__head">
              <h3 className="pf-profile-section-title">
                <IconTrash /> Delete Account
              </h3>
              <span className="pf-profile-danger-tag">
                <IconAlert /> Permanent action
              </span>
              <Button size="sm" className="tw-btn--ghost" onClick={submitDelete}>
                Delete Account
              </Button>
            </div>

            <div className="pf-profile-alert pf-profile-alert--warning" role="note">
              <IconAlert />
              <span>
                Deleting your account is permanent. Your portfolio, lessons and achievements cannot be
                recovered.
              </span>
            </div>

            {deleteErrors.form ? (
              <div className="pf-profile-alert pf-profile-alert--error" role="alert">
                <IconAlertCircle />
                <span>{deleteErrors.form}</span>
              </div>
            ) : null}

            <label className={`pf-profile-field${deleteErrors.email ? ' has-error' : ''}`}>
              <span>Enter your email address</span>
              <Input
                value={deleteEmail}
                onChange={(event) => {
                  setDeleteEmail(event.target.value);
                  setDeleteErrors((current) => ({ ...current, email: undefined, form: undefined }));
                }}
                placeholder={PROFILE.deletePlaceholder}
                aria-invalid={Boolean(deleteErrors.email)}
              />
              <small>
                Confirm with <strong>{PROFILE.registeredEmail}</strong>.
              </small>
              {deleteErrors.email ? (
                <small className="pf-profile-error" role="alert">
                  <IconAlertCircle /> {deleteErrors.email}
                </small>
              ) : null}
            </label>

            <label className="pf-profile-field">
              <span>Why do you want to delete your account?</span>
              <select
                value={reason}
                onChange={(event) => {
                  setReason(event.target.value);
                  setDeleteErrors((current) => ({ ...current, form: undefined }));
                }}
              >
                <option>{PROFILE.deleteReason}</option>
                <option>I am taking a break</option>
                <option>Other</option>
              </select>
              <small className="pf-profile-count">(Optional)</small>
            </label>
          </Card>
        </div>
      </div>
    </Page>
  );
}
