
'use client';

import { useContext } from 'react';
import { File, ListFilter } from 'lucide-react';
import { Header } from '@/components/header';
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
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockFeeders } from '@/lib/data';
import type { EventLog } from '@/lib/types';
import { EventContext } from '@/context/event-context';
import { ClientTimestamp } from '@/components/client-timestamp';

const getFeederName = (id: string) =>
  mockFeeders.find((f) => f.id === id)?.name || 'Unknown Feeder';

function EventTableRow({
  event,
  updateEventStatus,
}: {
  event: EventLog;
  updateEventStatus: (eventId: string, status: 'Active' | 'Restored') => void;
}) {
  return (
    <TableRow key={event.id}>
      <TableCell>
        <div className="font-medium">{getFeederName(event.feederIds[0])}</div>
        {event.feederIds.length > 1 && (
          <div className="text-sm text-muted-foreground">
            + {event.feederIds.length - 1} more
          </div>
        )}
      </TableCell>
      <TableCell className="hidden md:table-cell">{event.type}</TableCell>
      <TableCell className="hidden md:table-cell">
        <ClientTimestamp timestamp={event.timestamp} />
      </TableCell>
      <TableCell className="hidden md:table-cell">
        {event.chargeTime ? (
          <ClientTimestamp timestamp={event.chargeTime} />
        ) : (
          'N/A'
        )}
      </TableCell>
      <TableCell>
        <Badge variant={event.status === 'Active' ? 'destructive' : 'secondary'}>
          {event.status}
        </Badge>
      </TableCell>
      <TableCell className="text-right">
        {event.status === 'Active' && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => updateEventStatus(event.id, 'Restored')}
          >
            Mark Restored
          </Button>
        )}
      </TableCell>
    </TableRow>
  );
}

function EventTable({
  events,
  updateEventStatus,
}: {
  events: EventLog[];
  updateEventStatus: (eventId: string, status: 'Active' | 'Restored') => void;
}) {
  if (events.length === 0) {
    return <p className='text-center text-muted-foreground py-8'>No events to display.</p>
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Feeder(s)</TableHead>
          <TableHead className="hidden md:table-cell">Event Type</TableHead>
          <TableHead className="hidden md:table-cell">Trip Time</TableHead>
          <TableHead className="hidden md:table-cell">Charge Time</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {events.map((event) => (
          <EventTableRow
            key={event.id}
            event={event}
            updateEventStatus={updateEventStatus}
          />
        ))}
      </TableBody>
    </Table>
  );
}


export default function FaultsPage() {
  const { events, updateEventStatus } = useContext(EventContext);

  const handleExport = () => {
    const headers = [
      'Feeder(s)',
      'Event Type',
      'Details',
      'Trip Time',
      'Charge Time',
      'Status',
      'Remarks',
    ];
    const csvRows = [headers.join(',')];

    for (const event of events) {
      const feederNames = event.feederIds.map((id) => getFeederName(id)).join('; ');
      const eventType = event.type;
      const subType =
        event.type === 'Fault' ? event.faultType : event.shutdownType;
      const tripTime = new Date(event.timestamp).toLocaleString();
      const chargeTime = event.chargeTime
        ? new Date(event.chargeTime).toLocaleString()
        : 'N/A';
      const status = event.status;
      const remarks =
        event.type === 'Fault' ? (event.remarks || '').replace(/,/g, ';') : 'N/A';

      const row = [
        feederNames,
        eventType,
        String(subType),
        tripTime,
        chargeTime,
        status,
        remarks,
      ];
      csvRows.push(row.map((val) => `"${val}"`).join(','));
    }

    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.href) {
      URL.revokeObjectURL(link.href);
    }
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute('download', 'feederwatch_events.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <Header title="Fault Logs" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Tabs defaultValue="all">
          <div className="flex items-center">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="restored">Restored</TabsTrigger>
            </TabsList>
            <div className="ml-auto flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="h-8 gap-1">
                    <ListFilter className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                      Filter
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Filter by</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuCheckboxItem checked>Fault</DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem>
                    Planned Shutdown
                  </DropdownMenuCheckboxItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button
                size="sm"
                variant="outline"
                className="h-8 gap-1"
                onClick={handleExport}
              >
                <File className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                  Export
                </span>
              </Button>
            </div>
          </div>
          <TabsContent value="all">
            <Card>
              <CardHeader>
                <CardTitle>Event History</CardTitle>
                <CardDescription>
                  A log of all faults and planned shutdowns.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <EventTable events={events} updateEventStatus={updateEventStatus} />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="active">
            <Card>
              <CardHeader>
                <CardTitle>Active Events</CardTitle>
                <CardDescription>
                  A log of all active faults and planned shutdowns.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <EventTable
                  events={events.filter((e) => e.status === 'Active')}
                  updateEventStatus={updateEventStatus}
                />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="restored">
            <Card>
              <CardHeader>
                <CardTitle>Restored Events</CardTitle>
                <CardDescription>
                  A log of all restored faults and planned shutdowns.
                </CardDescription>
                </CardHeader>
              <CardContent>
                <EventTable
                  events={events.filter((e) => e.status === 'Restored')}
                  updateEventStatus={updateEventStatus}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </>
  );
}
