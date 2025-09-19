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
import { Checkbox } from './ui/checkbox';

type Step = 'feeder' | 'type' | 'faultDetails' | 'shutdownDetails';
type EventType = 'Fault' | 'Planned Shutdown';
type Voltage = '33kV' | '132kV';

const feeders33kV = [
  'Medical',
  'Adhanga',
  'SunduriMuhin',
  'Megalift',
  'Bari',
  'Mangalpur',
  'Jajpur Town',
  'Binjharpur',
  '33kv side TRF-3',
  '33kv side TRF-2',
  '33 kv Side TRF-1',
];

const feeders132kV = [
  'Jajpur Road',
  'Bhadrak',
  '132kV TRF-1',
  '132kV TRF-2',
  '132kV TRF-3',
];

export function LogEventDialog({ children }: { children: ReactNode }) {
  const [step, setStep] = useState<Step>('feeder');
  const [selectedFeeder, setSelectedFeeder] = useState<string | null>(null);
  const [selectedVoltage, setSelectedVoltage] = useState<Voltage | null>(null);
  const [eventType, setEventType] = useState<EventType | null>(null);


  const handleFeederClick = (feederName: string) => {
    setSelectedFeeder(feederName);
    setStep('type');
  };

  const reset = () => {
    setStep('feeder');
    setSelectedFeeder(null);
    setSelectedVoltage(null);
    setEventType(null);
  };

  const renderFeederSelection = () => (
    <>
      <DialogHeader>
        <DialogTitle>Step 1: Select Feeder</DialogTitle>
        <DialogDescription>
          Choose the voltage level, then the feeder involved in the event.
        </DialogDescription>
      </DialogHeader>
      <div className="py-4 space-y-4">
        {!selectedVoltage ? (
           <div className="flex justify-center gap-4">
           <Button onClick={() => setSelectedVoltage('33kV')} className="w-32">33kV</Button>
           <Button onClick={() => setSelectedVoltage('132kV')} className="w-32">132kV</Button>
         </div>
        ) : (
          <div>
             <h3 className="mb-4 text-center font-semibold">{selectedVoltage} Feeders</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(selectedVoltage === '33kV' ? feeders33kV : feeders132kV).map(
                (feeder) => (
                  <Button
                    key={feeder}
                    variant="outline"
                    onClick={() => handleFeederClick(feeder)}
                  >
                    {feeder}
                  </Button>
                )
              )}
            </div>
          </div>
        )}
      </div>
      <DialogFooter>
        {selectedVoltage && (
            <Button variant="outline" onClick={() => setSelectedVoltage(null)}>
                 <ArrowLeft className="mr-2 h-4 w-4" /> Back to Voltage Selection
            </Button>
        )}
      </DialogFooter>
    </>
  );

  const renderEventTypeSelection = () => (
    <>
      <DialogHeader>
        <DialogTitle>Step 2: Select Event Type</DialogTitle>
        <DialogDescription>
          Is this a fault or a planned shutdown for{' '}
          <span className="font-semibold">{selectedFeeder}</span>?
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
        <Button variant="outline" onClick={() => {
            setStep('feeder');
            setEventType(null);
        }}>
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
      <DialogContent className="sm:max-w-md">
        {step === 'feeder' && renderFeederSelection()}
        {step === 'type' && renderEventTypeSelection()}
        {step === 'faultDetails' && renderFaultDetails()}
        {step === 'shutdownDetails' && renderShutdownDetails()}
      </DialogContent>
    </Dialog>
  );
}
