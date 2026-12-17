import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { UI_TRANSLATIONS } from '../i18n/translations';
import type { AppLanguage } from '../i18n/types';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

function detectCurrentLanguage(): AppLanguage {
  try {
    const docLang = document.documentElement.lang;
    if (docLang === 'de' || docLang === 'tr' || docLang === 'en') {
      return docLang;
    }
    const stored = window.localStorage.getItem('for_melly_lang_v1');
    if (stored === 'de' || stored === 'tr' || stored === 'en') {
      return stored;
    }
  } catch {
    // Ignore storage read failure
  }
  return 'en';
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    const lang = detectCurrentLanguage();
    return {
      hasError: true,
      errorMessage: error.message || UI_TRANSLATIONS[lang].errorBoundary.fallbackError,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('For Melly UI ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      const lang = detectCurrentLanguage();
      const copy = UI_TRANSLATIONS[lang].errorBoundary;
      let displayDetail = this.state.errorMessage;
      try {
        const parsed = JSON.parse(this.state.errorMessage) as { error?: string; path?: string };
        if (parsed.error) {
          displayDetail = parsed.path
            ? `${parsed.error} (${parsed.path})`
            : parsed.error;
        }
      } catch {
        // Keep plain string message
      }

      return (
        <div className="min-h-screen flex items-center justify-center bg-[#07110E] p-6 text-[#F3F5F2]">
          <div className="max-w-md w-full rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-7 space-y-4">
            <h1 className="font-display text-2xl font-bold text-[#F3F5F2]">
              {copy.title}
            </h1>
            <p className="text-sm text-[#A8BEB4] leading-relaxed">
              {copy.subtitle}
            </p>
            <p className="text-xs font-mono text-[#FCA5A5] bg-[#2A1215] border border-[#7F1D1D] rounded-lg p-3 break-words">
              {displayDetail}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2.5 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors cursor-pointer"
            >
              {copy.reloadBtn}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
