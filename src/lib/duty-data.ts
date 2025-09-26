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

/* -------------------------
   Utility types for helpers
   ------------------------- */
export type LeaveRecord = {
  id: string;
  staffId: string;        // who is on leave
  from: string;           // inclusive 'YYYY-MM-DD'
  to: string;             // inclusive 'YYYY-MM-DD'
  replacementId?: string; // staff id of replacement (optional)
  reason?: string;
};

export type MonthlyChart = {
  [staffId: string]: {
    id: string;
    name: string;
    category: string;
    duties: { [day: number]: string }; // day -> duty code
  };
};

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/* -------------------------
   Helper: parse YYYY-MM-DD -> UTC date (midnight)
   ------------------------- */
function parseDateToUTC(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map((s) => parseInt(s, 10));
  return new Date(Date.UTC(y, m - 1, d));
}

/* -------------------------
   Get day difference (target - start) in whole days (UTC)
   ------------------------- */
function daysBetweenUTC(startStr: string, targetStr: string): number {
  const startUTC = parseDateToUTC(startStr);
  const targetUTC = parseDateToUTC(targetStr);
  return Math.floor((targetUTC.getTime() - startUTC.getTime()) / MS_PER_DAY);
}

/* -------------------------
   getDutyForDate
   - returns pattern value for staff on given date (YYYY-MM-DD)
   - handles dates before the patternStartDate (negative offset) as well
   ------------------------- */
export function getDutyForDate(staff: DutyStaff, dateStr: string): string {
  const daysDiff = daysBetweenUTC(staff.patternStartDate, dateStr);
  const len = staff.pattern.length;
  // ensure proper positive modulo for negative daysDiff too
  const rawIndex = staff.initialPatternIndex + daysDiff;
  const index = ((rawIndex % len) + len) % len;
  return staff.pattern[index];
}

/* -------------------------
   generateMonthlyChart
   - builds chart for given year/month (month: 0..11)
   - returns duties per staff id
   ------------------------- */
export function generateMonthlyChart(
  staffList: DutyStaff[],
  year: number,
  monthIndexZeroBased: number
): MonthlyChart {
  const daysInMonth = new Date(Date.UTC(year, monthIndexZeroBased + 1, 0)).getUTCDate();
  const chart: MonthlyChart = {};

  staffList.forEach((s) => {
    chart[s.id] = {
      id: s.id,
      name: s.name,
      category: s.category,
      duties: {},
    };
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(monthIndexZeroBased + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      chart[s.id].duties[d] = getDutyForDate(s, dateStr);
    }
  });

  return chart;
}

/* -------------------------
   generateMonthlyChartWithLeaves
   - apply leave records (array) on top of generated chart
   - replacementId: replacement will take the absent person's duty for that day
   - conflict handling: replacement's original duty is not removed (both will show — replacement marked with suffix '*cover') 
     (you can change strategy easily: move replacement duty or swap)
   ------------------------- */
