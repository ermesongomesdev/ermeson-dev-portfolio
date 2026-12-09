'use client';

export default function CookiePreferencesTrigger() {
  const openPreferences = () => {
    window.dispatchEvent(new Event('ermeson:open-cookie-preferences'));
  };

  return (
    <button
      type='button'
      onClick={openPreferences}
      className='text-light-gray-2 underline-offset-4 transition-opacity hover:opacity-80 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4'
      aria-label='Abrir preferências de cookies'
    >
      Preferências de cookies
    </button>
  );
}
