
import type { DutyStaff } from './types';

export const dutyStaff: DutyStaff[] = [
  // Operators
  {
    id: 'op_01',
    name: 'D. MALIK',
    category: 'Operator',
    pattern: ['Off', 'G', 'C', 'G', 'B', 'G', 'A'],
    patternStartDate: '2025-09-01',
    initialPatternIndex: 0,
  },
  {
    id: 'op_02',
    name: 'S. BARDHAN',
    category: 'Operator',
    pattern: ['B', 'B', 'A', 'A', 'Off', 'C', 'C'],
    patternStartDate: '2025-09-01',
    initialPatternIndex: 0,
  },
  {
    id: 'op_03',
    name: 'P.K. DAS',
    category: 'Operator',
    pattern: ['C', 'C', 'B', 'B', 'A', 'A', 'Off'],
    patternStartDate: '2025-09-01',
    initialPatternIndex: 0,
  },
  {
    id: 'op_04',
    name: 'H. PATRA',
    category: 'Operator',
    pattern: ['A', 'A', 'Off', 'C', 'C', 'B', 'B'],
    patternStartDate: '2025-09-01',
    initialPatternIndex: 0,
  },

  // Guards
  {
    id: 'guard_01',
    name: 'B. SAHOO',
    category: 'Guard',
    pattern: ['B', 'B', 'A', 'A', 'O', 'C', 'C'],
    patternStartDate: '2025-09-01',
    initialPatternIndex: 0,
  },
  {
    id: 'guard_02',
    name: 'K.C. SWAIN',
    category: 'Guard',
    pattern: ['A', 'A', 'O', 'C', 'C', 'B', 'B'],
    patternStartDate: '2025-09-01',
    initialPatternIndex: 0,
  },
  {
    id: 'guard_03',
    name: 'S.C. MISHRA',
    category: 'Guard',
    pattern: ['O', 'C', 'C', 'B', 'B', 'A', 'A'],
    patternStartDate: '2025-09-01',
    initialPatternIndex: 0,
  },
  {
    id: 'guard_04',
    name: 'P.K. NAYAK',
    category: 'Guard',
    pattern: ['C', 'C', 'B', 'C', 'A', 'O', 'C'],
    patternStartDate: '2025-09-01',
    initialPatternIndex: 0,
  },
];
