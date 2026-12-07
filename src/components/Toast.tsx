import { useEffect, useState } from 'react';

// Pengganti alert() bawaan peramban — alert memblokir seluruh aplikasi dan
// terasa menghakimi untuk aplikasi pendamping ADHD. Toast muncul pelan di
// bawah layar lalu hilang sendiri.
export function showToast(message: string) {
  window.dispatchEvent(new CustomEvent('differently-toast', { detail: message }));
}

export function ToastHost() {
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const handler = (e: Event) => {
      setToast((e as CustomEvent<string>).detail);
      clearTimeout(timer);
      timer = setTimeout(() => setToast(null), 4000);
    };
    window.addEventListener('differently-toast', handler);
    return () => {
      window.removeEventListener('differently-toast', handler);
      clearTimeout(timer);
    };
  }, []);

  if (!toast) return null;

  return (
    <div
      role="status"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[100] max-w-[90vw] px-5 py-3 bg-[#E68A3E] text-white text-sm font-medium rounded-2xl shadow-2xl text-center"
    >
      {toast}
    </div>
  );
}
