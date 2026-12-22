import React from 'react';

function Button({
  children,
  type = 'button',
  variant = 'success',
  onClick,
  disabled = false,
  className = ''
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
