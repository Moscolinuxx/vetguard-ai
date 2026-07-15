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

export const mockScreenings: Screening[] = [];

export const generalSymptomQuestions = [
  'Is the dog unusually weak, tired, or not eating well?',
  'Is there vomiting, diarrhea, or visible worms?',
  'Is there coughing, sneezing, or unusual discharge?',
  'Does the dog have fever or high temperature?',
  'Is the dog scratching a lot or showing skin patches, wounds, rashes, or hair loss?',
  'Are there ticks, fleas, worms, or visible parasites?',
  'Has the dog been exposed to other sick animals?',
  'Has the dog lost weight recently?'
];

export const warningQuestions = [
  'Has the dog bitten or scratched anyone recently?',
  'Is the dog showing unusual aggression, drooling, or strange behavior?',
  'Is the dog unable to walk properly or having seizures?',
  'Is the dog breathing with difficulty?',
  'Is there blood in stool, vomit, or wound discharge?'
];

export const exposureQuestions = [
  'Has dog saliva touched a wound, broken skin, face, or mouth?',
  'Are there children, elderly people, pregnant women, or immune-weakened people in the household?',
  'Has anyone developed fever, skin irritation, diarrhea, vomiting, or wound infection after contact with the dog?',
  'Does the dog sleep on the same bed with people?',
  'Is dog waste cleaned safely and regularly?',
  'Is the dog’s rabies vaccination missing, overdue, or unknown?'
];
