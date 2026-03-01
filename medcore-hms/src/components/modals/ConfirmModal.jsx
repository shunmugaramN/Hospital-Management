import React, { useState } from 'react';
import Modal from './Modal';

/**
 * ConfirmModal — generic yes/no confirmation dialog.
 *
 * Props:
 *  icon      {string}   emoji (default 🗑️)
 *  title     {string}
 *  message   {ReactNode}
 *  confirmLabel {string}
 *  confirmClass {string} btn class (default btn-danger)
 *  onConfirm {async Function}
 *  onClose   {Function}
 */
export default function ConfirmModal({
  icon = '🗑️',
  title = 'Are you sure?',
  message,
  confirmLabel = 'Yes, Confirm',
  confirmClass = 'btn-danger',
  onConfirm,
  onClose,
}) {
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    setLoading(true);
    try {
      await onConfirm();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal title="" onClose={onClose} size="sm">
      <div className="confirm-dialog">
        <div className="confirm-icon">{icon}</div>
        <div className="confirm-title">{title}</div>
        <div className="confirm-desc">{message}</div>
        <div className="confirm-actions">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button
            className={`btn ${confirmClass}`}
            onClick={handle}
            disabled={loading}
          >
            {loading ? '⏳ Please wait…' : confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
}
