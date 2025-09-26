export interface Feeder {
  id: string;
  name: string;
  voltage: '33kV' | '132kV';
}

export interface BaseEvent {
  id: string;
  eventGroupId: string;
  feederIds: string[];
  timestamp: string; // This will be the trip time
  chargeTime?: string; // This will be the restore time
  status: 'Active' | 'Restored';
}

export interface FaultEvent extends BaseEvent {
  type: 'Fault';
  faultType:
    | 'Over-Current'
    | 'Earth-Fault'
    | 'Over-Voltage'
    | 'Under-Voltage'
    | 'O/c and e/f'
    | 'A/R operated on your side'
    | 'A/R operated on their side'
    | 'Differential operated';
  affectedPhases: ('A' | 'B' | 'C')[];
  currentIa: number;
  currentIb: number;
  currentIc: number;
  remarks: string;
}

export interface ShutdownEvent extends BaseEvent {
  type: 'Planned Shutdown';
  shutdownType: 'Hand Tripped' | 'L/C';
}

export type EventLog = FaultEvent | ShutdownEvent;

export interface User {
  name: string;
  email: string;
  avatar: string;
}

// Maintenance Module Types

export type EquipmentType =
  | 'Transformer'
  | 'Switchgear'
  | 'Battery'
  | 'ACDB/DCDB'
  | 'Yard';

export type MaintenanceFrequency =
  | 'Daily'
  | 'Weekly'
  | 'Monthly'
  | 'Quarterly'
  | 'Half-Yearly'
  | 'Yearly'
  | 'SOS'
  | '2–5 Yearly';

export interface MaintenanceTask {
  id: string;
  title: string;
  equipmentType: EquipmentType;
  frequency: MaintenanceFrequency;
  status: 'Pending' | 'Done';
  source: 'manual' | 'user';
  reminder?: boolean;
  notes?: string;
}

export interface MaintenanceNote {
    id: string;
    title: string;
    description: string;
    equipmentType?: EquipmentType;
    plannedDate: string;
    priority: 'Normal' | 'Critical';
    reminder?: {
        enabled: boolean;
        recurrence: 'none' | 'daily' | 'weekly' | 'monthly';
    };
    status: 'Pending' | 'Done';
}

// Duty Chart Types
export type DutyCode = 'A' | 'B' | 'C' | 'G' | 'Off' | 'O';
export type StaffCategory = 'Operator' | 'Guard';

export interface DutyStaff {
  id: string;
  name: string;
  category: StaffCategory;
  pattern: DutyCode[];
  patternStartDate: string; // YYYY-MM-DD
  initialPatternIndex: number;
}

export interface DutyChartData {
  staffId: string;
  duties: { [day: number]: DutyCode };
}
