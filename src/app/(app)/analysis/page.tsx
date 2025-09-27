'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Header } from '@/components/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { mockFeeders } from '@/lib/data';
import { getAnalysis, getPrediction } from '@/lib/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  AlertCircle,
  CheckCircle2,
  Lightbulb,
  LoaderCircle,
  Thermometer,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';

function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </Button>
  );
}

function AnomalyDetectionForm() {
  const { toast } = useToast();
  const initialState = { success: false };
  const [state, dispatch] = useActionState(getPrediction, initialState);

  useEffect(() => {
    if (state?.error) {
      toast({
        variant: 'destructive',
        title: 'Prediction Failed',
        description: state.error,
      });
    }
  }, [state, toast]);

  return (
    <Card>
      <form action={dispatch}>
        <CardHeader>
          <CardTitle>Trip Prediction</CardTitle>
          <CardDescription>
            Input abnormal current readings to predict potential feeder trips.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="feederId">Feeder</Label>
            <Select name="feederId" required>
              <SelectTrigger>
                <SelectValue placeholder="Select a feeder" />
              </SelectTrigger>
              <SelectContent>
                {mockFeeders.map((feeder) => (
                  <SelectItem key={feeder.id} value={feeder.id}>
                    {feeder.name} ({feeder.voltage})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="currentIa">Current Ia (A)</Label>
              <Input
                name="currentIa"
                id="currentIa"
                type="number"
                step="0.1"
                placeholder="e.g., 250.5"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentIb">Current Ib (A)</Label>
              <Input
                name="currentIb"
                id="currentIb"
                type="number"
                step="0.1"
                placeholder="e.g., 12.1"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentIc">Current Ic (A)</Label>
              <Input
                name="currentIc"
                id="currentIc"
                type="number"
                step="0.1"
                placeholder="e.g., 11.9"
                required
              />
            </div>
          </div>
          {state.success && state.result && (
            <Alert variant={state.result.isAbnormal ? "destructive" : "default"}>
              {state.result.isAbnormal ? (
                <AlertCircle className="h-4 w-4" />
              ) : (
                <CheckCircle2 className="h-4 w-4" />
              )}
              <AlertTitle>
                Prediction Result: {state.result.isAbnormal ? 'Abnormal Reading' : 'Normal Reading'}
              </AlertTitle>
              <AlertDescription className="space-y-2">
                <p>{state.result.alertMessage}</p>
                <div className='pt-2'>
                  <Label className='text-xs'>Trip Probability</Label>
                  <Progress value={state.result.predictedTripProbability * 100} className="h-2 mt-1" />
                  <p className='text-xs font-bold text-right mt-1'>{(state.result.predictedTripProbability * 100).toFixed(0)}%</p>
                </div>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter>
          <SubmitButton>
            <Zap className="mr-2 h-4 w-4" /> Predict Trip
          </SubmitButton>
        </CardFooter>
      </form>
    </Card>
  );
}

function RootCauseAnalysisForm() {
  const { toast } = useToast();
  const initialState = { success: false };
  const [state, dispatch] = useActionState(getAnalysis, initialState);

    useEffect(() => {
    if (state?.error) {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: state.error,
      });
    }
  }, [state, toast]);

  const exampleFaultData = useMemo(() => JSON.stringify([
    {
      "faultType": "Over-Current",
      "affectedPhases": ["A"],
      "currentIa": 550.5, "currentIb": 12.1, "currentIc": 11.9,
      "timestamp": "2024-05-20T10:00:00Z",
      "remarks": "Heavy rain reported in the area."
    },
    {
      "faultType": "Over-Current",
      "affectedPhases": ["A"],
      "currentIa": 545.2, "currentIb": 11.8, "currentIc": 12.0,
      "timestamp": "2024-05-22T14:30:00Z",
      "remarks": "Clear weather conditions."
    }
  ], null, 2), []);

  return (
    <Card>
      <form action={dispatch}>
        <CardHeader>
          <CardTitle>Root Cause Analysis</CardTitle>
          <CardDescription>
            Paste JSON fault data to receive AI-powered root cause suggestions.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="faultData">Fault Data (JSON)</Label>
            <Textarea
              name="faultData"
              id="faultData"
              rows={10}
              placeholder='[{"faultType": "Over-Current", ...}]'
              defaultValue={exampleFaultData}
              className="font-code text-xs"
            />
          </div>
          {state.success && state.result && (
             <Alert>
             <Lightbulb className="h-4 w-4" />
             <AlertTitle>AI-Powered Suggestions</AlertTitle>
             <AlertDescription className="whitespace-pre-wrap">
               {state.result.rootCauseSuggestions}
             </AlertDescription>
           </Alert>
          )}
        </CardContent>
        <CardFooter>
          <SubmitButton>
            <Thermometer className="mr-2 h-4 w-4" /> Analyze Faults
          </SubmitButton>
        </CardFooter>
      </form>
    </Card>
  );
}

export default function AnalysisPage() {
  return (
    <>
      <Header title="AI Analysis" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Tabs defaultValue="anomaly-detection">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="anomaly-detection">
              Anomaly Detection
            </TabsTrigger>
            <TabsTrigger value="root-cause">Root Cause Analysis</TabsTrigger>
          </TabsList>
          <TabsContent value="anomaly-detection" className="mt-4">
            <AnomalyDetectionForm />
          </TabsContent>
          <TabsContent value="root-cause" className="mt-4">
            <RootCauseAnalysisForm />
          </TabsContent>
        </Tabs>
      </main>
    </>
  );
}
