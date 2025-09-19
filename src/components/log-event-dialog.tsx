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
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { mockFeeders } from '@/lib/data';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { ArrowRight, ArrowLeft } from 'lucide-react';

type Step = 'feeder' | 'type' | 'faultDetails' | 'shutdownDetails';
type EventType = 'Fault' | 'Planned Shutdown';

export function LogEventDialog({ children }: { children: ReactNode }) {
  const [step, setStep] = useState<Step>('feeder');
  const [selectedFeeders, setSelectedFeeders] = useState<string[]>([]);
  const [eventType, setEventType] = useState<EventType | null>(null);

  const feeders132kV = mockFeeders.filter((f) => f.voltage === '132kV');
  const feeders33kV = mockFeeders.filter((f) => f.voltage === '33kV');

  const handleFeederToggle = (feederId: string) => {
    setSelectedFeeders((prev) =>
      prev.includes(feederId)
        ? prev.filter((id) => id !== feederId)
        : [...prev, feederId]
    );
  };

  const reset = () => {
    setStep('feeder');
    setSelectedFeeders([]);
    setEventType(null);
  }

  const renderFeederSelection = () => (
    <>
      <DialogHeader>
        <DialogTitle>Step 1: Select Feeders</DialogTitle>
        <DialogDescription>
          Choose one or more feeders involved in the event.
        </DialogDescription>
      </DialogHeader>
      <div className="py-4">
        <Accordion type="multiple" defaultValue={['132kv', '33kv']}>
          <AccordionItem value="132kv">
            <AccordionTrigger>132kV Feeders</AccordionTrigger>
            <AccordionContent className="grid grid-cols-2 gap-2">
              {feeders132kV.map((feeder) => (
                <div key={feeder.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={feeder.id}
                    onCheckedChange={() => handleFeederToggle(feeder.id)}
                    checked={selectedFeeders.includes(feeder.id)}
                  />
                  <Label htmlFor={feeder.id}>{feeder.name}</Label>
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="33kv">
            <AccordionTrigger>33kV Feeders</AccordionTrigger>
            <AccordionContent className="grid grid-cols-2 gap-2">
              {feeders33kV.map((feeder) => (
                <div key={feeder.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={feeder.id}
                    onCheckedChange={() => handleFeederToggle(feeder.id)}
                    checked={selectedFeeders.includes(feeder.id)}
                  />
                  <Label htmlFor={feeder.id}>{feeder.name}</Label>
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <DialogFooter>
        <Button
          onClick={() => setStep('type')}
          disabled={selectedFeeders.length === 0}
        >
          Next <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </DialogFooter>
    </>
  );

  const renderEventTypeSelection = () => (
    <>
      <DialogHeader>
        <DialogTitle>Step 2: Select Event Type</DialogTitle>
        <DialogDescription>
          Is this a fault or a planned shutdown?
        </DialogDescription>
      </DialogHeader>
      <div className="py-4">
        <RadioGroup onValueChange={(value) => setEventType(value as EventType)}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="Fault" id="fault" />
            <Label htmlFor="fault">Fault</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="Planned Shutdown" id="shutdown" />
            <Label htmlFor="shutdown">Planned Shutdown</Label>
          </div>
        </RadioGroup>
      </div>
      <DialogFooter className="justify-between">
        <Button variant="outline" onClick={() => setStep('feeder')}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Button
          onClick={() => {
            if (eventType === 'Fault') setStep('faultDetails');
            if (eventType === 'Planned Shutdown') setStep('shutdownDetails');
          }}
          disabled={!eventType}
        >
          Next <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </DialogFooter>
    </>
  );

  const renderFaultDetails = () => (
    <>
      <DialogHeader>
        <DialogTitle>Step 3: Log Fault Details</DialogTitle>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="fault-type" className="text-right">
            Fault Type
          </Label>
          <Select>
            <SelectTrigger className="col-span-3">
              <SelectValue placeholder="Select fault type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="oc">Over-Current</SelectItem>
              <SelectItem value="ef">Earth-Fault</SelectItem>
              <SelectItem value="ov">Over-Voltage</SelectItem>
              <SelectItem value="uv">Under-Voltage</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label className="text-right">Phase(s)</Label>
          <div className="col-span-3 flex gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox id="phase-a" />
              <Label htmlFor="phase-a">A</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="phase-b" />
              <Label htmlFor="phase-b">B</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="phase-c" />
              <Label htmlFor="phase-c">C</Label>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="current-ia" className="text-right">
            Ia (Amps)
          </Label>
          <Input id="current-ia" type="number" className="col-span-3" />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="current-ib" className="text-right">
            Ib (Amps)
          </Label>
          <Input id="current-ib" type="number" className="col-span-3" />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="current-ic" className="text-right">
            Ic (Amps)
          </Label>
          <Input id="current-ic" type="number" className="col-span-3" />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="remarks" className="text-right">
            Remarks
          </Label>
          <Textarea id="remarks" className="col-span-3" />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="attachments" className="text-right">
            Attachments
          </Label>
          <Input id="attachments" type="file" className="col-span-3" />
        </div>
      </div>
      <DialogFooter className="justify-between">
        <Button variant="outline" onClick={() => setStep('type')}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <DialogClose asChild>
          <Button onClick={reset}>Submit Fault Log</Button>
        </DialogClose>
      </DialogFooter>
    </>
  );

  const renderShutdownDetails = () => (
    <>
      <DialogHeader>
        <DialogTitle>Step 3: Log Shutdown Details</DialogTitle>
      </DialogHeader>
      <div className="py-4">
        <RadioGroup>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="hand-tripped" id="hand-tripped" />
            <Label htmlFor="hand-tripped">Hand Tripped</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="lc" id="lc" />
            <Label htmlFor="lc">L/C (Line Clear)</Label>
          </div>
        </RadioGroup>
      </div>
      <DialogFooter className="justify-between">
        <Button variant="outline" onClick={() => setStep('type')}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <DialogClose asChild>
          <Button onClick={reset}>Submit Shutdown Log</Button>
        </DialogClose>
      </DialogFooter>
    </>
  );

  return (
    <Dialog onOpenChange={(open) => !open && reset()}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        {step === 'feeder' && renderFeederSelection()}
        {step === 'type' && renderEventTypeSelection()}
        {step === 'faultDetails' && renderFaultDetails()}
        {step === 'shutdownDetails' && renderShutdownDetails()}
      </DialogContent>
    </Dialog>
  );
}
