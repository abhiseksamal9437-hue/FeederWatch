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
  faultType: 'Over-Current' | 'Earth-Fault' | 'Over-Voltage' | 'Under-Voltage';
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
