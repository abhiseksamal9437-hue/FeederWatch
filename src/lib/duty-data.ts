import type { DutyStaff } from './types';

export const dutyStaff: DutyStaff[] = [
  // Operators
  {
    id: 'op_01',
    name: 'S.R. BEHERA',
    category: 'Operator',
    pattern: ['A', 'G', 'B', 'G', 'C', 'G', 'Off'],
  },
  {
    id: 'op_02',
    name: 'M. SAHOO',
    category: 'Operator',
    pattern: ['B', 'G', 'C', 'G', 'Off', 'A', 'G'],
  },
  {
    id: 'op_03',
    name: 'A.K. SAHOO',
    category: 'Operator',
    pattern: ['C', 'G', 'Off', 'A', 'G', 'B', 'G'],
  },
  {
    id: 'op_04',
    name: 'G.C. MOHANTY',
    category: 'Operator',
    pattern: ['Off', 'A', 'G', 'B', 'G', 'C', 'G'],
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
    name: 'P.K. BEHERA',
    category: 'Guard',
    pattern: ['C', 'C', 'B', 'B', 'A', 'A', 'O'],
  },
];
