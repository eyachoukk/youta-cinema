import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle } from 'lucide-react';

/**
 * Boîte de dialogue de confirmation (utilisée avant une suppression).
 * Fermeture avec Échap, clic sur le fond, ou bouton "Annuler".
 * Rendue dans <body> grâce à un portail pour toujours couvrir tout l'écran.
 */
export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirmer',
  cancelLabel = 'Annuler',
  loading = false,
  onConfirm,
  onCancel,
}) {
  const cancelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    cancelRef.current?.focus(); // le focus va sur l'action la moins destructrice
    const onKey = (event) => {
      if (event.key === 'Escape' && !loading) onCancel();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, loading, onCancel]);

  if (!open) return null;

  return createPortal(
    <div className="dialog-backdrop" onClick={() => !loading && onCancel()}>
      <div
        className="dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        aria-describedby="dialog-message"
        onClick={(event) => event.stopPropagation()}
      >
        <span className="dialog__icon" aria-hidden="true">
          <AlertTriangle size={24} />
        </span>
        <h2 id="dialog-title" className="dialog__title">{title}</h2>
        <p id="dialog-message" className="dialog__message">{message}</p>
        <div className="dialog__actions">
          <button ref={cancelRef} type="button" className="btn btn--ghost" onClick={onCancel} disabled={loading}>
            {cancelLabel}
          </button>
          <button type="button" className="btn btn--danger" onClick={onConfirm} disabled={loading}>
            {loading ? 'Suppression…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
