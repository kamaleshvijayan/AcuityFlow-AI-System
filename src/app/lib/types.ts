export type SeverityLevel = 'Emergency' | 'Moderate' | 'Normal';
export type BedType = 'ICU' | 'General';
export type PatientStatus = 'Waiting' | 'In Progress' | 'Completed';

export interface Patient {
  id: string;
  name: string;
  age: number;
  symptoms: string;
  severity: SeverityLevel;
  status: PatientStatus;
  registeredAt: Date;
  estimatedWaitTime: number; // in minutes
  assignedDoctor?: string;
  queuePosition?: number;
}

export interface Bed {
  id: string;
  bedNumber: string;
  type: BedType;
  isOccupied: boolean;
  patientId?: string;
  patientName?: string;
  admittedAt?: Date;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  isAvailable: boolean;
  currentPatients: number;
  maxCapacity: number;
}

export interface QueueStats {
  totalPatients: number;
  emergencyCount: number;
  moderateCount: number;
  normalCount: number;
  averageWaitTime: number;
}

export interface BedStats {
  totalBeds: number;
  icuBeds: number;
  generalBeds: number;
  occupiedBeds: number;
  availableBeds: number;
  icuOccupancy: number;
  generalOccupancy: number;
}
