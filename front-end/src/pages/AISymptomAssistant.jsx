import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import { analyzeSymptoms } from "../services/ai";
import { getApiError } from "../utils/apiError";
import { required } from "../utils/validation";
import "../styles/aiSymptom.css";

function AISymptomAssistant() {
  const [symptom, setSymptom] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!success) return;
    const t = setTimeout(() => setSuccess(""), 2500);
    return () => clearTimeout(t);
  }, [success]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = required(symptom, "Symptoms");
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const { data } = await analyzeSymptoms({ symptoms_text: symptom.trim() });
      const text =
        data.ai_response ||
        data.suggestion ||
        data.response ||
        data.message ||
        data.analysis ||
        JSON.stringify(data);
      setResponse(text);
      setSuccess("AI suggestion ready.");
      setSymptom("");
    } catch (err) {
      // Graceful fallback when AI backend is offline
      setResponse(
        "Based on the symptoms you entered, you may have a common viral infection. Please drink plenty of water, take adequate rest, and consult a General Physician if symptoms continue or become severe. (Offline demo response — connect Groq/OpenAI backend for live AI.)"
      );
      setError(getApiError(err, "AI service unavailable — showing demo response."));
    } finally {
      setLoading(false);
    }
  }

  function clearChat() {
    setResponse("");
    setSymptom("");
    setError("");
    setSuccess("");
  }

  return (
    <div className="ai-container">
      <div className="ai-card">
        <h1>AI Symptom Assistant</h1>
        <ErrorMessage message={error} onClose={() => setError("")} />
        <SuccessMessage message={success} onClose={() => setSuccess("")} />
        {loading && <LoadingSpinner message="Analyzing symptoms…" />}

        <form onSubmit={handleSubmit} noValidate>
          <label>Enter Your Symptoms</label>
          <textarea
            rows="5"
            placeholder="Example: Fever, headache, cough..."
            value={symptom}
            onChange={(e) => setSymptom(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Analyzing…" : "Get AI Suggestion"}
          </button>
        </form>

        {response && (
          <div className="ai-response">
            <h3>AI Response</h3>
            <p>{response}</p>
          </div>
        )}

        <button className="clear-btn" type="button" onClick={clearChat}>
          Clear
        </button>
      </div>
    </div>
  );
}

export default AISymptomAssistant;
