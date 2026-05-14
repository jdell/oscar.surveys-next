import type { LanguageCode } from "./types";

export const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
];

type Dict = Record<string, string>;

const en: Dict = {
  loading: "Loading…",
  surveyNotFound: "Survey not found",
  surveyNotFoundBody:
    "The survey link is invalid or the survey is no longer available.",
  alreadyCompleted: "Survey already completed",
  alreadyCompletedBody:
    "You have already submitted a response to this survey. Thank you!",
  failedToLoadSurvey: "We couldn't load this survey. Please try again later.",
  submissionFailed:
    "We couldn't submit your response. Please check your connection and try again.",
  thankYou: "Thank you!",
  responseSubmitted: "Your response has been submitted successfully.",
  closeTab: "You can safely close this tab.",
  typeYourAnswerHere: "Type your answer here…",
  pickOne: "Pick one",
  pickOneOrMore: "Pick one or more",
  optional: "Optional",
  question: "Question",
  of: "of",
  previous: "Previous",
  next: "Next",
  submit: "Submit",
  submitting: "Submitting…",
  resumePrompt: "We restored your progress on this device.",
  startOver: "Start over",
  enterLink: "Enter your survey link",
  landingBody:
    "Please use the survey link that was shared with you to begin. Survey links look like /s/your-token.",
  language: "Language",
};

const es: Dict = {
  loading: "Cargando…",
  surveyNotFound: "Encuesta no encontrada",
  surveyNotFoundBody:
    "El enlace de la encuesta no es válido o la encuesta ya no está disponible.",
  alreadyCompleted: "Encuesta ya completada",
  alreadyCompletedBody: "Ya envió una respuesta a esta encuesta. ¡Gracias!",
  failedToLoadSurvey:
    "No pudimos cargar esta encuesta. Inténtelo de nuevo más tarde.",
  submissionFailed:
    "No pudimos enviar su respuesta. Compruebe su conexión e inténtelo de nuevo.",
  thankYou: "¡Gracias!",
  responseSubmitted: "Su respuesta se ha enviado correctamente.",
  closeTab: "Puede cerrar esta pestaña.",
  typeYourAnswerHere: "Escriba su respuesta aquí…",
  pickOne: "Elija una",
  pickOneOrMore: "Elija una o más",
  optional: "Opcional",
  question: "Pregunta",
  of: "de",
  previous: "Anterior",
  next: "Siguiente",
  submit: "Enviar",
  submitting: "Enviando…",
  resumePrompt: "Restauramos su progreso en este dispositivo.",
  startOver: "Empezar de nuevo",
  enterLink: "Ingrese su enlace de encuesta",
  landingBody:
    "Use el enlace de encuesta que se le compartió para comenzar. Los enlaces se ven como /s/su-token.",
  language: "Idioma",
};

const TRANSLATIONS: Record<LanguageCode, Dict> = { en, es };

export function t(lang: LanguageCode, key: keyof typeof en): string {
  return TRANSLATIONS[lang]?.[key] ?? en[key] ?? key;
}

export function normalizeLanguage(input?: string | null): LanguageCode {
  if (!input) return "en";
  const lc = input.toLowerCase();
  if (lc.startsWith("es")) return "es";
  return "en";
}
