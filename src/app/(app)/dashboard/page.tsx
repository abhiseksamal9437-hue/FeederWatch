
'use client';

import Link from 'next/link';
import {
  ArrowUpRight,
  AlertTriangle,
  Zap,
  CheckCircle,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/header';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { useContext, useMemo } from 'react';
import { EventContext } from '@/context/event-context';
import { subDays, format, eachDayOfInterval } from 'date-fns';

const chartConfig = {
  events: {
    label: "Events",
    color: "hsl(var(--primary))",
  },
}

export default function DashboardPage() {
  const { events, getFeederName } = useContext(EventContext);

  const { activeFaults, totalEvents, restoredEvents, totalFeeders } = useMemo(() => {
    const activeFaults = events.filter((e) => e.status === 'Active').length;
    const totalEvents = events.length;
    const restoredEvents = totalEvents - activeFaults;
    return { activeFaults, totalEvents, restoredEvents, totalFeeders: events.length };
  }, [events]);

  const recentEvents = useMemo(() => events.slice(0, 5), [events]);
  
  const chartData = useMemo(() => {
    const today = new Date();
    const last7Days = eachDayOfInterval({ start: subDays(today, 6), end: today });
    const eventCounts: { [key: string]: number } = {};

    for (const event of events) {
      const eventDate = format(new Date(event.timestamp), 'yyyy-MM-dd');
      eventCounts[eventDate] = (eventCounts[eventDate] || 0) + 1;
    }

    return last7Days.map(day => {
      const dateStr = format(day, 'yyyy-MM-dd');
      return {
        date: dateStr,
        events: eventCounts[dateStr] || 0,
      };
    });
  }, [events]);


  return (
    <>
      <Header title="Dashboard" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Faults</CardTitle>
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeFaults}</div>
              <p className="text-xs text-muted-foreground">Currently unresolved issues</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Events (Month)</CardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalEvents}</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Restored Events (Month)</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{restoredEvents}</div>
              <p className="text-xs text-muted-foreground">98% restoration rate</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Feeders</CardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalFeeders}</div>
              <p className="text-xs text-muted-foreground">3 new feeders added this year</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle>Daily Event Trend</CardTitle>
              <CardDescription>A look at faults and shutdowns over the last 7 days.</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[250px] w-full">
                <BarChart accessibilityLayer data={chartData}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="events" fill="var(--color-events)" radius={4} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center">
              <div className="grid gap-2">
                <CardTitle>Recent Events</CardTitle>
                <CardDescription>
                  The latest 5 faults and shutdowns logged.
                </CardDescription>
              </div>
              <Button asChild size="sm" className="ml-auto gap-1">
                <Link href="/faults">
                  View All
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Feeder</TableHead>
                    <TableHead className="hidden sm:table-cell">Type</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentEvents.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell>
                        <div className="font-medium">{getFeederName(event.feederIds[0])}</div>
                        <div className="hidden text-sm text-muted-foreground md:inline">
                          {event.feederIds.length > 1 ? `+ ${event.feederIds.length - 1} more` : ''}
                        </div>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        {event.type === 'Fault' ? event.faultType : event.shutdownType}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge
                          variant={event.status === 'Active' ? 'destructive' : 'secondary'}
                        >
                          {event.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
