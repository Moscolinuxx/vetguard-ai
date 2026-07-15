export type RiskLevel = 'Low Risk' | 'Moderate Risk' | 'High Risk' | 'Emergency Warning';

export type UserRole = 'Dog Owner' | 'Veterinary Officer' | 'Admin';

export type User = {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
};

export type Dog = {
  id: string;
  userId: string;
  name: string;
  breed: string;
  age: string;
  sex: string;
  weight: string;
  vaccinationStatus: string;
  rabiesVaccinationStatus: string;
  dewormingStatus: string;
  tickFleaPreventionStatus: string;
  lastVetVisit: string;
  livingEnvironment: string;
  contactWithOtherAnimals: string;
  existingHealthCondition: string;
  currentRiskStatus: RiskLevel;
  lastScreeningDate: string;
};

export type SymptomAnswer = {
  question: string;
  answer: 'Yes' | 'No' | 'Not Sure';
  severity?: 'Mild' | 'Moderate' | 'Severe';
  duration?: 'Today' | '2-3 days' | '1 week' | 'More than 1 week';
};

export type ExposureAnswer = {
  question: string;
  answer: 'Yes' | 'No' | 'Not Sure';
};

export type PredictionResult = {
  riskScore: number;
  riskLevel: RiskLevel;
  humanExposureRisk: RiskLevel;
  confidence: number;
  possibleDiseaseCategory: string;
  keySymptoms: string[];
  recommendation: string;
  explanation: string;
};

export type Screening = {
  id: string;
  dogId: string;
  dogName: string;
  date: string;
  symptoms: SymptomAnswer[];
  exposure: ExposureAnswer[];
  observation: string;
  result: PredictionResult;
  status: 'Pending' | 'Reviewed' | 'Referred' | 'Closed';
};

export type Disease = {
  name: string;
  type: string;
  spreadsToHumans: string;
  dogSigns: string[];
  humanRisk: string;
  prevention: string[];
  whenToVisitVet: string;
};
