import { Patient, Bed, Doctor, SeverityLevel, BedType, QueueStats, BedStats } from './types';

// Local storage keys
const PATIENTS_KEY = 'acuityflow_patients';
const BEDS_KEY = 'acuityflow_beds';
const DOCTORS_KEY = 'acuityflow_doctors';

// Event listeners for real-time updates
type Listener = () => void;
const listeners: Listener[] = [];

export function subscribe(listener: Listener) {
  listeners.push(listener);
  return () => {
    const index = listeners.indexOf(listener);
    if (index > -1) listeners.splice(index, 1);
  };
}

function notifyListeners() {
  listeners.forEach(listener => listener());
}

// Initialize sample data
function initializeSampleData() {
  if (!localStorage.getItem(PATIENTS_KEY)) {
    const samplePatients: Patient[] = [
      {
        id: '1',
        name: 'John Martinez',
        age: 45,
        symptoms: 'Chest pain, shortness of breath',
        severity: 'Emergency',
        status: 'In Progress',
        registeredAt: new Date(Date.now() - 15 * 60000),
        estimatedWaitTime: 0,
        assignedDoctor: 'Dr. Sarah Chen',
        queuePosition: 1
      },
      {
        id: '2',
        name: 'Emily Johnson',
        age: 32,
        symptoms: 'Severe headache, nausea',
        severity: 'Moderate',
        status: 'Waiting',
        registeredAt: new Date(Date.now() - 25 * 60000),
        estimatedWaitTime: 15,
        queuePosition: 2
      },
      {
        id: '3',
        name: 'Michael Brown',
        age: 28,
        symptoms: 'Fever, cough',
        severity: 'Normal',
        status: 'Waiting',
        registeredAt: new Date(Date.now() - 35 * 60000),
        estimatedWaitTime: 45,
        queuePosition: 3
      },
      {
        id: '4',
        name: 'Sarah Williams',
        age: 67,
        symptoms: 'Difficulty breathing, chest tightness',
        severity: 'Emergency',
        status: 'Waiting',
        registeredAt: new Date(Date.now() - 10 * 60000),
        estimatedWaitTime: 5,
        queuePosition: 1
      },
      {
        id: '5',
        name: 'David Lee',
        age: 41,
        symptoms: 'Abdominal pain',
        severity: 'Moderate',
        status: 'Waiting',
        registeredAt: new Date(Date.now() - 40 * 60000),
        estimatedWaitTime: 30,
        queuePosition: 3
      }
    ];
    localStorage.setItem(PATIENTS_KEY, JSON.stringify(samplePatients));
  }

  if (!localStorage.getItem(BEDS_KEY)) {
    const sampleBeds: Bed[] = [
      { id: 'icu1', bedNumber: 'ICU-101', type: 'ICU', isOccupied: true, patientId: '1', patientName: 'John Martinez', admittedAt: new Date(Date.now() - 15 * 60000) },
      { id: 'icu2', bedNumber: 'ICU-102', type: 'ICU', isOccupied: true, patientId: '6', patientName: 'Patricia Davis', admittedAt: new Date(Date.now() - 120 * 60000) },
      { id: 'icu3', bedNumber: 'ICU-103', type: 'ICU', isOccupied: false },
      { id: 'icu4', bedNumber: 'ICU-104', type: 'ICU', isOccupied: false },
      { id: 'icu5', bedNumber: 'ICU-105', type: 'ICU', isOccupied: true, patientId: '7', patientName: 'Robert Wilson', admittedAt: new Date(Date.now() - 180 * 60000) },
      { id: 'gen1', bedNumber: 'GEN-201', type: 'General', isOccupied: true, patientId: '8', patientName: 'Linda Taylor', admittedAt: new Date(Date.now() - 90 * 60000) },
      { id: 'gen2', bedNumber: 'GEN-202', type: 'General', isOccupied: false },
      { id: 'gen3', bedNumber: 'GEN-203', type: 'General', isOccupied: true, patientId: '9', patientName: 'James Anderson', admittedAt: new Date(Date.now() - 60 * 60000) },
      { id: 'gen4', bedNumber: 'GEN-204', type: 'General', isOccupied: false },
      { id: 'gen5', bedNumber: 'GEN-205', type: 'General', isOccupied: false },
      { id: 'gen6', bedNumber: 'GEN-206', type: 'General', isOccupied: true, patientId: '10', patientName: 'Mary Thomas', admittedAt: new Date(Date.now() - 45 * 60000) },
      { id: 'gen7', bedNumber: 'GEN-207', type: 'General', isOccupied: false },
      { id: 'gen8', bedNumber: 'GEN-208', type: 'General', isOccupied: false },
      { id: 'gen9', bedNumber: 'GEN-209', type: 'General', isOccupied: false },
      { id: 'gen10', bedNumber: 'GEN-210', type: 'General', isOccupied: true, patientId: '11', patientName: 'Christopher Garcia', admittedAt: new Date(Date.now() - 30 * 60000) },
    ];
    localStorage.setItem(BEDS_KEY, JSON.stringify(sampleBeds));
  }

  if (!localStorage.getItem(DOCTORS_KEY)) {
    const sampleDoctors: Doctor[] = [
      { id: 'd1', name: 'Dr. Sarah Chen', specialty: 'Emergency Medicine', isAvailable: false, currentPatients: 2, maxCapacity: 3 },
      { id: 'd2', name: 'Dr. Michael Roberts', specialty: 'General Practice', isAvailable: true, currentPatients: 1, maxCapacity: 4 },
      { id: 'd3', name: 'Dr. Jennifer Martinez', specialty: 'Internal Medicine', isAvailable: true, currentPatients: 2, maxCapacity: 4 },
      { id: 'd4', name: 'Dr. David Park', specialty: 'Emergency Medicine', isAvailable: true, currentPatients: 0, maxCapacity: 3 },
    ];
    localStorage.setItem(DOCTORS_KEY, JSON.stringify(sampleDoctors));
  }
}

