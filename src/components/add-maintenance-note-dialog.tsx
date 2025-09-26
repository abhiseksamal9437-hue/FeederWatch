'use client';

import { useState, type ReactNode } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import type { MaintenanceNote, EquipmentType } from '@/lib/types';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { CalendarIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Calendar } from './ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

const equipmentTypes = [
  'Transformer',
  'Switchgear',
  'Battery',
  'ACDB/DCDB',
  'Yard',
];

interface AddMaintenanceNoteDialogProps {
  children: ReactNode;
  onAddNote: (note: Omit<MaintenanceNote, 'id' | 'status'>) => void;
}

export function AddMaintenanceNoteDialog({
  children,
  onAddNote,
}: AddMaintenanceNoteDialogProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [equipmentType, setEquipmentType] = useState<EquipmentType | undefined>(undefined);
  const [plannedDate, setPlannedDate] = useState<Date | undefined>(new Date());
  const [priority, setPriority] = useState<MaintenanceNote['priority']>('Normal');

  const reset = () => {
    setTitle('');
    setDescription('');
    setEquipmentType(undefined);
    setPlannedDate(new Date());
    setPriority('Normal');
  };

  const handleSubmit = () => {
    if (!title || !description || !plannedDate) return;

    const newNote: Omit<MaintenanceNote, 'id' | 'status'> = {
      title,
      description,
      equipmentType,
      plannedDate: plannedDate.toISOString(),
      priority,
    };
    onAddNote(newNote);
    reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => { setOpen(isOpen); if (!isOpen) reset(); }}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Maintenance Note</DialogTitle>
          <DialogDescription>
            Create a new note for planned work or reminders.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Title
            </Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="col-span-3" placeholder="e.g., Replace defective insulator"/>
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="description" className="text-right pt-2">
              Description
            </Label>
            <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="col-span-3" placeholder="Add more details..."/>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="equipmentType" className="text-right">
              Equipment
            </Label>
            <Select onValueChange={(v) => setEquipmentType(v as EquipmentType)}>
                <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select equipment (optional)" />
                </SelectTrigger>
                <SelectContent>
                    {equipmentTypes.map(type => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="plannedDate" className="text-right">
              Planned Date
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "col-span-3 justify-start text-left font-normal",
                    !plannedDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {plannedDate ? format(plannedDate, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={plannedDate}
                  onSelect={setPlannedDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Priority</Label>
            <RadioGroup
              defaultValue="Normal"
              className="col-span-3 flex gap-4"
              onValueChange={(v) => setPriority(v as MaintenanceNote['priority'])}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Normal" id="p-normal" />
                <Label htmlFor="p-normal">Normal</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Critical" id="p-critical" />
                <Label htmlFor="p-critical">Critical</Label>
              </div>
            </RadioGroup>
          </div>
        </div>
        <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit}>Save Note</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
