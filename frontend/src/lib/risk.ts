import { ExposureAnswer, PredictionResult, SymptomAnswer } from './types';

const emergencyTerms = ['bitten', 'aggression', 'drooling', 'unable to walk', 'seizures', 'breathing with difficulty', 'blood'];
const skinTerms = ['scratching', 'skin patches', 'wounds', 'rashes', 'hair loss'];
const gutTerms = ['vomiting', 'diarrhea', 'worms', 'visible parasites', 'lost weight'];
const systemicTerms = ['fever', 'weak', 'tired', 'refusing food'];

export function localPredict(symptoms: SymptomAnswer[], exposure: ExposureAnswer[], observation: string): PredictionResult {
  const yesSymptoms = symptoms.filter((item) => item.answer === 'Yes');
  const yesExposure = exposure.filter((item) => item.answer === 'Yes');
  const text = `${yesSymptoms.map((item) => item.question).join(' ')} ${yesExposure.map((item) => item.question).join(' ')} ${observation}`.toLowerCase();

  let score = 12;
  score += yesSymptoms.length * 5;
  score += yesExposure.length * 4;
  score += symptoms.filter((item) => item.severity === 'Severe').length * 10;
  score += symptoms.filter((item) => item.duration === 'More than 1 week').length * 4;

  if (emergencyTerms.some((term) => text.includes(term))) score += 25;
  if (text.includes('rabies') || text.includes('bite') || text.includes('saliva')) score += 12;
  if (text.includes('not vaccinated') || text.includes('not sure')) score += 8;

  score = Math.max(5, Math.min(98, score));

  const riskLevel = score >= 80 ? 'Emergency Warning' : score >= 60 ? 'High Risk' : score >= 35 ? 'Moderate Risk' : 'Low Risk';
  const humanExposureScore = yesExposure.length * 12 + (text.includes('bite') ? 20 : 0) + (text.includes('saliva') ? 12 : 0);
  const humanExposureRisk = humanExposureScore >= 55 ? 'High Risk' : humanExposureScore >= 25 ? 'Moderate Risk' : 'Low Risk';

  let possibleDiseaseCategory = 'Routine monitoring / low zoonotic risk';
  if (emergencyTerms.some((term) => text.includes(term))) possibleDiseaseCategory = 'Possible severe bite/rabies-related exposure risk';
  else if (skinTerms.some((term) => text.includes(term))) possibleDiseaseCategory = 'Possible skin, fungal, or parasitic condition';
  else if (gutTerms.some((term) => text.includes(term))) possibleDiseaseCategory = 'Possible gastrointestinal or parasitic infection';
  else if (systemicTerms.some((term) => text.includes(term))) possibleDiseaseCategory = 'Possible systemic infectious condition';

  const keySymptoms = yesSymptoms.slice(0, 5).map((item) => item.question.replace(/[?]/g, ''));
  if (keySymptoms.length === 0) keySymptoms.push('No major symptom selected');

  const recommendation =
    riskLevel === 'Emergency Warning'
      ? 'Treat this as urgent. Keep the dog separated safely and contact a qualified veterinarian immediately. If a bite, scratch, or saliva exposure occurred, seek medical advice quickly.'
      : riskLevel === 'High Risk'
        ? 'Schedule veterinary care as soon as possible, reduce close contact, improve hygiene, and monitor humans who had close exposure.'
        : riskLevel === 'Moderate Risk'
          ? 'Monitor symptoms closely, clean the dog’s environment, reduce risky contact, and arrange a veterinary check if signs persist.'
          : 'Continue routine care, vaccination, hygiene, and periodic screening.';

  const explanation =
    'The system combined the dog profile, symptom pattern, duration, severity, and human exposure answers to estimate a preliminary zoonotic risk category. This is not a diagnosis.';

  return {
    riskScore: score,
    riskLevel,
    humanExposureRisk,
    confidence: Math.max(65, Math.min(92, 70 + yesSymptoms.length * 2)),
    possibleDiseaseCategory,
    keySymptoms,
    recommendation,
    explanation
  };
}
