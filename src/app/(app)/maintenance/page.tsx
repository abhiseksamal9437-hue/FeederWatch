'use client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Header } from '@/components/header';
import {
  mockMaintenanceNotes,
  mockMaintenanceTasks,
} from '@/lib/maintenance-data';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Bell, FilePlus } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { useState } from 'react';
import type { MaintenanceTask, MaintenanceNote, EquipmentType } from '@/lib/types';
import { ClientTimestamp } from '@/components/client-timestamp';
import { AddMaintenanceNoteDialog } from '@/components/add-maintenance-note-dialog';

const equipmentTypes = [
  'Transformer',
  'Switchgear',
  'Battery',
  'ACDB/DCDB',
  'Yard',
];

function MaintenanceTaskCard({ task }: { task: MaintenanceTask }) {
  return (
    <div className="flex items-center gap-4 rounded-lg border p-3">
      <Checkbox id={`task-${task.id}`} />
      <div className="flex-1">
        <Label htmlFor={`task-${task.id}`} className="font-medium">
          {task.title}
        </Label>
        <div className="text-sm text-muted-foreground flex items-center gap-2">
          <Badge variant="secondary">{task.equipmentType}</Badge>
          <Badge variant="outline">{task.frequency}</Badge>
        </div>
      </div>
      <Button variant="ghost" size="icon">
        <Bell className="h-4 w-4" />
      </Button>
    </div>
  );
}

function MaintenanceNoteCard({ note }: { note: MaintenanceNote }) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border p-4">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold">{note.title}</h3>
          <div className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
            {note.equipmentType && (
              <Badge variant="secondary">{note.equipmentType}</Badge>
            )}
            <Badge
              variant={note.priority === 'Critical' ? 'destructive' : 'outline'}
            >
              {note.priority}
            </Badge>
          </div>
        </div>
        <ClientTimestamp timestamp={note.plannedDate} />
      </div>
      <p className="text-sm text-muted-foreground">{note.description}</p>
    </div>
  );
}

function MaintenanceTasks() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [equipmentFilter, setEquipmentFilter] = useState<EquipmentType | 'all'>('all');

  const filteredTasks =
    equipmentFilter === 'all'
      ? mockMaintenanceTasks
      : mockMaintenanceTasks.filter(
          (task) => task.equipmentType === equipmentFilter
        );

  const dailyTasks = filteredTasks.filter((t) => t.frequency === 'Daily');
  const weeklyTasks = filteredTasks.filter((t) => t.frequency === 'Weekly');
  const monthlyTasks = filteredTasks.filter((t) => t.frequency === 'Monthly');

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-[1fr_380px]">
      <Card>
        <CardHeader>
          <CardTitle>Scheduled Tasks</CardTitle>
          <CardDescription>
            Tasks automatically generated from the O&M manual.
          </CardDescription>
          <div className="pt-2">
            <Select
              value={equipmentFilter}
              onValueChange={(value) =>
                setEquipmentFilter(value as EquipmentType | 'all')
              }
            >
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter by equipment..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Equipment</SelectItem>
                {equipmentTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {dailyTasks.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Daily</h3>
              <div className="space-y-2">
                {dailyTasks.map((task) => (
                  <MaintenanceTaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          )}
          {weeklyTasks.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Weekly</h3>
              <div className="space-y-2">
                {weeklyTasks.map((task) => (
                  <MaintenanceTaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          )}
          {monthlyTasks.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Monthly</h3>
              <div className="space-y-2">
                {monthlyTasks.map((task) => (
                  <MaintenanceTaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          )}
           {filteredTasks.length === 0 && (
             <p className="text-muted-foreground text-sm text-center py-4">No tasks match the current filter.</p>
           )}
        </CardContent>
      </Card>
      <div className="space-y-6">
        <Card>
          <CardContent className="p-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="p-0"
              classNames={{
                root: 'w-full',
                month: 'w-full',
                table: 'w-full',
                head_row: 'w-full',
              }}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MaintenanceNotes() {
  const [notes, setNotes] = useState<MaintenanceNote[]>(mockMaintenanceNotes);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const addNote = (newNote: Omit<MaintenanceNote, 'id' | 'status'>) => {
    const noteToAdd: MaintenanceNote = {
      ...newNote,
      id: `mnote_${Date.now()}`,
      status: 'Pending',
    };
    setNotes((prev) => [noteToAdd, ...prev]);
  };

  const upcomingNotes = notes
    .filter((n) => new Date(n.plannedDate) >= today)
    .sort((a, b) => new Date(a.plannedDate).getTime() - new Date(b.plannedDate).getTime());

  const pastNotes = notes
    .filter((n) => new Date(n.plannedDate) < today)
    .sort((a, b) => new Date(b.plannedDate).getTime() - new Date(a.plannedDate).getTime());


  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Notes & Planned Work</CardTitle>
            <CardDescription>
              User-created maintenance notes and reminders.
            </CardDescription>
          </div>
          <AddMaintenanceNoteDialog onAddNote={addNote}>
            <Button>
              <FilePlus className="mr-2 h-4 w-4" /> Add Note
            </Button>
          </AddMaintenanceNoteDialog>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-4">Upcoming</h3>
          <div className="space-y-4">
            {upcomingNotes.length > 0 ? (
              upcomingNotes.map((note) => (
                <MaintenanceNoteCard key={note.id} note={note} />
              ))
            ) : (
              <p className="text-muted-foreground text-sm">
                No upcoming planned work.
              </p>
            )}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Past</h3>
          <div className="space-y-4">
            {pastNotes.length > 0 ? (
              pastNotes.map((note) => (
                <MaintenanceNoteCard key={note.id} note={note} />
              ))
            ) : (
              <p className="text-muted-foreground text-sm">
                No past planned work.
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function MaintenancePage() {
  return (
    <>
      <Header title="Maintenance" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Tabs defaultValue="tasks">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
            <TabsTrigger value="notes">Notes / Planned Work</TabsTrigger>
          </TabsList>
          <TabsContent value="tasks" className="mt-4">
            <MaintenanceTasks />
          </TabsContent>
          <TabsContent value="notes" className="mt-4">
            <MaintenanceNotes />
          </TabsContent>
        </Tabs>
      </main>
    </>
  );
}
