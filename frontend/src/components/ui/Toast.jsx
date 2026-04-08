import { useEffect } from 'react';
import { X } from 'lucide-react';
import './Toast.css';
import { useUIStore } from '../../store/uiStore';

export default function Toast() {
  const { toast, hideToast } = useUIStore();

  useEffect(() => {
    if (toast) {
      const t = setTimeout(hideToast, 3500);
      return () => clearTimeout(t);
    }
  }, [toast, hideToast]);

  if (!toast) return null;

  return (
    <div className={`toast toast-${toast.type}`} role="alert" aria-live="polite">
      <p className="toast-msg">{toast.message}</p>
      <button className="toast-close" onClick={hideToast} aria-label="Dismiss notification">
        <X size={14} />
      </button>
    </div>
  );
}
