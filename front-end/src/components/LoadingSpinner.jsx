import "../styles/loading.css";

export default function LoadingSpinner({ message = "Loading..." }) {
  return (
    <div className="loading-overlay">
      <div className="loading-spinner"></div>
      <p className="loading-message">{message}</p>
    </div>
  );
}
