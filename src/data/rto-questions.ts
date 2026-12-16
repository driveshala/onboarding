export type RtoSignKind =
  | 'stop'
  | 'no_entry'
  | 'one_way'
  | 'pedestrian_crossing'
  | 'school_ahead'
  | 'no_overtaking'
  | 'compulsory_left';

export interface RtoQuestion {
  id: number;
  category: 'Traffic Signs' | 'Right of Way' | 'Motor Vehicles Act' | 'Safe Driving';
  sign?: RtoSignKind;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const RTO_QUESTIONS: RtoQuestion[] = [
  {
    id: 1,
    category: 'Traffic Signs',
    sign: 'stop',
    question: 'What does an octagonal red road sign indicate?',
    options: [
      'Slow down and proceed carefully',
      'Mandatory complete stop before the stop line',
      'Stop only if another vehicle is approaching',
      'No stopping or parking allowed',
    ],
    correctIndex: 1,
    explanation: 'An octagonal red STOP sign is a mandatory sign requiring drivers to come to a complete halt behind the stop line.',
  },
  {
    id: 2,
    category: 'Traffic Signs',
    sign: 'no_entry',
    question: 'What does a red circular sign with a horizontal white bar in the center indicate?',
    options: [
      'One-way ahead',
      'Road closed for heavy vehicles only',
      'No Entry for all vehicles',
      'Speed limit zone ends',
    ],
    correctIndex: 2,
    explanation: 'A red circle crossed by a solid white horizontal bar stands for No Entry — no vehicles may enter past the sign.',
  },
  {
    id: 3,
    category: 'Traffic Signs',
    sign: 'school_ahead',
    question: 'You see a red triangular warning sign showing children walking. What must you do?',
    options: [
      'Honk continuously to warn students',
      'Reduce speed and proceed with heightened caution',
      'Overtake slower vehicles before the gate',
      'Maintain regular highway speed if gate is closed',
    ],
    correctIndex: 1,
    explanation: 'Triangular signs are cautionary warnings. School Zone signs mean you should slow down and stay alert for pedestrians crossing.',
  },
  {
    id: 4,
    category: 'Right of Way',
    question: 'On a steep narrow hill road where passing is impossible, who has the right of way?',
    options: [
      'Vehicle going downhill',
      'Vehicle travelling uphill',
      'Heavier commercial vehicle',
      'Whichever vehicle honks first',
    ],
    correctIndex: 1,
    explanation: 'A vehicle ascending a steep gradient has the right of way because restarting on an incline is more difficult.',
  },
  {
    id: 5,
    category: 'Motor Vehicles Act',
    question: 'Under Section 185 of the Motor Vehicles Act, what is the legal maximum Blood Alcohol Concentration (BAC) limit for driving in India?',
    options: [
      '50 mg per 100 ml of blood',
      '30 mg per 100 ml of blood',
      '80 mg per 100 ml of blood',
      '20 mg per 100 ml of blood',
    ],
    correctIndex: 1,
    explanation: 'Driving with alcohol exceeding 30 mg per 100 ml of blood is a punishable offence under Section 185.',
  },
  {
    id: 6,
    category: 'Safe Driving',
    question: 'When an ambulance or fire brigade approaches with its siren and beacon active, what should a driver do?',
    options: [
      'Accelerate ahead of the ambulance',
      'Pull to the extreme left side of the road and give free passage',
      'Stop immediately in the middle of your lane',
      'Flash hazard lights and keep speed constant',
    ],
    correctIndex: 1,
    explanation: 'Law mandates moving smoothly to the left side of the carriageway to give unobstructed priority to emergency vehicles.',
  },
  {
    id: 7,
    category: 'Traffic Signs',
    sign: 'no_overtaking',
    question: 'What does a red circular sign showing two cars side-by-side with the left one in red indicate?',
    options: [
      'Two-lane expressway ahead',
      'Overtaking prohibited',
      'Parking on the left side permitted',
      'Priority to overtaking vehicles',
    ],
    correctIndex: 1,
    explanation: 'Circular signs with red borders are mandatory regulatory orders; this sign prohibits overtaking other four-wheelers.',
  },
  {
    id: 8,
    category: 'Right of Way',
    question: 'When entering a roundabout (traffic rotary), which traffic gets priority?',
    options: [
      'Vehicles approaching from the left',
      'Traffic already circulating inside the roundabout from your right',
      'Fastest approaching vehicle',
      'Commercial buses only',
    ],
    correctIndex: 1,
    explanation: 'In India (drive on the left), vehicles already inside the roundabout approaching from your right have the right of way.',
  },
  {
    id: 9,
    category: 'Traffic Signs',
    sign: 'pedestrian_crossing',
    question: 'What does a pedestrian figure on a triangular warning board denote?',
    options: [
      'No pedestrians permitted',
      'Pedestrian / zebra crossing ahead — slow down and yield',
      'Footpath construction ahead',
      'Cycle track starts',
    ],
    correctIndex: 1,
    explanation: 'Warning drivers ahead of an uncontrolled zebra crossing to slow down and give way to pedestrians.',
  },
  {
    id: 10,
    category: 'Motor Vehicles Act',
    question: 'How long is a freshly issued Learner’s Licence (LL) valid in India?',
    options: [
      '3 months from the date of issue',
      '6 months from the date of issue',
      '1 year from the date of issue',
      '30 days from the date of issue',
    ],
    correctIndex: 1,
    explanation: 'A Learner’s Licence is valid for 6 months. You can apply for a permanent Driving Licence test after holding it for at least 30 days.',
  },
  {
    id: 11,
    category: 'Safe Driving',
    question: 'How must a Learner Licence holder identify their vehicle on public roads?',
    options: [
      'No marking needed if an instructor sits beside you',
      'Display a red letter "L" on a white background at the front and rear',
      'Keep hazard lights switched on continuously',
      'Use a yellow sticker only on the rear windshield',
    ],
    correctIndex: 1,
    explanation: 'Central Motor Vehicle Rules require clearly visible red "L" plates on white backgrounds at both front and rear while supervised driving.',
  },
  {
    id: 12,
    category: 'Traffic Signs',
    sign: 'compulsory_left',
    question: 'What does a blue circular sign with a white left-turning arrow mean?',
    options: [
      'Optional left bypass',
      'Compulsory turn left only',
      'Left lane closed',
      'Overtake only from left',
    ],
    correctIndex: 1,
    explanation: 'Blue circles indicate positive mandatory instructions — you must turn left ahead.',
  },
  {
    id: 13,
    category: 'Motor Vehicles Act',
    question: 'Which document combination is mandatory to carry (physically or in DigiLocker/mParivahan) while driving?',
    options: [
      'Only Aadhaar Card',
      'Valid Driving Licence, RC, valid Insurance, and PUC Certificate',
      'Invoice of vehicle purchase only',
      'Insurance and Aadhaar Card',
    ],
    correctIndex: 1,
    explanation: 'Drivers must carry DL, Registration Certificate (RC), active third-party/comprehensive Insurance, and valid Pollution Under Control (PUC) certificate.',
  },
  {
    id: 14,
    category: 'Safe Driving',
    question: 'You are driving behind a large truck during monsoon rain. What is the safest following rule?',
    options: [
      'Drive close in its dry tyre tracks to save fuel',
      'Increase following distance (3–4 seconds rule) for wet braking margin',
      'Use high beams continuously',
      'Switch off headlights to reduce glare',
    ],
    correctIndex: 1,
    explanation: 'Wet roads significantly increase stopping distance; keeping a 3–4 second gap protects against hydroplaning and sudden braking.',
  },
  {
    id: 15,
    category: 'Right of Way',
    question: 'What does a continuous solid white or yellow centre line on a two-lane road signify?',
    options: [
      'Parking permitted on both shoulders',
      'Do not cross the line to overtake unless turning off the road',
      'High-speed overtaking zone',
      'Pedestrian lane divider only',
    ],
    correctIndex: 1,
    explanation: 'A solid continuous longitudinal line prohibits crossing into the oncoming lane for overtaking.',
  },
];
