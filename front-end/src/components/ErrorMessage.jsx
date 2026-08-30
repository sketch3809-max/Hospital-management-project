import "../styles/messages.css";

export default function ErrorMessage({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="error-message" role="alert">
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          className="msg-close-btn"
          onClick={onClose}
          aria-label="Dismiss error"
        >
          ×
        </button>
      )}
    </div>
  );
}
