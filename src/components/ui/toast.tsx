'use client';

import { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

type ToastKind = 'success' | 'error' | 'info';
interface Toast { id: number; message: string; kind: ToastKind }

const ToastContext = createContext<{ notify: (message: string, kind?: ToastKind) => void } | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const notify = useCallback((message: string, kind: ToastKind = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((current) => [...current, { id, message, kind }]);
    setTimeout(() => setToasts((current) => current.filter((t) => t.id !== id)), 6000);
  }, []);

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex w-[min(92vw,24rem)] flex-col gap-2" role="status" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className="surface-card flex items-start gap-3 p-3.5 text-sm animate-fade-in">
            {toast.kind === 'success' ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--positive)]" /> : <AlertCircle className={`mt-0.5 h-5 w-5 shrink-0 ${toast.kind === 'error' ? 'text-[var(--negative)]' : 'text-[var(--accent)]'}`} />}
            <span className="flex-1">{toast.message}</span>
            <button type="button" onClick={() => setToasts((c) => c.filter((t) => t.id !== toast.id))} aria-label="Fermer la notification" className="rounded p-0.5 hover:bg-[var(--surface-muted)]">
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast doit être utilisé dans ToastProvider');
  return context;
}