// Initialize on load
initializeSampleData();

// Patients
export function getPatients(): Patient[] {
  const data = localStorage.getItem(PATIENTS_KEY);
  if (!data) return [];
  return JSON.parse(data, (key, value) => {
    if (key === 'registeredAt' || key === 'admittedAt') {
      return new Date(value);
    }
    return value;
  });
}

export function addPatient(patient: Omit<Patient, 'id' | 'registeredAt' | 'queuePosition' | 'estimatedWaitTime'>): Patient {
  const patients = getPatients();
  const doctors = getDoctors();
  
  const newPatient: Patient = {
    ...patient,
    id: Date.now().toString(),
    registeredAt: new Date(),
    estimatedWaitTime: calculateWaitTime(patient.severity, patients, doctors),
    queuePosition: calculateQueuePosition(patient.severity, patients)
  };
  
  patients.push(newPatient);
  updateQueuePositions(patients);
  localStorage.setItem(PATIENTS_KEY, JSON.stringify(patients));
  notifyListeners();
  return newPatient;
}

export function updatePatient(id: string, updates: Partial<Patient>): void {
  const patients = getPatients();
  const index = patients.findIndex(p => p.id === id);
  if (index !== -1) {
    patients[index] = { ...patients[index], ...updates };
    updateQueuePositions(patients);
    localStorage.setItem(PATIENTS_KEY, JSON.stringify(patients));
    notifyListeners();
  }
}

export function deletePatient(id: string): void {
  let patients = getPatients();
  patients = patients.filter(p => p.id !== id);
  updateQueuePositions(patients);
  localStorage.setItem(PATIENTS_KEY, JSON.stringify(patients));
  notifyListeners();
}

// Beds
export function getBeds(): Bed[] {
  const data = localStorage.getItem(BEDS_KEY);
  if (!data) return [];
  return JSON.parse(data, (key, value) => {
    if (key === 'admittedAt') {
      return value ? new Date(value) : undefined;
    }
    return value;
  });
}

export function updateBed(id: string, updates: Partial<Bed>): void {
  const beds = getBeds();
  const index = beds.findIndex(b => b.id === id);
  if (index !== -1) {
    beds[index] = { ...beds[index], ...updates };
    localStorage.setItem(BEDS_KEY, JSON.stringify(beds));
    notifyListeners();
  }
}

export function allocateBed(bedId: string, patientId: string, patientName: string): void {
  updateBed(bedId, {
    isOccupied: true,
    patientId,
    patientName,
    admittedAt: new Date()
  });
}

export function releaseBed(bedId: string): void {
  updateBed(bedId, {
    isOccupied: false,
    patientId: undefined,
    patientName: undefined,
    admittedAt: undefined
  });
}

