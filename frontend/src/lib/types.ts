export type RiskLevel = 'Low Risk' | 'Moderate Risk' | 'High Risk' | 'Emergency Warning';
export type UserRole = 'Dog Owner' | 'Veterinary Officer' | 'Admin';
export type DiseaseClass = 'Rabies' | 'Leptospirosis' | 'Ringworm' | 'Scabies' | 'Helminthosis';
export type User = { id: string; fullName: string; email: string; role: UserRole };
export type Dog = {
  id: string; userId: string; name: string; breed: string; sex: string; ageMonths: number; weightKg: number;
  vaccinationStatus: 'Up-to-date' | 'Partial' | 'Not Vaccinated'; dewormingStatus: 'Regular' | 'Irregular' | 'Unknown';
  livingEnvironment: string; lastVetVisit: string; currentRiskStatus: RiskLevel; lastScreeningDate: string;
};
export type ModelInput = {
  Breed: string; Sex: string; Age_Months: number; Weight_kg: number; Vaccination_Status: string; Deworming_Status: string;
  Vomiting: 'Yes' | 'No'; Diarrhea: 'Yes' | 'No'; Bloody_Stool: 'Yes' | 'No'; Eye_Discharge: 'Yes' | 'No'; Weakness: 'Yes' | 'No'; Fever: 'Yes' | 'No'; Skin_Lesions: 'Yes' | 'No'; Hair_Loss: 'Yes' | 'No'; Excessive_Salivation: 'Yes' | 'No';
  Aggression_Level: 'Low' | 'Moderate' | 'High'; Mucous_Membrane_State: string; Physical_Condition: string; General_Appearance: string;
  Body_Temperature_C: number; Heart_Rate_bpm: number; Respiratory_Rate_bpm: number; Parasite_Presence: 'Yes' | 'No'; Tick_Infestation: 'Yes' | 'No'; Flea_Infestation: 'Yes' | 'No'; Cardio_Respiratory_Index: number;
};
export type HumanExposure = { biteOrScratch: boolean; salivaContact: boolean; closeContact: boolean; vulnerablePeople: boolean; unsafeWasteHandling: boolean };
export type PredictionResult = { predictedDisease: DiseaseClass; confidence: number; probabilityRanking: { label: DiseaseClass; probability: number }[]; riskLevel: RiskLevel; humanExposureRisk: RiskLevel; recommendation: string; explanation: string; mode: 'Backend ML Model' | 'Backend fallback engine' | 'Frontend Demo Engine' };
export type Screening = { id: string; userId: string; dogId: string; dogName: string; date: string; modelInput: ModelInput; humanExposure: HumanExposure; observation: string; result: PredictionResult; status: 'Pending Review' | 'Reviewed' | 'Closed' };
export type Reminder = { id: string; userId: string; dogId: string; dogName: string; title: string; frequency: string; nextDate: string };
export type Disease = { name: DiseaseClass; type: string; transmission: string; commonSigns: string[]; prevention: string[]; action: string };
