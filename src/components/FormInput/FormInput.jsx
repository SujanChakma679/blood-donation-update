import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

const FormInput = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  success,
  helper,
  required = false,
  disabled = false,
  placeholder,
  className = '',
  ...props
}) => {
  return (
    <div className="form-group">
      {label && (
        <label htmlFor={name} className="form-label">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        placeholder={placeholder}
        required={required}
        className={`form-input ${error ? 'error' : ''} ${success ? 'success' : ''} ${className}`}
        {...props}
      />
      
      {error && (
        <div className="form-error">
          <AlertCircle size={14} />
          <span>{error}</span>
        </div>
      )}
      
      {success && !error && (
        <div className="form-success">
          <CheckCircle2 size={14} />
          <span>{success}</span>
        </div>
      )}
      
      {helper && !error && !success && (
        <div className="form-helper">{helper}</div>
      )}
    </div>
  );
};

export default FormInput;
