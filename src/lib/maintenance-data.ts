import type { MaintenanceTask, MaintenanceNote } from './types';

export const mockMaintenanceTasks: MaintenanceTask[] = [
  // Transformers
  {
    id: 'mtask_001',
    title: 'Visual check for abnormal sounds/smoke/leaks',
    equipmentType: 'Transformer',
    frequency: 'Daily',
    status: 'Pending',
    source: 'manual',
  },
  {
    id: 'mtask_002',
    title: 'Check conservator/OLTC oil level and sight glass',
    equipmentType: 'Transformer',
    frequency: 'Weekly',
    status: 'Pending',
    source: 'manual',
  },
  {
    id: 'mtask_003',
    title: 'Check silica-gel colour in breather',
    equipmentType: 'Transformer',
    frequency: 'Monthly',
    status: 'Pending',
    source: 'manual',
  },
  // Switchgear
  {
    id: 'mtask_004',
    title: 'Check compressor pressure and leaks (pneumatic CBs)',
    equipmentType: 'Switchgear',
    frequency: 'Daily',
    status: 'Pending',
    source: 'manual',
  },
  {
    id: 'mtask_005',
    title: 'Check drive mechanism oil level',
    equipmentType: 'Switchgear',
    frequency: 'Monthly',
    status: 'Done',
    source: 'manual',
  },
  // Batteries
  {
    id: 'mtask_006',
    title: 'Check total battery voltage and pilot cell voltage',
    equipmentType: 'Battery',
    frequency: 'Daily',
    status: 'Pending',
    source: 'manual',
  },
  {
    id: 'mtask_007',
    title: 'Clean terminals and apply petroleum jelly',
    equipmentType: 'Battery',
    frequency: 'Monthly',
    status: 'Pending',
    source: 'manual',
  },
  // Yard
  {
    id: 'mtask_008',
    title: 'Visual house-keeping, bird/vermin check',
    equipmentType: 'Yard',
    frequency: 'Daily',
    status: 'Pending',
    source: 'manual',
  },
];

export const mockMaintenanceNotes: MaintenanceNote[] = [
    {
        id: 'mnote_001',
        title: 'Replace defective insulator on 33kV Bari feeder',
        description: 'Insulator on B-Phase near pole #12 is showing signs of cracking. Plan for replacement during next available shutdown.',
        equipmentType: 'Yard',
        plannedDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
        priority: 'Critical',
        status: 'Pending',
    },
    {
        id: 'mnote_002',
        title: 'Vegetation trimming along 132kV Jajpur line',
        description: 'Tree branches are getting close to the line between towers 5 and 6. Schedule trimming before monsoon season.',
        plannedDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days from now
        priority: 'Normal',
        status: 'Pending',
    },
    {
        id: 'mnote_003',
        title: 'Check TRF-2 oil sample results',
        description: 'Follow up with the lab on the quarterly oil sample test results for Transformer 2.',
        plannedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
        priority: 'Normal',
        status: 'Done'
    }
]
