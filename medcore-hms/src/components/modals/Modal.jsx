import React, { useEffect } from 'react';
import '../../styles/modals.css';

/**
 * Modal — base overlay shell.
 *
 * Props:
 *  title     {string}
 *  onClose   {Function}
 *  size      {'sm'|'md'|'lg'}
 *  children  {ReactNode}
 *  footer    {ReactNode}   buttons row
 */
export default function Modal({ title, onClose, size = 'md', children, footer }) {
  // Close on ESC key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const sizeClass = size === 'sm' ? 'modal-sm' : size === 'lg' ? 'modal-lg' : '';

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className={`modal ${sizeClass}`}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title">{title}</div>
          <button className="close-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>

        {/* Body */}
        <div className="modal-body">{children}</div>

        {/* Footer (optional) */}
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}
