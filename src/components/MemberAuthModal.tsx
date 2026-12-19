import { useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  User as UserIcon,
  X,
} from 'lucide-react';
import {
  auth,
  browserLocalPersistence,
  browserSessionPersistence,
  firebaseProjectId,
  setPersistence,
} from '../firebase';
import { useLanguage } from '../i18n/LanguageContext';
import { BrandIcon } from './BrandIcon';

export type AuthModalMode = 'login' | 'register' | 'reset';

interface MemberAuthModalProps {
  open: boolean;
  initialMode?: AuthModalMode;
  onClose: () => void;
  onAuthSuccess?: () => void;
}

export function MemberAuthModal({
  open,
  initialMode = 'login',
  onClose,
  onAuthSuccess,
}: MemberAuthModalProps) {
  const { t } = useLanguage();
  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [providerDisabled, setProviderDisabled] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setErrorMessage(null);
    setProviderDisabled(false);
    setResetSent(false);
  }, [open, initialMode]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, submitting, onClose]);

  if (!open) return null;

  const mapAuthError = (err: unknown): { message: string; isProviderDisabled: boolean } => {
    const code =
      err && typeof err === 'object' && 'code' in err
        ? String((err as { code?: unknown }).code ?? '')
        : '';
    const rawMsg = err instanceof Error ? err.message : '';

    if (
      code === 'auth/operation-not-allowed' ||
      rawMsg.includes('PASSWORD_LOGIN_DISABLED') ||
      rawMsg.includes('operation-not-allowed')
    ) {
      return {
        message: t.authModal.providerDisabledBody,
        isProviderDisabled: true,
      };
    }

    if (code === 'auth/invalid-email') {
      return { message: t.authModal.errInvalidEmail, isProviderDisabled: false };
    }
    if (code === 'auth/weak-password') {
      return { message: t.authModal.errWeakPassword, isProviderDisabled: false };
    }
    if (code === 'auth/email-already-in-use') {
      return { message: t.authModal.errEmailInUse, isProviderDisabled: false };
    }
    if (
      code === 'auth/invalid-credential' ||
      code === 'auth/wrong-password' ||
      code === 'auth/user-not-found' ||
      code === 'auth/invalid-login-credentials'
    ) {
      return { message: t.authModal.errInvalidCredentials, isProviderDisabled: false };
    }
    if (code === 'auth/too-many-requests') {
      return { message: t.authModal.errTooManyRequests, isProviderDisabled: false };
    }
    if (code === 'auth/network-request-failed') {
      return { message: t.common.authNetworkError, isProviderDisabled: false };
    }

    return { message: t.authModal.errGeneric, isProviderDisabled: false };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMessage(t.authModal.errInvalidEmail);
      setProviderDisabled(false);
      return;
    }

    if (mode !== 'reset' && password.length < 6) {
      setErrorMessage(t.authModal.errWeakPassword);
      setProviderDisabled(false);
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);
    setProviderDisabled(false);
    setResetSent(false);

    try {
      if (mode === 'reset') {
        await sendPasswordResetEmail(auth, cleanEmail);
        setResetSent(true);
        return;
      }

      await setPersistence(
        auth,
        rememberMe ? browserLocalPersistence : browserSessionPersistence,
      );

      if (mode === 'register') {
        const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
        const safeName =
          displayName.trim().slice(0, 120) || cleanEmail.split('@')[0].slice(0, 120);
        if (safeName) {
          await updateProfile(cred.user, { displayName: safeName }).catch(() => {
            // Non-blocking profile displayName sync
          });
        }
      } else {
        await signInWithEmailAndPassword(auth, cleanEmail, password);
      }

      setPassword('');
      onAuthSuccess?.();
      onClose();
    } catch (err) {
      const mapped = mapAuthError(err);
      setErrorMessage(mapped.message);
      setProviderDisabled(mapped.isProviderDisabled);
    } finally {
      setSubmitting(false);
    }
  };

  const firebaseProvidersUrl = `https://console.firebase.google.com/project/${firebaseProjectId}/authentication/providers`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="member-auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030806]/82 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !submitting) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-[448px] overflow-hidden rounded-3xl border border-[#223F33] bg-[#0B1914] shadow-2xl shadow-black/75">
        {/* Top Accent Strip */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-[#10B981] via-[#E5A93B] to-[#10B981]"
        />

        <div className="p-6 sm:p-7">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <BrandIcon className="h-8 w-8 shrink-0" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5A93B]">
                  {t.authModal.kicker}
                </p>
                <h2
                  id="member-auth-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#F3F5F2] leading-tight mt-0.5"
                >
                  {mode === 'login'
                    ? t.authModal.loginTitle
                    : mode === 'register'
                      ? t.authModal.registerTitle
                      : t.authModal.resetTitle}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              aria-label={t.common.close}
              className="h-8 w-8 rounded-lg border border-[#1F3A2F] bg-[#07110E] text-[#8BA398] hover:text-[#F3F5F2] hover:border-[#345B4B] flex items-center justify-center transition-colors cursor-pointer shrink-0 disabled:opacity-50"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-2.5 text-xs sm:text-sm text-[#9BB2A7] leading-relaxed">
            {mode === 'login'
              ? t.authModal.loginSubtitle
              : mode === 'register'
                ? t.authModal.registerSubtitle
                : t.authModal.resetSubtitle}
          </p>

          {/* Login / Register Segmented Switcher */}
          {mode !== 'reset' && (
            <div
              role="tablist"
              className="mt-5 grid grid-cols-2 p-1 rounded-xl bg-[#07110E] border border-[#1E372D]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => {
                  setMode('login');
                  setErrorMessage(null);
                  setProviderDisabled(false);
                }}
                className={`py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  mode === 'login'
                    ? 'bg-[#173027] text-[#F3F5F2] shadow-sm'
                    : 'text-[#8BA398] hover:text-[#F3F5F2]'
                }`}
              >
                {t.authModal.tabLogin}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                onClick={() => {
                  setMode('register');
                  setErrorMessage(null);
                  setProviderDisabled(false);
                }}
                className={`py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  mode === 'register'
                    ? 'bg-[#173027] text-[#E5A93B] shadow-sm'
                    : 'text-[#8BA398] hover:text-[#F3F5F2]'
                }`}
              >
                {t.authModal.tabRegister}
              </button>
            </div>
          )}

          {/* Error or Firebase Setup Notice */}
          {errorMessage && (
            <div
              role="alert"
              className={`mt-4 rounded-xl border p-3.5 text-xs leading-relaxed ${
                providerDisabled
                  ? 'border-[#8A6518] bg-[#241B08] text-[#FDE68A]'
                  : 'border-[#7F1D1D] bg-[#2A1215] text-[#FCA5A5]'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5 min-w-0">
                  {providerDisabled && (
                    <p className="font-semibold text-[#FEF3C7]">
                      {t.authModal.providerDisabledTitle}
                    </p>
                  )}
                  <p>{errorMessage}</p>
                  {providerDisabled && (
                    <a
                      href={firebaseProvidersUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#E5A93B] hover:text-[#F5C45E] underline pt-0.5"
                    >
                      <span>{t.authModal.providerDisabledLink}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          {resetSent && (
            <div
              role="status"
              className="mt-4 rounded-xl border border-[#1E5641] bg-[#0B261C] p-3.5 text-xs text-[#A7F3D0] flex items-start gap-2.5"
            >
              <CheckCircle2 className="h-4 w-4 text-[#6EE7B7] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t.authModal.resetSuccess}</span>
            </div>
          )}

          {/* Direct Email & Password Form */}
          <form onSubmit={(e) => void handleSubmit(e)} className="mt-5 space-y-4">
            {mode === 'register' && (
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="member-auth-name"
                    className="text-xs font-medium text-[#C8D6CF]"
                  >
                    {t.authModal.nameLabel}
                  </label>
                  <span className="text-[11px] text-[#7F968B]">
                    {t.authModal.nameOptional}
                  </span>
                </div>
                <div className="relative mt-1.5">
                  <UserIcon
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#668075]"
                    aria-hidden="true"
                  />
                  <input
                    id="member-auth-name"
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder={t.authModal.namePlaceholder}
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] placeholder:text-[#5B7469] focus:border-[#E5A93B] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="member-auth-email"
                className="block text-xs font-medium text-[#C8D6CF]"
              >
                {t.authModal.emailLabel}
              </label>
              <div className="relative mt-1.5">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#668075]"
                  aria-hidden="true"
                />
                <input
                  id="member-auth-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.authModal.emailPlaceholder}
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] placeholder:text-[#5B7469] focus:border-[#E5A93B] focus:outline-none"
                />
              </div>
            </div>

            {mode !== 'reset' && (
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="member-auth-password"
                    className="text-xs font-medium text-[#C8D6CF]"
                  >
                    {t.authModal.passwordLabel}
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        setMode('reset');
                        setErrorMessage(null);
                        setProviderDisabled(false);
                        setResetSent(false);
                      }}
                      className="text-[11px] font-medium text-[#E5A93B] hover:text-[#F5C45E] cursor-pointer"
                    >
                      {t.authModal.forgotPasswordBtn}
                    </button>
                  )}
                </div>

                <div className="relative mt-1.5">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#668075]"
                    aria-hidden="true"
                  />
                  <input
                    id="member-auth-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t.authModal.passwordPlaceholder}
                    className="w-full pl-10 pr-11 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] placeholder:text-[#5B7469] focus:border-[#E5A93B] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? t.authModal.hidePasswordAria : t.authModal.showPasswordAria
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 h-7 w-7 rounded-md text-[#7F968B] hover:text-[#F3F5F2] flex items-center justify-center cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {mode === 'register' && (
                  <p className="mt-1.5 text-[11px] text-[#7F968B]">{t.authModal.passwordHint}</p>
                )}
              </div>
            )}

            {mode !== 'reset' && (
              <label className="flex items-center gap-2.5 text-xs text-[#A8BEB4] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-[#264639] bg-[#07110E] accent-[#E5A93B] cursor-pointer"
                />
                <span>{t.authModal.rememberMe}</span>
              </label>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 px-4 rounded-xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] text-sm font-bold transition-colors cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
            >
              {submitting
                ? t.authModal.submitting
                : mode === 'login'
                  ? t.authModal.submitLogin
                  : mode === 'register'
                    ? t.authModal.submitRegister
                    : t.authModal.submitReset}
            </button>

            {mode === 'reset' && (
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setErrorMessage(null);
                  setResetSent(false);
                }}
                className="w-full py-2 text-xs font-semibold text-[#9BB2A7] hover:text-[#F3F5F2] cursor-pointer"
              >
                {t.authModal.backToLoginBtn}
              </button>
            )}
          </form>

          {/* Footer Promise */}
          <div className="mt-5 pt-4 border-t border-[#182E25] flex items-start gap-2.5 text-[11px] text-[#7F968B] leading-relaxed">
            <ShieldCheck className="h-4 w-4 text-[#6EE7B7] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.authModal.cloudPromise}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
