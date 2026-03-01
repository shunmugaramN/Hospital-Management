import React, { useState } from 'react';
import Modal from './Modal';

/**
 * FormModal — wraps a form component inside a modal with Save/Cancel footer.
 *
 * Props:
 *  title       {string}
 *  size        {'sm'|'md'|'lg'}
 *  FormComponent {React.Component}
 *  formProps   {object}   passed through to FormComponent
 *  onSave      {Function} called with validated form data
 *  onClose     {Function}
 *  saveLabel   {string}
 */
export default function FormModal({
  title,
  size = 'lg',
  FormComponent,
  formProps = {},
  onSave,
  onClose,
}) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data) => {
    setLoading(true);
    try {
      await onSave(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title={title}
      onClose={onClose}
      size={size}
      footer={
        <button className="btn btn-outline" onClick={onClose}>
          Cancel
        </button>
      }
    >
      <FormComponent {...formProps} onSubmit={handleSubmit} loading={loading} />
    </Modal>
  );
}
