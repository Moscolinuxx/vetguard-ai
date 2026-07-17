import type { Disease } from './types';

export const breeds = [
  'Beagle',
  'Bulldog',
  'Doberman',
  'German Shepherd',
  'Golden Retriever',
  'Husky',
  'Labrador Retriever',
  'Mongrel',
  'Pit Bull',
  'Rottweiler'
];

export const diseases: Disease[] = [
  {
    name: 'Rabies',
    type: 'Viral zoonosis',
    transmission: 'Mainly through infected saliva after a bite or scratch.',
    commonSigns: ['behavioural change', 'aggression', 'excessive salivation', 'swallowing difficulty', 'weakness'],
    prevention: ['keep rabies vaccination updated', 'avoid contact with unknown aggressive dogs', 'seek care after bites or scratches'],
    action: 'Treat suspected rabies exposure as urgent. Contact a veterinarian and seek medical advice after bites, scratches, or saliva exposure.'
  },
  {
    name: 'Leptospirosis',
    type: 'Bacterial zoonosis',
    transmission: 'Contact with contaminated urine, wet soil, stagnant water, or rodent-contaminated environments.',
    commonSigns: ['fever', 'vomiting', 'weakness', 'dehydration', 'poor physical condition'],
    prevention: ['avoid stagnant water', 'support vaccination where available', 'clean urine safely', 'control rodents'],
    action: 'Seek veterinary care when fever, vomiting, weakness, or dehydration occur with possible urine or wet-environment exposure.'
  },
  {
    name: 'Ringworm',
    type: 'Fungal skin infection',
    transmission: 'Direct contact with infected skin, hair, bedding, grooming tools, or contaminated household surfaces.',
    commonSigns: ['skin lesions', 'hair loss', 'scaling', 'redness', 'crusting'],
    prevention: ['wash hands after handling affected dogs', 'clean bedding and grooming materials', 'limit contact with infected skin'],
    action: 'A veterinarian should confirm the condition because ringworm may resemble other skin diseases.'
  },
  {
    name: 'Scabies',
    type: 'Parasitic mite infestation',
    transmission: 'Close contact with affected dogs or contaminated bedding and materials.',
    commonSigns: ['intense itching', 'hair loss', 'red skin', 'crusting', 'skin thickening'],
    prevention: ['treat affected dogs promptly', 'clean bedding and equipment', 'manage contact animals'],
    action: 'Veterinary treatment and environmental cleaning are needed because scabies spreads easily among dogs.'
  },
  {
    name: 'Helminthosis',
    type: 'Parasitic worm infection',
    transmission: 'Exposure to contaminated faeces, soil, food, water, fleas, or infected intermediate hosts.',
    commonSigns: ['diarrhoea', 'vomiting', 'bloody stool', 'weakness', 'poor body condition', 'parasite presence'],
    prevention: ['regular deworming', 'safe disposal of faeces', 'flea control', 'hand hygiene after waste handling'],
    action: 'Deworming and parasite control should be handled by a veterinarian using appropriate medicine.'
  }
];

export const disclaimer = 'VetGuard AI provides preliminary machine-learning screening only. It is not a veterinary diagnosis, treatment instruction, or laboratory confirmation. Consult a qualified veterinarian, especially where signs are severe or human exposure has occurred.';

export const projectSummary = {
  title: 'Design and Implementation of a Machine Learning-Based System for Detecting Zoonotic Diseases in Dogs',
  diseaseClasses: ['Rabies', 'Leptospirosis', 'Ringworm', 'Scabies', 'Helminthosis'],
  dataset: '10,000 simulated dog-health records, 32 variables, five balanced disease classes',
  modelName: 'Tuned Logistic Regression',
  accuracy: 0.568,
  macroPrecision: 0.571,
  macroRecall: 0.568,
  macroF1: 0.561,
  systemFlow: ['User input', 'Input validation', 'Preprocessing', 'Model prediction', 'Disease result', 'Veterinary recommendation']
};
