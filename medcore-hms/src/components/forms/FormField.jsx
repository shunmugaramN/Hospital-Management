import React from 'react';

/**
 * FormField — unified labeled field (input | select | textarea).
 *
 * Props:
 *  name       {string}   field key
 *  label      {string}
 *  value      {string}
 *  onChange   {Function} (name, value) => void
 *  error      {string}   validation message
 *  type       {string}   'text' | 'email' | 'password' | 'number' | 'date' |
 *                        'datetime-local' | 'select' | 'textarea'
 *  options    {Array}    [{value, label}] for select
 *  required   {boolean}
 *  placeholder {string}
 *  rows       {number}   textarea rows
 *  readOnly   {boolean}
 *  full       {boolean}  grid-column: 1 / -1
 */
export default function FormField({
  name, label, value = '', onChange, error,
  type = 'text', options = [], required = false,
  placeholder, rows = 3, readOnly = false, full = false,
}) {
  const handleChange = (e) => onChange(name, e.target.value);
  const cls = `form-control${error ? ' error' : ''}`;

  return (
    <div className={`form-group${full ? ' full' : ''}`}>
      <label htmlFor={name}>
        {label}
        {required && <span className="required"> *</span>}
      </label>

      {type === 'select' ? (
        <select id={name} className={cls} value={value} onChange={handleChange} disabled={readOnly}>
          <option value="">— Select {label} —</option>
          {options.map((opt) => {
            const v = opt.value ?? opt;
            const l = opt.label ?? opt;
            return <option key={v} value={v}>{l}</option>;
          })}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          id={name} className={cls} value={value} onChange={handleChange}
          placeholder={placeholder ?? label} rows={rows} readOnly={readOnly}
        />
      ) : (
        <input
          id={name} type={type} className={cls} value={value} onChange={handleChange}
          placeholder={placeholder ?? label} readOnly={readOnly}
        />
      )}

      {error && <span className="error-msg">⚠ {error}</span>}
    </div>
  );
}
