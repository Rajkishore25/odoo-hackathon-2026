<<<<<<< HEAD
import './Textarea.css';

export default function Textarea({
  label,
  placeholder,
  value,
  onChange,
  rows = 4,
  error,
  required = false,
  disabled = false,
  className = ''
}) {
  return (
    <div className={`textarea-wrapper ${className}`}>
      {label && (
        <label className="textarea-label">
          {label}
          {required && <span className="textarea-required">*</span>}
        </label>
      )}
      <textarea
        className={`textarea ${error ? 'textarea-error' : ''}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows}
        disabled={disabled}
        required={required}
      />
      {error && <span className="textarea-error-text">{error}</span>}
    </div>
  );
}
=======
import './Textarea.css';

export default function Textarea({
  label,
  placeholder,
  value,
  onChange,
  rows = 4,
  error,
  required = false,
  disabled = false,
  className = ''
}) {
  return (
    <div className={`textarea-wrapper ${className}`}>
      {label && (
        <label className="textarea-label">
          {label}
          {required && <span className="textarea-required">*</span>}
        </label>
      )}
      <textarea
        className={`textarea ${error ? 'textarea-error' : ''}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows}
        disabled={disabled}
        required={required}
      />
      {error && <span className="textarea-error-text">{error}</span>}
    </div>
  );
}
>>>>>>> rk
