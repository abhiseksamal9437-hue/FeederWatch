import type { DutyStaff } from './types';

export const dutyStaff: DutyStaff[] = [
  // Operators
  {
    id: 'op_01',
    name: 'D. MALIK',
    category: 'Operator',
    pattern: ['A', 'Off', 'G', 'C', 'G', 'B', 'G'],
    patternStartDate: '2025-08-21',
    initialPatternIndex: 0, // D. MALIK starts with 'A' on the anchor date
  },
  {
    id: 'op_02',
    name: 'S. BARDHAN',
    category: 'Operator',
    pattern: ['C', 'B', 'B', 'A', 'A', 'Off', 'C'],
    patternStartDate: '2025-08-21',
    initialPatternIndex: 1, // S. BARDHAN starts with 'C' on the anchor date
  },
  {
    id: 'op_03',
    name: 'P.K. DAS',
    category: 'Operator',
    pattern: ['Off', 'C', 'C', 'B', 'B', 'A', 'A'],
    patternStartDate: '2025-08-21',
    initialPatternIndex: 2, // P.K. DAS starts with 'Off' on the anchor date
  },
  {
    id: 'op_04',
    name: 'H. PATRA',
    category: 'Operator',
    pattern: ['B', 'A', 'A', 'Off', 'C', 'C', 'B'],
    patternStartDate: '2025-08-21',
    initialPatternIndex: 3, // H. PATRA starts with 'B' on the anchor date
  },

  // Guards
  {
    id: 'guard_01',
    name: 'B. SAHOO',
    category: 'Guard',
    pattern: ['B', 'B', 'A', 'A', 'O', 'C', 'C'],
    patternStartDate: '2025-09-01',
    initialPatternIndex: 0, // B. SAHOO starts with 'B' on the anchor date
  },
  {
    id: 'guard_02',
    name: 'K.C. SWAIN',
    category: 'Guard',
    pattern: ['A', 'A', 'O', 'C', 'C', 'B', 'B'],
    patternStartDate: '2025-09-01',
    initialPatternIndex: 0, // K.C. SWAIN starts with 'A' on the anchor date
  },
  {
    id: 'guard_03',
    name: 'S.C. MISHRA',
    category: 'Guard',
    pattern: ['O', 'C', 'C', 'B', 'B', 'A', 'A'],
    patternStartDate: '2025-09-01',
    initialPatternIndex: 0, // S.C. MISHRA starts with 'O' on the anchor date
  },
  {
    id: 'guard_04',
    name: 'P.K. NAYAK',
    category: 'Guard',
    pattern: ['C', 'C', 'B', 'C', 'A', 'O', 'C'],
    patternStartDate: '2025-09-01',
    initialPatternIndex: 0, // P.K. NAYAK starts with 'C' on the anchor date
  },
];
