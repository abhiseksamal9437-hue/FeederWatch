import type { DutyStaff } from './types';

export const dutyStaff: DutyStaff[] = [
  // Operators
  {
    id: 'op_01',
    name: 'D. MALIK',
    category: 'Operator',
    pattern: ['A', 'Off', 'G', 'C', 'G', 'B', 'G'],
  },
  {
    id: 'op_02',
    name: 'S. BARDHAN',
    category: 'Operator',
    pattern: ['C', 'B', 'B', 'A', 'A', 'Off', 'C'],
  },
  {
    id: 'op_03',
    name: 'P.K. DAS',
    category: 'Operator',
    pattern: ['Off', 'C', 'C', 'B', 'B', 'A', 'A'],
  },
  {
    id: 'op_04',
    name: 'H. PATRA',
    category: 'Operator',
    pattern: ['B', 'A', 'A', 'Off', 'C', 'C', 'B'],
  },

  // Guards
  {
    id: 'guard_01',
    name: 'B. SAHOO',
    category: 'Guard',
    pattern: ['B', 'B', 'A', 'A', 'O', 'C', 'C'],
  },
  {
    id: 'guard_02',
    name: 'K.C. SWAIN',
    category: 'Guard',
    pattern: ['A', 'A', 'O', 'C', 'C', 'B', 'B'],
  },
  {
    id: 'guard_03',
    name: 'S.C. MISHRA',
    category: 'Guard',
    pattern: ['O', 'C', 'C', 'B', 'B', 'A', 'A'],
  },
  {
    id: 'guard_04',
    name: 'P.K. NAYAK',
    category: 'Guard',
    pattern: ['C', 'C', 'B', 'C', 'A', 'O', 'C'],
  },
];
