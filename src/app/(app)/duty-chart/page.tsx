
'use client';

import { useState, useEffect, useContext, useMemo } from 'react';
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  getDate,
  isToday,
  startOfMonth,
  subMonths,
  addDays,
  subDays,
  getMonth,
  getYear,
} from 'date-fns';
import {
  ChevronLeft,
  ChevronRight,
  User,
  Shield,
  Calendar,
  Eye,
} from 'lucide-react';
import { Header } from '@/components/header';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { generateMonthlyChart, getTodaysDuty, type LeaveRecord, type MonthlyChart } from '@/lib/duty-data';
import type { DutyCode, DutyStaff } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { EventContext } from '@/context/event-context';

function getDutyColor(duty: DutyCode | string) {
  if (duty.endsWith('*')) { // Handle coverage shifts
    return 'bg-green-200 text-green-800';
  }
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
      return 'bg-gray-200 text-gray-700';
    case 'CL':
        return 'bg-red-200 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

function TodaysDutyView({
  dutyInfo,
}: {
  dutyInfo: ReturnType<typeof getTodaysDuty>;
}) {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const shifts: { code: DutyCode; label: string }[] = [
    { code: 'A', label: 'Shift A (Morning)' },
    { code: 'B', label: 'Shift B (Afternoon)' },
    { code: 'C', label: 'Shift C (Night)' },
    { code: 'G', label: 'General Shift' },
    { code: 'Off', label: 'Rest Day' },
  ];

  const getStaffOnDuty = (dutyCode: DutyCode) => {
    return dutyInfo.filter(s => {
       if (dutyCode === 'Off') {
         return s.duty === 'O' || s.duty === 'Off'
       }
       return s.duty === dutyCode;
    })
  };

  if (!isMounted) {
    return null;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {shifts.map((shift) => {
        const staffOnDuty = getStaffOnDuty(shift.code);
        return (
          <Card key={shift.code}>
            <CardHeader>
              <CardTitle className="text-lg">{shift.label}</CardTitle>
            </CardHeader>
            <CardContent>
              {staffOnDuty.length > 0 ? (
                <div className="space-y-2">
                  {staffOnDuty.map((s) => (
                    <div
                      key={s.id}
                      className="flex items-center gap-2 text-sm p-2 rounded-md bg-muted"
                    >
                      {s.category === 'Guard' ? (
                        <Shield className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <User className="h-4 w-4 text-muted-foreground" />
                      )}
                      <span className="font-medium">{s.name}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No staff on duty.
                </p>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

function FullChartView({
  staff,
  chartData,
  days,
  month,
}: {
  staff: DutyStaff[];
  chartData: MonthlyChart;
  days: Date[];
  month: Date;
}) {
  return (
    <div className="w-full overflow-x-auto">
      <Table className="min-w-full">
        <TableHeader>
          <TableRow>
            <TableHead className="sticky left-0 bg-card z-10 w-[200px]">
              Staff
            </TableHead>
            {days.map((day) => (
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
          {staff.map((s) => (
            <TableRow key={s.id}>
              <TableCell className="sticky left-0 bg-card z-10 font-medium whitespace-nowrap">
                <div className="flex items-center gap-2">
                  {s.category === 'Guard' ? (
                    <Shield className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <User className="h-4 w-4 text-muted-foreground" />
                  )}
                  {s.name}
                </div>
              </TableCell>
              {days.map((day) => {
                const dayOfMonth = getDate(day);
                const duty = chartData[s.id]?.duties[dayOfMonth];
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
                          'rounded-md px-2 py-1 text-xs',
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
  );
}

export default function DutyChartPage() {
  const { dutyStaff } = useContext(EventContext);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(startOfMonth(new Date()));
  const [category, setCategory] = useState<'Operator' | 'Guard'>('Operator');
  const [view, setView] = useState<'today' | 'full'>('today');
  const [leaves, setLeaves] = useState<LeaveRecord[]>([]); // Future state for CL management

  const handlePrev = () => {
    if (view === 'today') {
      setCurrentDate((prev) => subDays(prev, 1));
    } else {
      setCurrentMonth((prev) => subMonths(prev, 1));
    }
  };

  const handleNext = () => {
    if (view === 'today') {
      setCurrentDate((prev) => addDays(prev, 1));
    } else {
      setCurrentMonth((prev) => addMonths(prev, 1));
    }
  };

  const handleToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setCurrentMonth(startOfMonth(today));
  };

  const handleViewChange = (newView: 'today' | 'full') => {
    if (newView === 'today') {
      setCurrentDate(new Date());
    }
    // Sync month view with current date when switching
    setCurrentMonth(startOfMonth(currentDate));
    setView(newView);
  };

  const filteredStaff = useMemo(() => dutyStaff.filter((s) => s.category === category), [dutyStaff, category]);

  // Data for views
  const displayDate = view === 'today' ? currentDate : currentMonth;
  const year = getYear(displayDate);
  const monthIndex = getMonth(displayDate);

  const monthlyChartData = useMemo(() => {
    return generateMonthlyChart(filteredStaff, year, monthIndex);
  }, [filteredStaff, year, monthIndex]);
  
  const todaysDutyInfo = useMemo(() => {
    const todayDateStr = format(currentDate, 'yyyy-MM-dd');
    return getTodaysDuty(filteredStaff, todayDateStr, leaves);
  }, [filteredStaff, currentDate, leaves]);

  const daysOfMonth = useMemo(() => eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  }), [currentMonth]);

  return (
    <>
      <Header title="Duty Chart" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card>
          <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle>
                {view === 'today'
                  ? format(currentDate, 'PPP')
                  : format(currentMonth, 'MMMM yyyy')}
              </CardTitle>
              <CardDescription>
                {view === 'today'
                  ? `Showing staff on duty for ${format(currentDate, 'PPP')}.`
                  : 'Full monthly duty roster.'}
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-4">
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
              <Button
                variant="outline"
                onClick={() =>
                  handleViewChange(view === 'today' ? 'full' : 'today')
                }
              >
                {view === 'today' ? (
                  <Calendar className="mr-2 h-4 w-4" />
                ) : (
                  <Eye className="mr-2 h-4 w-4" />
                )}
                {view === 'today' ? 'View Full Chart' : "View Today's Duty"}
              </Button>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={handlePrev}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  onClick={handleToday}
                  disabled={view === 'today' && isToday(currentDate)}
                >
                  Today
                </Button>
                <Button variant="outline" size="icon" onClick={handleNext}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {view === 'today' ? (
              <TodaysDutyView dutyInfo={todaysDutyInfo} />
            ) : (
              <FullChartView
                staff={filteredStaff}
                chartData={monthlyChartData}
                days={daysOfMonth}
                month={currentMonth}
              />
            )}
          </CardContent>
        </Card>
      </main>
    </>
  );
}
