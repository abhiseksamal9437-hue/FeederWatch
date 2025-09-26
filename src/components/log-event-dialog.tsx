'use client';

import { useState, type ReactNode, useContext } from 'react';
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
import { EventContext } from '@/context/event-context';
import type { FaultEvent, ShutdownEvent } from '@/lib/types';
import { mockFeeders } from '@/lib/data';

type Step = 'feeder' | 'type' | 'faultDetails' | 'shutdownDetails';
type EventType = 'Fault' | 'Planned Shutdown';
type Voltage = '33kV' | '132kV';

const feeders33kV = mockFeeders.filter(f => f.voltage === '33kV');
const feeders132kV = mockFeeders.filter(f => f.voltage === '132kV');


export function LogEventDialog({ children }: { children: ReactNode }) {
  const { addEvent } = useContext(EventContext);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>('feeder');
  const [selectedFeederId, setSelectedFeederId] = useState<string | null>(null);
  const [selectedVoltage, setSelectedVoltage] = useState<Voltage | null>(null);
  const [eventType, setEventType] = useState<EventType | null>(null);

  // Form state
  const [faultType, setFaultType] = useState<FaultEvent['faultType'] | ''>('');
  const [phases, setPhases] = useState<FaultEvent['affectedPhases']>([]);
  const [currents, setCurrents] = useState({ ia: '', ib: '', ic: '' });
  const [remarks, setRemarks] = useState('');
  const [shutdownType, setShutdownType] = useState<ShutdownEvent['shutdownType'] | ''>('');


  const getFeederName = (id: string | null) => {
    if (!id) return '';
    return mockFeeders.find(f => f.id === id)?.name || 'Unknown';
  }
  const getFeederVoltage = (id: string | null) => {
    if (!id) return null;
    return mockFeeders.find(f => f.id === id)?.voltage || null;
  }

  const handleFeederClick = (feederId: string) => {
    setSelectedFeederId(feederId);
    setStep('type');
  };

  const handlePhaseChange = (phase: 'A' | 'B' | 'C', checked: boolean) => {
    setPhases(prev => {
      if (checked) {
        return [...prev, phase];
      } else {
        return prev.filter(p => p !== phase);
      }
    });
  };

  const reset = () => {
    setStep('feeder');
    setSelectedFeederId(null);
    setSelectedVoltage(null);
    setEventType(null);
    setFaultType('');
    setPhases([]);
    setCurrents({ ia: '', ib: '', ic: '' });
    setRemarks('');
    setShutdownType('');
  };

  const handleSubmitFault = () => {
    if (!selectedFeederId || !faultType) return;
    const newEvent: FaultEvent = {
      id: `evt_${Date.now()}`,
      eventGroupId: `grp_${Date.now()}`,
      feederIds: [selectedFeederId],
      timestamp: new Date().toISOString(),
      status: 'Active',
      type: 'Fault',
      faultType: faultType,
      affectedPhases: phases,
      currentIa: parseFloat(currents.ia) || 0,
      currentIb: parseFloat(currents.ib) || 0,
      currentIc: parseFloat(currents.ic) || 0,
      remarks: remarks,
    };
    addEvent(newEvent);
    reset();
    setOpen(false);
  }

  const handleSubmitShutdown = () => {
    if (!selectedFeederId || !shutdownType) return;
    const newEvent: ShutdownEvent = {
        id: `evt_${Date.now()}`,
        eventGroupId: `grp_${Date.now()}`,
        feederIds: [selectedFeederId],
        timestamp: new Date().toISOString(),
        status: 'Active',
        type: 'Planned Shutdown',
        shutdownType: shutdownType
    };
    addEvent(newEvent);
    reset();
    setOpen(false);
  }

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
                    key={feeder.id}
                    variant="outline"
                    onClick={() => handleFeederClick(feeder.id)}
                  >
                    {feeder.name}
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
          <span className="font-semibold">{getFeederName(selectedFeederId)}</span>?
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

  const renderFaultDetails = () => {
    const voltage = getFeederVoltage(selectedFeederId);
    const commonFaultTypes: FaultEvent['faultType'][] = ['Over-Current', 'Earth-Fault', 'O/c and e/f'];
    const highVoltageFaultTypes: FaultEvent['faultType'][] = ['A/R operated on your side', 'A/R operated on their side', 'Differential operated'];
    const lowVoltageFaultTypes: FaultEvent['faultType'][] = ['Over-Voltage', 'Under-Voltage'];

    const faultOptions = voltage === '132kV' 
      ? [...commonFaultTypes, ...highVoltageFaultTypes]
      : [...commonFaultTypes, ...lowVoltageFaultTypes];
    
    return (
    <>
      <DialogHeader>
        <DialogTitle>Step 3: Log Fault Details</DialogTitle>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="fault-type" className="text-right">
            Fault Type
          </Label>
          <Select onValueChange={(v) => setFaultType(v as FaultEvent['faultType'])} value={faultType}>
            <SelectTrigger className="col-span-3">
              <SelectValue placeholder="Select fault type" />
            </SelectTrigger>
            <SelectContent>
              {faultOptions.map(type => (
                <SelectItem key={type} value={type}>{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label className="text-right">Phase(s)</Label>
          <div className="col-span-3 flex gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox id="phase-a" onCheckedChange={(c) => handlePhaseChange('A', !!c)} />
              <Label htmlFor="phase-a">A</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="phase-b" onCheckedChange={(c) => handlePhaseChange('B', !!c)}/>
              <Label htmlFor="phase-b">B</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="phase-c" onCheckedChange={(c) => handlePhaseChange('C', !!c)}/>
              <Label htmlFor="phase-c">C</Label>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="current-ia" className="text-right">
            Ia (Amps)
          </Label>
          <Input id="current-ia" type="number" className="col-span-3" value={currents.ia} onChange={e => setCurrents(p => ({...p, ia: e.target.value}))}/>
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="current-ib" className="text-right">
            Ib (Amps)
          </Label>
          <Input id="current-ib" type="number" className="col-span-3" value={currents.ib} onChange={e => setCurrents(p => ({...p, ib: e.target.value}))}/>
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="current-ic" className="text-right">
            Ic (Amps)
          </Label>
          <Input id="current-ic" type="number" className="col-span-3" value={currents.ic} onChange={e => setCurrents(p => ({...p, ic: e.target.value}))}/>
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="remarks" className="text-right">
            Remarks
          </Label>
          <Textarea id="remarks" className="col-span-3" value={remarks} onChange={e => setRemarks(e.target.value)} />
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
        <Button onClick={handleSubmitFault}>Submit Fault Log</Button>
      </DialogFooter>
    </>
  )};

  const renderShutdownDetails = () => (
    <>
      <DialogHeader>
        <DialogTitle>Step 3: Log Shutdown Details</DialogTitle>
      </DialogHeader>
      <div className="py-4">
        <RadioGroup onValueChange={(v) => setShutdownType(v as ShutdownEvent['shutdownType'])} value={shutdownType}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="Hand Tripped" id="hand-tripped" />
            <Label htmlFor="hand-tripped">Hand Tripped</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="L/C" id="lc" />
            <Label htmlFor="lc">L/C (Line Clear)</Label>
          </div>
        </RadioGroup>
      </div>
      <DialogFooter className="justify-between">
        <Button variant="outline" onClick={() => setStep('type')}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Button onClick={handleSubmitShutdown}>Submit Shutdown Log</Button>
      </DialogFooter>
    </>
  );

  return (
    <Dialog open={open} onOpenChange={(open) => { setOpen(open); if (!open) reset(); }}>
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
