import { Disease, Dog, Screening } from './types';

export const defaultUser = {
  id: 'user-001',
  fullName: 'Dennis Adeoti',
  email: 'dennis@example.com',
  role: 'Dog Owner' as const
};

export const mockDogs: Dog[] = [
  {
    id: 'dog-001',
    userId: 'user-001',
    name: 'Bruno',
    breed: 'German Shepherd',
    age: '3 years',
    sex: 'Male',
    weight: '28 kg',
    vaccinationStatus: 'Up to date',
    rabiesVaccinationStatus: 'Vaccinated',
    dewormingStatus: 'Due soon',
    tickFleaPreventionStatus: 'Active',
    lastVetVisit: '2026-06-14',
    livingEnvironment: 'Mixed',
    contactWithOtherAnimals: 'Sometimes',
    existingHealthCondition: 'None reported',
    currentRiskStatus: 'Low Risk',
    lastScreeningDate: '2026-07-01'
  },
  {
    id: 'dog-002',
    userId: 'user-001',
    name: 'Ruby',
    breed: 'Local breed',
    age: '1 year',
    sex: 'Female',
    weight: '14 kg',
    vaccinationStatus: 'Incomplete',
    rabiesVaccinationStatus: 'Not sure',
    dewormingStatus: 'Overdue',
    tickFleaPreventionStatus: 'Not active',
    lastVetVisit: '2026-03-22',
    livingEnvironment: 'Outdoor',
    contactWithOtherAnimals: 'Frequently',
    existingHealthCondition: 'Skin irritation',
    currentRiskStatus: 'Moderate Risk',
    lastScreeningDate: '2026-06-25'
  }
];

export const diseases: Disease[] = [
  {
    name: 'Rabies',
    type: 'Viral',
    spreadsToHumans: 'Yes, usually through bites or saliva exposure.',
    dogSigns: ['unusual aggression', 'drooling', 'difficulty walking', 'seizures'],
    humanRisk: 'High after bites, scratches, or saliva contact with broken skin.',
    prevention: ['Keep rabies vaccination current', 'Avoid contact with unknown aggressive dogs', 'Seek help after bites'],
    whenToVisitVet: 'Immediately if aggression, bite exposure, paralysis, or excessive drooling is observed.'
  },
  {
    name: 'Leptospirosis',
    type: 'Bacterial',
    spreadsToHumans: 'Yes, through contaminated urine, water, or soil.',
    dogSigns: ['fever', 'vomiting', 'weakness', 'loss of appetite', 'increased thirst'],
    humanRisk: 'Moderate to high where urine or contaminated water is handled unsafely.',
    prevention: ['Vaccination where recommended', 'Avoid stagnant water', 'Clean urine safely'],
    whenToVisitVet: 'When fever, vomiting, weakness, or urine exposure risk is present.'
  },
  {
    name: 'Ringworm',
    type: 'Fungal',
    spreadsToHumans: 'Yes, through skin contact or contaminated bedding.',
    dogSigns: ['hair loss', 'circular skin patches', 'itching', 'scaly skin'],
    humanRisk: 'Higher for children and people with weak immunity.',
    prevention: ['Wash hands after touching pets', 'Clean bedding', 'Limit contact until checked'],
    whenToVisitVet: 'When skin patches, hair loss, or persistent scratching appears.'
  },
  {
    name: 'Hookworm',
    type: 'Parasitic',
    spreadsToHumans: 'Yes, larvae may infect people through contaminated soil.',
    dogSigns: ['diarrhea', 'weight loss', 'weakness', 'worms in stool'],
    humanRisk: 'Higher when dog waste is not removed safely.',
    prevention: ['Routine deworming', 'Safe waste disposal', 'Do not walk barefoot in contaminated areas'],
    whenToVisitVet: 'When diarrhea, weight loss, or worms are observed.'
  },
  {
    name: 'Giardia',
    type: 'Protozoal',
    spreadsToHumans: 'Can spread through contaminated feces and water.',
    dogSigns: ['diarrhea', 'vomiting', 'weight loss', 'dehydration'],
    humanRisk: 'Possible where feces or contaminated water are handled unsafely.',
    prevention: ['Clean waste promptly', 'Provide clean water', 'Wash hands'],
    whenToVisitVet: 'When diarrhea continues or dehydration signs appear.'
  },
  {
    name: 'Salmonella infection',
    type: 'Bacterial',
    spreadsToHumans: 'Yes, through feces, contaminated food, or surfaces.',
    dogSigns: ['diarrhea', 'vomiting', 'fever', 'weakness'],
    humanRisk: 'Higher in children, elderly people, and immune-weakened people.',
    prevention: ['Avoid raw unsafe diets', 'Clean bowls', 'Wash hands after waste handling'],
    whenToVisitVet: 'When diarrhea, fever, or household exposure occurs.'
  },
  {
    name: 'Sarcoptic mange',
    type: 'Parasitic mite',
    spreadsToHumans: 'Can cause temporary skin irritation in humans.',
    dogSigns: ['intense itching', 'hair loss', 'crusty skin', 'red patches'],
    humanRisk: 'Mostly skin irritation after close contact.',
    prevention: ['Treat affected dogs', 'Wash bedding', 'Limit close contact until treatment'],
    whenToVisitVet: 'When intense itching or spreading skin lesions are noticed.'
  },
  {
    name: 'Tick-borne diseases',
    type: 'Vector-borne',
    spreadsToHumans: 'Ticks can transmit pathogens to humans and dogs.',
    dogSigns: ['fever', 'weakness', 'lameness', 'loss of appetite', 'ticks on skin'],
    humanRisk: 'Higher when ticks are present in the home or yard.',
    prevention: ['Tick control', 'Regular body checks', 'Clean pet sleeping areas'],
    whenToVisitVet: 'When ticks and fever, weakness, or lameness occur together.'
  }
];

