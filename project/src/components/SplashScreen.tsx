import { useEffect, useState } from 'react';

export function SplashScreen() {
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const fade = setTimeout(() => setFading(true), 250);
    const done = setTimeout(() => setGone(true), 600);
    return () => { clearTimeout(fade); clearTimeout(done); };
  }, []);

  if (gone) return null;
  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950 transition-opacity duration-500 ${fading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      aria-hidden="true"
    >
      <img
        src="/splash.jpg"
        alt="الشبح"
        className="absolute inset-0 h-full w-full select-none object-cover"
        draggable={false}
      />
      <div className="absolute bottom-10 left-1/2 h-1 w-40 -translate-x-1/2 overflow-hidden rounded-full bg-white/20">
        <div className="h-full w-full origin-right animate-[splash-progress_0.35s_ease-out_forwards] rounded-full bg-amber-400" />
      </div>
    </div>
  );
}
