import React from 'react';

function Dialog({
  show = false,
  title = 'Dialog',
  children,
  onClose,
  size = 'md'
}) {
  if (!show) {
    return null;
  }

  return (
    <div
      className="modal show d-block"
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
    >
      <div className={`modal-dialog modal-${size}`}>
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>

            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="Close"
            ></button>
          </div>

          <div className="modal-body">
            {children}
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Close
            </button>
          </div>

        </div>
      </div>

      <div className="modal-backdrop show"></div>
    </div>
  );
}

export default Dialog;
