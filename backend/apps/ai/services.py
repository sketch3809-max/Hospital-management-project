import logging
from django.conf import settings

logger = logging.getLogger(__name__)

SYSTEM_PROMPT = (
    "You are a compassionate and cautious medical triage assistant embedded in a modern hospital "
    "management system. Given a patient's described symptoms, provide a structured, helpful response:\n"
    "1. **Summary & Possible Causes**: Mention general potential causes (clarify this is an informational assessment, not a definitive diagnosis).\n"
    "2. **Recommended Department**: Suggest the most appropriate medical specialist or department (e.g., General Medicine, Cardiology, Neurology, Orthopedics, Pediatrics, ENT, Dermatology, Gastroenterology, Emergency).\n"
    "3. **Self-Care & Home Guidance**: Practical, safe comfort measures.\n"
    "4. **Urgency & When to Seek Care**: Clearly specify red-flag symptoms requiring emergency or immediate doctor consultation.\n"
    "5. **Disclaimer**: End with a reminder to consult a licensed medical professional."
)

GROQ_MODELS = [
    "openai/gpt-oss-20b",
    "openai/gpt-oss-120b",
    "qwen/qwen3.8-27b",
    "qwen/qwen3.6-27b",
    "groq/compound-mini",
    "llama-3.3-70b-versatile",
]


def get_ai_symptom_response(symptoms_text: str) -> str:
    """
    Analyzes patient symptoms via configured AI provider (Groq or OpenAI).
    Falls back gracefully to intelligent rule-based triage if API call fails.
    """
    if not symptoms_text or not symptoms_text.strip():
        return "Please describe your symptoms in detail so our AI Assistant can provide relevant guidance."

    provider = getattr(settings, 'AI_PROVIDER', 'groq').lower()

    if provider == 'groq':
        try:
            return _call_groq(symptoms_text.strip())
        except Exception as e:
            logger.warning(f"Groq API call failed: {e}. Using clinical triage fallback.")
            return _clinical_rule_based_fallback(symptoms_text)

    elif provider == 'openai':
        try:
            return _call_openai(symptoms_text.strip())
        except Exception as e:
            logger.warning(f"OpenAI API call failed: {e}. Using clinical triage fallback.")
            return _clinical_rule_based_fallback(symptoms_text)

    else:
        return _clinical_rule_based_fallback(symptoms_text)


def _call_groq(symptoms_text: str) -> str:
    api_key = getattr(settings, 'GROQ_API_KEY', '').strip()
    if not api_key:
        raise ValueError("GROQ_API_KEY is not configured.")

    from groq import Groq
    client = Groq(api_key=api_key)

    last_error = None
    for model_name in GROQ_MODELS:
        try:
            completion = client.chat.completions.create(
                model=model_name,
                messages=[
                    {"role": "system", "content": SYSTEM_PROMPT},
                    {"role": "user", "content": f"Patient reports the following symptoms: {symptoms_text}"},
                ],
                temperature=0.4,
                max_tokens=650,
            )
            content = completion.choices[0].message.content
            if content and content.strip():
                return content.strip()
        except Exception as err:
            last_error = err
            continue

    if last_error:
        raise last_error
    raise RuntimeError("No Groq models could be reached.")


def _call_openai(symptoms_text: str) -> str:
    api_key = getattr(settings, 'OPENAI_API_KEY', '').strip()
    if not api_key:
        raise ValueError("OPENAI_API_KEY is not configured.")

    from openai import OpenAI
    client = OpenAI(api_key=api_key)
    completion = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": f"Patient reports the following symptoms: {symptoms_text}"},
        ],
        temperature=0.4,
        max_tokens=650,
    )
    return completion.choices[0].message.content.strip()


def _clinical_rule_based_fallback(symptoms_text: str) -> str:
    """
    Intelligent offline clinical triage rule engine.
    """
    text = symptoms_text.lower()

    dept = "General Medicine"
    causes = "common viral illness, stress, physical strain, or localized irritation"
    urgency = "Standard Consultation within 24-48 hours if symptoms persist"

    if any(k in text for k in ["chest pain", "heart", "shortness of breath", "palpitation", "left arm pain"]):
        dept = "Cardiology / Emergency Care"
        causes = "cardiovascular strain, angina, respiratory distress, or severe acid reflux"
        urgency = "🔴 High Urgency: Seek immediate emergency medical attention if accompanied by dizziness, sweating, or crushing pressure."
    elif any(k in text for k in ["headache", "migraine", "dizziness", "numbness", "seizure", "vision"]):
        dept = "Neurology"
        causes = "migraine, tension headache, sinus congestion, or neurological strain"
        urgency = "Moderate Urgency: Consult a specialist promptly if pain is sudden and severe ('thunderclap') or accompanied by speech/vision changes."
    elif any(k in text for k in ["joint", "knee", "bone", "back pain", "fracture", "muscle", "sprain"]):
        dept = "Orthopedics"
        causes = "musculoskeletal strain, ligament sprain, arthritis, or lumbar stress"
        urgency = "Standard Consultation: Rest and ice affected area; see an Orthopedic specialist if swelling or inability to bear weight occurs."
    elif any(k in text for k in ["stomach", "vomit", "diarrhea", "acid", "nausea", "abdomen", "constipation"]):
        dept = "Gastroenterology"
        causes = "gastroenteritis, acid peptic disorder, dietary intolerance, or food poisoning"
        urgency = "Moderate Urgency: Stay well-hydrated with oral rehydration solutions. Seek prompt care if severe pain, blood, or persistent vomiting occurs."
    elif any(k in text for k in ["cough", "fever", "cold", "sore throat", "flu", "sinus", "runny nose"]):
        dept = "General Medicine / Pulmonology"
        causes = "upper respiratory viral infection, seasonal flu, allergic rhinitis, or bronchitis"
        urgency = "Standard Consultation: Maintain hydration, rest, and steam inhalation. Seek doctor evaluation if fever exceeds 102°F or lasts > 3 days."
    elif any(k in text for k in ["rash", "itch", "skin", "allergy", "hives", "acne"]):
        dept = "Dermatology"
        causes = "contact dermatitis, allergic reaction, eczema, or fungal/bacterial skin irritation"
        urgency = "Standard Consultation: Avoid scratching or harsh soaps. Seek immediate care if swelling affects lips, face, or airway."

    return (
        f"### 📋 AI Symptom Assessment\n\n"
        f"**Possible Causes:**\n"
        f"Based on your symptoms, possible considerations include {causes}.\n\n"
        f"**Recommended Department:**\n"
        f"🏥 **{dept}**\n\n"
        f"**Self-Care & Comfort Advice:**\n"
        f"• Ensure adequate rest and plenty of fluids (water, warm soups, herbal tea).\n"
        f"• Avoid strenuous physical activities until evaluated.\n"
        f"• Monitor your temperature and symptoms closely.\n\n"
        f"**Urgency & Next Steps:**\n"
        f"{urgency}\n\n"
        f"---\n"
        f"*⚠️ Disclaimer: This AI assessment is for informational and triage guidance only. It is not a formal medical diagnosis. Please schedule an appointment or visit the nearest clinic for clinical evaluation.*"
    )

