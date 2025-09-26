'use client';

import { useState } from 'react';
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  getDate,
  isToday,
  startOfMonth,
  subMonths,
} from 'date-fns';
import { ChevronLeft, ChevronRight, User, Shield } from 'lucide-react';
import { Header } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { dutyStaff } from '@/lib/duty-data';
import type { DutyCode, DutyStaff } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// This is a placeholder for a more sophisticated logic that would persist this state.
const initialPatternIndices: { [staffId: string]: number } = {};
dutyStaff.forEach((staff, index) => {
  initialPatternIndices[staff.id] = index * 2;
});

function generateDutyForMonth(
  staffList: DutyStaff[],
  month: Date
): Map<string, { [day: number]: DutyCode }> {
  const duties = new Map<string, { [day: number]: DutyCode }>();
  const daysInMonth = eachDayOfInterval({
    start: startOfMonth(month),
    end: endOfMonth(month),
  });

  staffList.forEach((staff) => {
    const staffDuties: { [day: number]: DutyCode } = {};
    let patternIndex =
      (initialPatternIndices[staff.id] || 0) +
      (month.getFullYear() * 12 + month.getMonth());

    daysInMonth.forEach((day) => {
      const dayOfMonth = getDate(day);
      staffDuties[dayOfMonth] = staff.pattern[patternIndex % staff.pattern.length];
      patternIndex++;
    });
    duties.set(staff.id, staffDuties);
  });
  return duties;
}

function getDutyColor(duty: DutyCode) {
  switch (duty) {
    case 'A':
      return 'bg-sky-200 text-sky-800';
    case 'B':
      return 'bg-amber-200 text-amber-800';
    case 'C':
      return 'bg-indigo-200 text-indigo-800';
    case 'G':
      return 'bg-slate-200 text-slate-800';
    case 'O':
    case 'Off':
      return 'bg-red-200 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

export default function DutyChartPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [category, setCategory] = useState<'Operator' | 'Guard'>('Operator');

  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  const filteredStaff = dutyStaff.filter((s) => s.category === category);
  const monthlyDuties = generateDutyForMonth(filteredStaff, currentMonth);

  const daysOfMonth = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  return (
    <>
      <Header title="Duty Chart" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{format(currentMonth, 'MMMM yyyy')}</CardTitle>
            <div className="flex items-center gap-4">
              <Select
                value={category}
                onValueChange={(v) => setCategory(v as 'Operator' | 'Guard')}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Operator">Operators</SelectItem>
                  <SelectItem value="Guard">Guards</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={handlePrevMonth}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setCurrentMonth(new Date())}
                >
                  Today
                </Button>
                <Button variant="outline" size="icon" onClick={handleNextMonth}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="w-full overflow-x-auto">
              <Table className="min-w-full">
                <TableHeader>
                  <TableRow>
                    <TableHead className="sticky left-0 bg-card z-10 w-[200px]">
                      Staff
                    </TableHead>
                    {daysOfMonth.map((day) => (
                      <TableHead
                        key={day.toString()}
                        className={cn(
                          'text-center',
                          isToday(day) && 'bg-primary/20 rounded-t-lg'
                        )}
                      >
                        <div>{format(day, 'E')}</div>
                        <div>{getDate(day)}</div>
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStaff.map((staff) => (
                    <TableRow key={staff.id}>
                      <TableCell className="sticky left-0 bg-card z-10 font-medium whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {staff.category === 'Guard' ? (
                            <Shield className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <User className="h-4 w-4 text-muted-foreground" />
                          )}
                          {staff.name}
                        </div>
                      </TableCell>
                      {daysOfMonth.map((day) => {
                        const dayOfMonth = getDate(day);
                        const duty = monthlyDuties.get(staff.id)?.[dayOfMonth];
                        return (
                          <TableCell
                            key={day.toString()}
                            className={cn(
                              'text-center font-semibold p-1',
                              isToday(day) && 'bg-primary/10'
                            )}
                          >
                            {duty && (
                              <div
                                className={cn(
                                  'rounded-md px-2 py-1',
                                  getDutyColor(duty)
                                )}
                              >
                                {duty}
                              </div>
                            )}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
