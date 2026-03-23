export interface FollowUp {
  id: string;
  date: string;
  type: 'home_visit' | 'phone_call' | 'counseling' | 'legal_aid' | 'medical' | 'shelter';
  notes: string;
  worker: string;
  status: 'completed' | 'scheduled' | 'cancelled';
}

export interface Case {
  id: string;
  caseNumber: string;
  victimName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  district: string;
  incidentType: 'Domestic Violence' | 'Child Abuse' | 'Elder Abuse' | 'Other';
  severity: 'High' | 'Medium' | 'Low';
  status: 'Active' | 'Closed' | 'Pending Review' | 'Under Investigation';
  assignedWorker: string;
  reportDate: string;
  lastFollowUp: string;
  background: string;
  currentSituation: string;
  servicesProvided: string[];
  followUps: FollowUp[];
  emergencyContact?: string;
  safetyConcerns?: string;
}

export const mockCases: Case[] = [
  {
    id: '1',
    caseNumber: 'HK-2026-001',
    victimName: 'Chan Mei Ling',
    age: 34,
    gender: 'Female',
    district: 'Yau Tsim Mong',
    incidentType: 'Domestic Violence',
    severity: 'High',
    status: 'Active',
    assignedWorker: 'Wong Kit Ying',
    reportDate: '2026-02-15',
    lastFollowUp: '2026-03-20',
    background: 'Married with 2 children (ages 6 and 9). Reported ongoing physical and emotional abuse from spouse over 3 years. Previous incidents unreported due to fear.',
    currentSituation: 'Currently staying at emergency shelter with children. Pursuing restraining order. Children receiving counseling services.',
    servicesProvided: ['Emergency Shelter', 'Legal Aid', 'Counseling', 'Financial Assistance'],
    safetyConcerns: 'High risk - perpetrator has made threats. Extra security measures in place.',
    emergencyContact: '9876-5432',
    followUps: [
      {
        id: 'f1',
        date: '2026-03-20',
        type: 'counseling',
        notes: 'Session with victim and children. Making progress in trauma processing. Children showing signs of improvement.',
        worker: 'Wong Kit Ying',
        status: 'completed'
      },
      {
        id: 'f2',
        date: '2026-03-18',
        type: 'legal_aid',
        notes: 'Met with legal aid lawyer. Restraining order application submitted. Court date scheduled for next week.',
        worker: 'Wong Kit Ying',
        status: 'completed'
      },
      {
        id: 'f3',
        date: '2026-03-25',
        type: 'counseling',
        notes: 'Follow-up counseling session scheduled.',
        worker: 'Wong Kit Ying',
        status: 'scheduled'
      }
    ]
  },
  {
    id: '2',
    caseNumber: 'HK-2026-002',
    victimName: 'Leung Siu Fong',
    age: 72,
    gender: 'Female',
    district: 'Eastern',
    incidentType: 'Elder Abuse',
    severity: 'Medium',
    status: 'Active',
    assignedWorker: 'Li Ming Hua',
    reportDate: '2026-03-01',
    lastFollowUp: '2026-03-19',
    background: 'Lives with adult son and daughter-in-law. Reported financial exploitation and neglect. Pension being taken by family members.',
    currentSituation: 'Receiving home care services. Social worker conducting regular visits. Family mediation scheduled.',
    servicesProvided: ['Home Care', 'Financial Counseling', 'Medical Services', 'Family Mediation'],
    safetyConcerns: 'Moderate risk - primarily financial abuse and neglect.',
    emergencyContact: '9123-4567',
    followUps: [
      {
        id: 'f4',
        date: '2026-03-19',
        type: 'home_visit',
        notes: 'Home visit conducted. Victim appears physically well but anxious about financial situation. Discussed options for managing pension independently.',
        worker: 'Li Ming Hua',
        status: 'completed'
      },
      {
        id: 'f5',
        date: '2026-03-12',
        type: 'medical',
        notes: 'Medical check-up arranged. No serious health concerns identified. Prescription medication reviewed.',
        worker: 'Li Ming Hua',
        status: 'completed'
      },
      {
        id: 'f6',
        date: '2026-03-26',
        type: 'phone_call',
        notes: 'Scheduled check-in call.',
        worker: 'Li Ming Hua',
        status: 'scheduled'
      }
    ]
  },
  {
    id: '3',
    caseNumber: 'HK-2026-003',
    victimName: 'Wong Tsz Hin',
    age: 8,
    gender: 'Male',
    district: 'Kwun Tong',
    incidentType: 'Child Abuse',
    severity: 'High',
    status: 'Under Investigation',
    assignedWorker: 'Chen Hui Min',
    reportDate: '2026-03-10',
    lastFollowUp: '2026-03-21',
    background: 'Reported by school teacher who noticed unexplained bruises and behavioral changes. Child disclosed physical punishment at home.',
    currentSituation: 'Child Protection Services investigation ongoing. Child in temporary foster care. Parents cooperating with investigation.',
    servicesProvided: ['Foster Care', 'Counseling', 'Educational Support', 'Medical Assessment'],
    safetyConcerns: 'High - child removed from home pending investigation.',
    emergencyContact: '9234-5678',
    followUps: [
      {
        id: 'f7',
        date: '2026-03-21',
        type: 'counseling',
        notes: 'Play therapy session with child psychologist. Child showing signs of trauma but engaging well with therapist.',
        worker: 'Chen Hui Min',
        status: 'completed'
      },
      {
        id: 'f8',
        date: '2026-03-15',
        type: 'medical',
        notes: 'Full medical examination conducted. Documentation of injuries completed. Medical report submitted to authorities.',
        worker: 'Chen Hui Min',
        status: 'completed'
      },
      {
        id: 'f9',
        date: '2026-03-24',
        type: 'home_visit',
        notes: 'Visit to foster home to check on child\'s adjustment.',
        worker: 'Chen Hui Min',
        status: 'scheduled'
      }
    ]
  },
  {
    id: '4',
    caseNumber: 'HK-2025-087',
    victimName: 'Ng Hoi Yan',
    age: 28,
    gender: 'Female',
    district: 'Sham Shui Po',
    incidentType: 'Domestic Violence',
    severity: 'Low',
    status: 'Closed',
    assignedWorker: 'Tam Kar Wai',
    reportDate: '2025-11-20',
    lastFollowUp: '2026-03-05',
    background: 'Single incident of domestic violence reported. Victim sought immediate intervention and support.',
    currentSituation: 'Victim successfully relocated to independent housing. Completed counseling program. Restraining order in effect. Case closed with positive outcome.',
    servicesProvided: ['Temporary Shelter', 'Counseling', 'Legal Aid', 'Housing Assistance'],
    followUps: [
      {
        id: 'f10',
        date: '2026-03-05',
        type: 'phone_call',
        notes: 'Final follow-up call. Victim doing well in new housing, employed full-time, no further incidents. Case closure approved.',
        worker: 'Tam Kar Wai',
        status: 'completed'
      },
      {
        id: 'f11',
        date: '2026-02-10',
        type: 'home_visit',
        notes: 'Visit to new residence. Victim settled in well, attending support group regularly.',
        worker: 'Tam Kar Wai',
        status: 'completed'
      }
    ]
  },
  {
    id: '5',
    caseNumber: 'HK-2026-004',
    victimName: 'Cheng Wai Man',
    age: 42,
    gender: 'Male',
    district: 'Wan Chai',
    incidentType: 'Other',
    severity: 'Medium',
    status: 'Pending Review',
    assignedWorker: 'Lee Siu Ling',
    reportDate: '2026-03-05',
    lastFollowUp: '2026-03-18',
    background: 'Victim of family financial dispute and verbal abuse. Adult children demanding financial support beyond victim\'s means.',
    currentSituation: 'Undergoing family mediation. Financial planning assistance provided. Mental health support initiated.',
    servicesProvided: ['Family Mediation', 'Financial Counseling', 'Mental Health Support'],
    followUps: [
      {
        id: 'f12',
        date: '2026-03-18',
        type: 'counseling',
        notes: 'Mental health counseling session. Victim showing signs of stress and anxiety. Coping strategies discussed.',
        worker: 'Lee Siu Ling',
        status: 'completed'
      },
      {
        id: 'f13',
        date: '2026-03-27',
        type: 'phone_call',
        notes: 'Check-in call scheduled.',
        worker: 'Lee Siu Ling',
        status: 'scheduled'
      }
    ]
  }
];

export const getStatusStats = () => {
  return {
    active: mockCases.filter(c => c.status === 'Active').length,
    closed: mockCases.filter(c => c.status === 'Closed').length,
    pending: mockCases.filter(c => c.status === 'Pending Review').length,
    investigating: mockCases.filter(c => c.status === 'Under Investigation').length,
  };
};

export const getSeverityStats = () => {
  return {
    high: mockCases.filter(c => c.severity === 'High').length,
    medium: mockCases.filter(c => c.severity === 'Medium').length,
    low: mockCases.filter(c => c.severity === 'Low').length,
  };
};

export const getIncidentTypeStats = () => {
  const types = mockCases.reduce((acc, c) => {
    acc[c.incidentType] = (acc[c.incidentType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  return Object.entries(types).map(([name, value]) => ({ name, value }));
};

export const getDistrictStats = () => {
  const districts = mockCases.reduce((acc, c) => {
    acc[c.district] = (acc[c.district] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  return Object.entries(districts).map(([name, cases]) => ({ name, cases }));
};
