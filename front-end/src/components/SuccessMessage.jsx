import "../styles/messages.css";

export default function SuccessMessage({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="success-message" role="status">
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          className="msg-close-btn"
          onClick={onClose}
          aria-label="Dismiss message"
        >
          ×
        </button>
      )}
    </div>
  );
}
