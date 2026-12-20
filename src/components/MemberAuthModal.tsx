import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  loginMemberAccount,
  MemberAuthApiError,
  registerMemberAccount,
  type AuthMember,
  type MemberTripData,
} from '../services/memberAuthApi';
import type { MemberProfile } from '../types/bali';
import { BrandIcon } from './BrandIcon';

export type AuthModalMode = 'login' | 'register';

interface MemberAuthModalProps {
  open: boolean;
  initialMode?: AuthModalMode;
  initialProfile: MemberProfile;
  initialTripData: MemberTripData;
  onClose: () => void;
  onAuthenticated: (member: AuthMember, tripData: MemberTripData) => void;
}

export function MemberAuthModal({
  open,
  initialMode = 'login',
  initialProfile,
  initialTripData,
  onClose,
  onAuthenticated,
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
  const [suggestRegisterSwitch, setSuggestRegisterSwitch] = useState(false);

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setErrorMessage(null);
    setSuggestRegisterSwitch(false);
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

  const mapAuthError = (err: unknown): { message: string; showRegisterHint: boolean } => {
    if (err instanceof MemberAuthApiError) {
      if (err.code === 'INVALID_EMAIL') {
        return { message: t.authModal.errInvalidEmail, showRegisterHint: false };
      }
      if (err.code === 'WEAK_PASSWORD') {
        return { message: t.authModal.errWeakPassword, showRegisterHint: false };
      }
      if (err.code === 'EMAIL_IN_USE') {
        return { message: t.authModal.errEmailInUse, showRegisterHint: false };
      }
      if (err.code === 'INVALID_CREDENTIALS') {
        return {
          message: t.authModal.errInvalidCredentials,
          showRegisterHint: mode === 'login',
        };
      }
      if (err.code === 'TOO_MANY_REQUESTS') {
        return { message: t.authModal.errTooManyRequests, showRegisterHint: false };
      }
    }
    if (err instanceof TypeError) {
      return { message: t.common.authNetworkError, showRegisterHint: false };
    }
    return { message: t.authModal.errGeneric, showRegisterHint: false };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMessage(t.authModal.errInvalidEmail);
      setSuggestRegisterSwitch(false);
      return;
    }

    if (password.length < 6) {
      setErrorMessage(t.authModal.errWeakPassword);
      setSuggestRegisterSwitch(false);
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);
    setSuggestRegisterSwitch(false);

    try {
      const result =
        mode === 'register'
          ? await registerMemberAccount({
              email: cleanEmail,
              password,
              displayName: displayName.trim().slice(0, 120),
              rememberMe,
              initialProfile,
              initialTripData,
            })
          : await loginMemberAccount({
              email: cleanEmail,
              password,
              rememberMe,
            });

      setPassword('');
      onAuthenticated(result.member, result.tripData);
      onClose();
    } catch (err) {
      const mapped = mapAuthError(err);
      setErrorMessage(mapped.message);
      setSuggestRegisterSwitch(mapped.showRegisterHint);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="member-auth-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto p-4 bg-[#030806]/82 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !submitting) {
          onClose();
        }
      }}
    >
      <div className="relative my-auto w-full max-w-[448px] overflow-hidden rounded-3xl border border-[#223F33] bg-[#0B1914] shadow-2xl shadow-black/75">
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
                <p className="text-xs font-medium text-[#E5A93B]">{t.authModal.kicker}</p>
                <h2
                  id="member-auth-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#F3F5F2] leading-tight mt-0.5"
                >
                  {mode === 'login' ? t.authModal.loginTitle : t.authModal.registerTitle}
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
            {mode === 'login' ? t.authModal.loginSubtitle : t.authModal.registerSubtitle}
          </p>

          {/* Login / Register Segmented Switcher */}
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
                setSuggestRegisterSwitch(false);
              }}
              className={`py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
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
                setSuggestRegisterSwitch(false);
              }}
              className={`py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'register'
                  ? 'bg-[#173027] text-[#E5A93B] shadow-sm'
                  : 'text-[#8BA398] hover:text-[#F3F5F2]'
              }`}
            >
              {t.authModal.tabRegister}
            </button>
          </div>

          {/* Inline Error Alert with One-Click Switch to Register */}
          {errorMessage && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-[#7F1D1D] bg-[#2A1215] p-3.5 text-xs text-[#FCA5A5] leading-relaxed space-y-2"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <p>{errorMessage}</p>
              </div>
              {suggestRegisterSwitch && (
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setErrorMessage(null);
                    setSuggestRegisterSwitch(false);
                  }}
                  className="ml-6 inline-flex items-center font-semibold text-[#E5A93B] hover:text-[#F5C45E] underline cursor-pointer"
                >
                  {t.authModal.switchToRegisterHint}
                </button>
              )}
            </div>
          )}

          {/* Direct Email & Password Form */}
          <form noValidate onSubmit={(e) => void handleSubmit(e)} className="mt-5 space-y-4">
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
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.authModal.emailPlaceholder}
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] placeholder:text-[#5B7469] focus:border-[#E5A93B] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="member-auth-password"
                className="block text-xs font-medium text-[#C8D6CF]"
              >
                {t.authModal.passwordLabel}
              </label>

              <div className="relative mt-1.5">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#668075]"
                  aria-hidden="true"
                />
                <input
                  id="member-auth-password"
                  type={showPassword ? 'text' : 'password'}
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

            <label className="flex items-center gap-2.5 text-xs text-[#A8BEB4] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-[#264639] bg-[#07110E] accent-[#E5A93B] cursor-pointer"
              />
              <span>{t.authModal.rememberMe}</span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 px-4 rounded-xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] text-sm font-bold transition-colors cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
            >
              {submitting
                ? t.authModal.submitting
                : mode === 'login'
                  ? t.authModal.submitLogin
                  : t.authModal.submitRegister}
            </button>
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
