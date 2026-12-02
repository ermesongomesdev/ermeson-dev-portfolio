
export default function Loading() {
  return (
    <main
      className='mx-auto min-h-screen w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14'
      role='status'
      aria-label='Carregando página'
      aria-busy='true'
    >
      <div className='animate-pulse motion-reduce:animate-none'>
        <div className='mb-10 space-y-4'>
          <div className='h-3 w-24 rounded-full bg-white/10' />
          <div className='h-9 w-64 max-w-full rounded-lg bg-white/10' />
          <div className='h-4 w-80 max-w-full rounded-lg bg-white/[0.06]' />
        </div>

        <div className='space-y-6'>
          <div className='h-48 w-full rounded-2xl border border-white/[0.06] bg-white/[0.035] sm:h-56' />

          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className='space-y-4 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-5'
              >
                <div className='h-5 w-2/3 rounded-md bg-white/10' />
                <div className='h-3 w-full rounded-md bg-white/[0.06]' />
                <div className='h-3 w-4/5 rounded-md bg-white/[0.06]' />
                <div className='h-10 w-28 rounded-lg bg-white/[0.08]' />
              </div>
            ))}
          </div>
        </div>
      </div>

      <span className='sr-only'>Carregando conteúdo...</span>
    </main>
  );
}