// Doctors
export function getDoctors(): Doctor[] {
  const data = localStorage.getItem(DOCTORS_KEY);
  if (!data) return [];
  return JSON.parse(data);
}

export function updateDoctor(id: string, updates: Partial<Doctor>): void {
  const doctors = getDoctors();
  const index = doctors.findIndex(d => d.id === id);
  if (index !== -1) {
    doctors[index] = { ...doctors[index], ...updates };
    localStorage.setItem(DOCTORS_KEY, JSON.stringify(doctors));
    notifyListeners();
  }
}

// Helper functions
function calculateWaitTime(severity: SeverityLevel, patients: Patient[], doctors: Doctor[]): number {
  const availableDoctors = doctors.filter(d => d.currentPatients < d.maxCapacity).length;
  const waitingPatients = patients.filter(p => p.status === 'Waiting');
  
  const severityWeight = {
    'Emergency': 1,
    'Moderate': 2,
    'Normal': 3
  };
  
  const highPriorityCount = waitingPatients.filter(p => 
    severityWeight[p.severity] < severityWeight[severity]
  ).length;
  
  const avgConsultationTime = 20; // minutes
  const baseWaitTime = Math.max(0, availableDoctors > 0 ? 
    (highPriorityCount * avgConsultationTime) / availableDoctors : 
    highPriorityCount * avgConsultationTime
  );
  
  return Math.round(baseWaitTime);
}

function calculateQueuePosition(severity: SeverityLevel, patients: Patient[]): number {
  const waitingPatients = patients.filter(p => p.status === 'Waiting');
  const severityOrder = { 'Emergency': 0, 'Moderate': 1, 'Normal': 2 };
  
  const position = waitingPatients.filter(p => 
    severityOrder[p.severity] < severityOrder[severity]
  ).length + 1;
  
  return position;
}

function updateQueuePositions(patients: Patient[]): void {
  const waitingPatients = patients.filter(p => p.status === 'Waiting');
  const severityOrder = { 'Emergency': 0, 'Moderate': 1, 'Normal': 2 };
  
  waitingPatients.sort((a, b) => {
    if (severityOrder[a.severity] !== severityOrder[b.severity]) {
      return severityOrder[a.severity] - severityOrder[b.severity];
    }
    return a.registeredAt.getTime() - b.registeredAt.getTime();
  });
  
  waitingPatients.forEach((patient, index) => {
    const patientIndex = patients.findIndex(p => p.id === patient.id);
    if (patientIndex !== -1) {
      patients[patientIndex].queuePosition = index + 1;
    }
  });
}

// Statistics
export function getQueueStats(): QueueStats {
  const patients = getPatients();
  const waitingPatients = patients.filter(p => p.status === 'Waiting');
  
  return {
    totalPatients: waitingPatients.length,
    emergencyCount: waitingPatients.filter(p => p.severity === 'Emergency').length,
    moderateCount: waitingPatients.filter(p => p.severity === 'Moderate').length,
    normalCount: waitingPatients.filter(p => p.severity === 'Normal').length,
    averageWaitTime: waitingPatients.length > 0 ?
      Math.round(waitingPatients.reduce((sum, p) => sum + p.estimatedWaitTime, 0) / waitingPatients.length) : 0
  };
}

export function getBedStats(): BedStats {
  const beds = getBeds();
  const icuBeds = beds.filter(b => b.type === 'ICU');
  const generalBeds = beds.filter(b => b.type === 'General');
  const occupiedBeds = beds.filter(b => b.isOccupied);
  
  return {
    totalBeds: beds.length,
    icuBeds: icuBeds.length,
    generalBeds: generalBeds.length,
    occupiedBeds: occupiedBeds.length,
    availableBeds: beds.length - occupiedBeds.length,
    icuOccupancy: icuBeds.length > 0 ? 
      Math.round((icuBeds.filter(b => b.isOccupied).length / icuBeds.length) * 100) : 0,
    generalOccupancy: generalBeds.length > 0 ?
      Math.round((generalBeds.filter(b => b.isOccupied).length / generalBeds.length) * 100) : 0
  };
}

// Reset data
export function resetAllData(): void {
  localStorage.removeItem(PATIENTS_KEY);
  localStorage.removeItem(BEDS_KEY);
  localStorage.removeItem(DOCTORS_KEY);
  initializeSampleData();
  notifyListeners();
}
