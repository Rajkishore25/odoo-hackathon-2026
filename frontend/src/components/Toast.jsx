import { AlertTriangle, CheckCircle2, X } from 'lucide-react';
import './Toast.css';

const ICONS = {
  error: AlertTriangle,
  success: CheckCircle2,
};

export default function Toast({ message, variant = 'error', onClose }) {
  if (!message) return null;

  const Icon = ICONS[variant] || AlertTriangle;

  return (
    <div className={`toast toast-${variant}`}>
      <Icon size={18} className="toast-icon" />
      <span className="toast-message">{message}</span>
      <button className="toast-close" onClick={onClose} aria-label="Dismiss">
        <X size={16} />
      </button>
    </div>
  );
}