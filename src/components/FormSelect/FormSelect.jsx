import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

const FormSelect = ({
  label,
  name,
  value,
  onChange,
  onBlur,
  options = [],
  error,
  success,
  helper,
  required = false,
  disabled = false,
  placeholder = 'Select an option',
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
      
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        required={required}
        className={`form-input ${error ? 'error' : ''} ${success ? 'success' : ''} ${className}`}
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option, index) => (
          <option key={index} value={option.value || option}>
            {option.label || option}
          </option>
        ))}
      </select>
      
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

export default FormSelect;