export const mockScreenings: Screening[] = [
  {
    id: 'scr-001',
    dogId: 'dog-001',
    dogName: 'Bruno',
    date: '2026-07-01',
    symptoms: [],
    exposure: [],
    observation: 'Routine monthly check. No serious concern noticed.',
    result: {
      riskScore: 18,
      riskLevel: 'Low Risk',
      humanExposureRisk: 'Low Risk',
      confidence: 82,
      possibleDiseaseCategory: 'Routine monitoring',
      keySymptoms: ['No serious warning signs'],
      recommendation: 'Continue routine care, hygiene, vaccination, and periodic screening.',
      explanation: 'The submitted information does not show strong zoonotic disease risk indicators.'
    },
    status: 'Closed'
  },
  {
    id: 'scr-002',
    dogId: 'dog-002',
    dogName: 'Ruby',
    date: '2026-06-25',
    symptoms: [],
    exposure: [],
    observation: 'Skin irritation and scratching noticed for several days.',
    result: {
      riskScore: 52,
      riskLevel: 'Moderate Risk',
      humanExposureRisk: 'Moderate Risk',
      confidence: 76,
      possibleDiseaseCategory: 'Possible skin/fungal/parasitic condition',
      keySymptoms: ['scratching', 'skin irritation', 'hair loss risk'],
      recommendation: 'Reduce close contact, clean bedding, and schedule a veterinary check.',
      explanation: 'Skin-related signs may be associated with conditions that can spread through close contact.'
    },
    status: 'Reviewed'
  }
];

export const generalSymptomQuestions = [
  'Is the dog eating normally?',
  'Is the dog drinking normally?',
  'Is the dog unusually weak or tired?',
  'Is the dog restless or behaving strangely?',
  'Does the dog have fever or high temperature?',
  'Is there vomiting?',
  'Is there diarrhea?',
  'Is there coughing or sneezing?',
  'Is there unusual discharge from the eyes, nose, mouth, or wounds?',
  'Is the dog scratching excessively?',
  'Does the dog have skin patches, wounds, rashes, or hair loss?',
  'Are there ticks, fleas, worms, or visible parasites?',
  'Has the dog lost weight recently?',
  'Has the dog been exposed to other sick animals?'
];

export const warningQuestions = [
  'Has the dog bitten anyone recently?',
  'Has the dog scratched anyone recently?',
  'Is the dog showing unusual aggression?',
  'Is the dog drooling excessively?',
  'Is the dog unable to walk properly?',
  'Is the dog having seizures?',
  'Is the dog breathing with difficulty?',
  'Is the dog refusing food and water completely?',
  'Is there blood in stool, vomit, or wound discharge?'
];

export const exposureQuestions = [
  'Has any human been bitten by the dog?',
  'Has any human been scratched by the dog?',
  'Has dog saliva touched a wound or broken skin?',
  'Has the dog licked someone’s face, mouth, or open wound?',
  'Are there children in the household?',
  'Are there elderly people in the household?',
  'Is there anyone with weak immunity in the household?',
  'Has anyone developed fever, skin irritation, diarrhea, vomiting, or wound infection after contact with the dog?',
  'Does the dog sleep on the same bed with people?',
  'Is dog waste cleaned safely and regularly?'
];
