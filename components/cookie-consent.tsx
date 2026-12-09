'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

const GA_MEASUREMENT_ID = 'G-YBXMB5J2CG';
const CONSENT_STORAGE_KEY = 'ermeson-cookie-consent-v1';

type ConsentChoice = 'accepted' | 'rejected';

declare global {
  interface Window {
    dataLayer: IArguments[];
    gtag?: (...args: unknown[]) => void;
    __ermesonGaConfigured?: boolean;
  }
}

function prepareGoogleTag() {
  window.dataLayer = window.dataLayer || [];

  window.gtag =
    window.gtag ||
    function () {
      window.dataLayer.push(arguments);
    };
}

function updateGoogleConsent(analytics: 'granted' | 'denied') {
  prepareGoogleTag();

  window.gtag?.('consent', 'update', {
    analytics_storage: analytics,
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
}

function removeGoogleAnalyticsCookies() {
  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.split('=')[0]?.trim();

    if (name === '_ga' || name?.startsWith('_ga_')) {
      document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    }
  });
}

export default function CookieConsent() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [gaReady, setGaReady] = useState(false);
  const lastPageView = useRef<string>('');

  useEffect(() => {
    // O consentimento padrão já foi definido pelo Script beforeInteractive
    // no app/layout.tsx, antes da hidratação e de qualquer medição.
    prepareGoogleTag();

    const storedChoice = window.localStorage.getItem(CONSENT_STORAGE_KEY);

    if (storedChoice === 'accepted' || storedChoice === 'rejected') {
      setChoice(storedChoice);
      setAnalyticsEnabled(storedChoice === 'accepted');
    }

    setIsReady(true);
  }, []);

  const saveChoice = useCallback((nextChoice: ConsentChoice) => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, nextChoice);
    setChoice(nextChoice);
    setAnalyticsEnabled(nextChoice === 'accepted');
    setShowPreferences(false);

    if (nextChoice === 'accepted') {
      updateGoogleConsent('granted');
    } else {
      updateGoogleConsent('denied');
      removeGoogleAnalyticsCookies();
      setGaReady(false);
      lastPageView.current = '';
    }
  }, []);

  useEffect(() => {
    const openPreferences = () => {
      setAnalyticsEnabled(choice === 'accepted');
      setShowPreferences(true);
    };

    window.addEventListener('ermeson:open-cookie-preferences', openPreferences);

    return () => {
      window.removeEventListener('ermeson:open-cookie-preferences', openPreferences);
    };
  }, [choice]);

  useEffect(() => {
    if (choice !== 'accepted') {
      return;
    }

    let cancelled = false;

    prepareGoogleTag();
    updateGoogleConsent('granted');

    if (window.__ermesonGaConfigured) {
      setGaReady(true);
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-ermeson-google-analytics="true"]',
    );

    const onLoad = () => {
      window.gtag?.('js', new Date());
      window.gtag?.('config', GA_MEASUREMENT_ID, {
        send_page_view: false,
      });

      window.__ermesonGaConfigured = true;

      if (!cancelled) {
        setGaReady(true);
      }
    };

    const onError = () => {
      if (!cancelled) {
        setGaReady(false);
      }
    };

    if (existingScript) {
      if (window.__ermesonGaConfigured) {
        setGaReady(true);
        return;
      }

      existingScript.addEventListener('load', onLoad, { once: true });
      existingScript.addEventListener('error', onError, { once: true });

      return () => {
        cancelled = true;
        existingScript.removeEventListener('load', onLoad);
        existingScript.removeEventListener('error', onError);
      };
    }

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    script.dataset.ermesonGoogleAnalytics = 'true';
    script.addEventListener('load', onLoad, { once: true });
    script.addEventListener('error', onError, { once: true });
    document.head.appendChild(script);

    return () => {
      cancelled = true;
      script.removeEventListener('load', onLoad);
      script.removeEventListener('error', onError);
    };
  }, [choice]);

  useEffect(() => {
    if (choice !== 'accepted' || !gaReady) {
      return;
    }

    const pagePath = pathname || '/';

    if (lastPageView.current === pagePath) {
      return;
    }

    lastPageView.current = pagePath;

    window.gtag?.('event', 'page_view', {
      page_path: pagePath,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [choice, gaReady, pathname]);

  if (!isReady || (choice !== null && !showPreferences)) {
    return null;
  }

  const openSettings = () => {
    setAnalyticsEnabled(choice === 'accepted');
    setShowPreferences(true);
  };

  return (
    <section
      className='fixed inset-x-4 bottom-4 z-[9999] mx-auto max-h-[85vh] w-auto max-w-3xl overflow-y-auto rounded-2xl border border-border-color bg-darkest-gray p-5 text-light-gray-2 shadow-2xl sm:bottom-6 sm:left-auto sm:right-6'
      role='dialog'
      aria-modal='false'
      aria-labelledby='cookie-consent-title'
      aria-describedby='cookie-consent-description'
    >
      <div className='flex flex-col gap-4'>
        <div>
          <h2 id='cookie-consent-title' className='text-lg font-semibold'>
            {showPreferences ? 'Preferências de cookies' : 'Sua privacidade importa'}
          </h2>

          <p id='cookie-consent-description' className='mt-2 text-sm leading-6 opacity-90'>
            {showPreferences
              ? 'Escolha se permite a medição opcional do Google Analytics. Os recursos estritamente necessários do site continuam funcionando.'
              : 'O Google Analytics ajuda a entender como o portfólio é utilizado. Essa medição opcional só é ativada com sua autorização. Você pode aceitar, rejeitar ou configurar sua escolha.'}
          </p>

          <p className='mt-2 text-sm'>
            <Link
              href='/politica-de-privacidade'
              className='underline underline-offset-4 hover:opacity-80'
            >
              Leia nossa Política de Privacidade
            </Link>
          </p>
        </div>

        {showPreferences ? (
          <div className='rounded-xl border border-border-color p-4'>
            <label className='flex cursor-pointer items-start gap-3'>
              <input
                type='checkbox'
                checked={analyticsEnabled}
                onChange={(event) => setAnalyticsEnabled(event.target.checked)}
                className='mt-1 h-4 w-4 accent-current'
              />
              <span className='flex flex-col gap-1'>
                <span className='font-semibold'>Google Analytics (opcional)</span>
                <span className='text-sm leading-5 opacity-80'>
                  Permite medir visitas e interações para melhorar o portfólio. Se desativado,
                  a tag do Google Analytics não será carregada para essa medição.
                </span>
              </span>
            </label>
          </div>
        ) : null}

        <div className='flex flex-wrap items-center justify-end gap-2'>
          {showPreferences ? (
            <>
              <button
                type='button'
                onClick={() => setShowPreferences(false)}
                className='min-h-10 rounded-lg border border-border-color px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-80'
              >
                Cancelar
              </button>
              <button
                type='button'
                onClick={() => saveChoice(analyticsEnabled ? 'accepted' : 'rejected')}
                className='min-h-10 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition-opacity hover:opacity-80'
              >
                Salvar preferências
              </button>
            </>
          ) : (
            <>
              <button
                type='button'
                onClick={() => saveChoice('rejected')}
                className='min-h-10 rounded-lg border border-border-color px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-80'
              >
                Rejeitar
              </button>
              <button
                type='button'
                onClick={openSettings}
                className='min-h-10 rounded-lg border border-border-color px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-80'
              >
                Configurar
              </button>
              <button
                type='button'
                onClick={() => saveChoice('accepted')}
                className='min-h-10 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition-opacity hover:opacity-80'
              >
                Aceitar
              </button>
            </>
          )}
        </div>

        <p className='text-xs leading-5 opacity-70'>
          Sua escolha fica salva neste navegador. Você pode alterá-la a qualquer momento em
          “Preferências de cookies”, no rodapé.
        </p>
      </div>
    </section>
  );
}