export function generateMonthlyChartWithLeaves(
  staffList: DutyStaff[],
  year: number,
  monthIndexZeroBased: number,
  leaves: LeaveRecord[]
): MonthlyChart {
  const chart = generateMonthlyChart(staffList, year, monthIndexZeroBased);

  // helper to get staff by id quickly
  const staffById = Object.fromEntries(staffList.map((s) => [s.id, s]));

  for (const leave of leaves) {
    const from = parseDateToUTC(leave.from);
    const to = parseDateToUTC(leave.to);

    // iterate through days in leave range
    for (let day = new Date(from.getTime()); day.getTime() <= to.getTime(); day.setUTCDate(day.getUTCDate() + 1)) {
      const y = day.getUTCFullYear();
      const m = day.getUTCMonth();
      const d = day.getUTCDate();

      if (y === year && m === monthIndexZeroBased) {
        // staff on leave cell -> mark CL or 'Leave'
        if (chart[leave.staffId]) {
          chart[leave.staffId].duties[d] = 'CL';
        }

        // if replacement provided, put replacement duty as covered duty
        if (leave.replacementId && chart[leave.replacementId]) {
          // original duty of absent staff for that date
          const originalDuty = getDutyForDate(staffById[leave.staffId], `${year}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
          // mark replacement's cell: e.g., "B* (cover)"
          chart[leave.replacementId].duties[d] = `${originalDuty}*`; // '*' means covering
        }
      }
    }
  }

  return chart;
}

/* -------------------------
   getTodaysDuty
   - returns array of duties for the given date
   - integrates leave records (so replacement shows instead/alongside)
   ------------------------- */
export function getTodaysDuty(
  staffList: DutyStaff[],
  dateStr: string,
  leaves: LeaveRecord[] = []
) {
  // build a map of leaves that apply on dateStr
  const appliedLeaves = new Map<string, LeaveRecord>(); // staffId -> leave
  for (const L of leaves) {
    const from = parseDateToUTC(L.from);
    const to = parseDateToUTC(L.to);
    const target = parseDateToUTC(dateStr);
    if (from.getTime() <= target.getTime() && target.getTime() <= to.getTime()) {
      appliedLeaves.set(L.staffId, L);
    }
  }

  // map staff by id for quick lookup
  const staffById = Object.fromEntries(staffList.map((s) => [s.id, s]));

  const results: Array<{
    id: string;
    name: string;
    category: string;
    duty: string;
    isOnLeave: boolean;
    replacementFor?: string; // staffId that this person is covering
  }> = [];

  for (const s of staffList) {
    const leave = appliedLeaves.get(s.id);
    if (leave) {
      // staff is on leave
      results.push({
        id: s.id,
        name: s.name,
        category: s.category,
        duty: 'CL',
        isOnLeave: true,
      });
      // if replacement assigned, show the replacement separately
      if (leave.replacementId) {
        const replacement = staffById[leave.replacementId];
        if (replacement) {
          // replacement duty is the original staff's duty (covered)
          const originalDuty = getDutyForDate(s, dateStr);
          results.push({
            id: replacement.id,
            name: replacement.name,
            category: replacement.category,
            duty: `${originalDuty}*`, // '*' => cover
            isOnLeave: false,
            replacementFor: s.id,
          });
        }
      }
    } else {
      // normal case: show this staff's duty
      const duty = getDutyForDate(s, dateStr);
      results.push({
        id: s.id,
        name: s.name,
        category: s.category,
        duty,
        isOnLeave: false,
      });
    }
  }

  // You may want to filter results to only show "on-duty" codes (A/B/C/G) in the Today view.
  return results;
}

/* -------------------------
   countShiftsForMonth
   - returns counts for each code for a staff in the given month
   - respects leaveRecords: if staff has CL days, these count as 'CL' (and replacement counts as coverage)
   ------------------------- */
export function countShiftsForMonth(
  staff: DutyStaff,
  year: number,
  monthIndexZeroBased: number,
  leaves: LeaveRecord[] = []
) {
  const daysInMonth = new Date(Date.UTC(year, monthIndexZeroBased + 1, 0)).getUTCDate();
  const counts: Record<string, number> = {}; // code -> count

  // precompute a Set of days staff is on leave and replacement mapping
  const leaveDays = new Set<number>();
  const replacementMap = new Map<number, string>(); // day -> replacementId
  for (const L of leaves) {
    if (L.staffId !== staff.id) continue;
    const from = parseDateToUTC(L.from);
    const to = parseDateToUTC(L.to);
    for (let day = new Date(from.getTime()); day.getTime() <= to.getTime(); day.setUTCDate(day.getUTCDate() + 1)) {
      const y = day.getUTCFullYear();
      const m = day.getUTCMonth();
      const d = day.getUTCDate();
      if (y === year && m === monthIndexZeroBased) {
        leaveDays.add(d);
        if (L.replacementId) replacementMap.set(d, L.replacementId);
      }
    }
  }

  for (let d = 1; d <= daysInMonth; d++) {
    if (leaveDays.has(d)) {
      counts['CL'] = (counts['CL'] || 0) + 1;
    } else {
      const dateStr = `${year}-${String(monthIndexZeroBased + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const code = getDutyForDate(staff, dateStr);
      counts[code] = (counts[code] || 0) + 1;
    }
  }

  return counts;
}

/* -------------------------
   Export helpers
   ------------------------- */
export default {
  dutyStaff,
  getDutyForDate,
  generateMonthlyChart,
  generateMonthlyChartWithLeaves,
  getTodaysDuty,
  countShiftsForMonth,
};
