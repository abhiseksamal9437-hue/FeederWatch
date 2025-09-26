
'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';

import { Header } from '@/components/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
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
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useContext, useState } from 'react';
import { EventContext } from '@/context/event-context';
import type { Feeder, DutyStaff, StaffCategory } from '@/lib/types';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

function ThemeSettings() {
  const { setTheme } = useTheme();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Theme</CardTitle>
        <CardDescription>
          Select the theme for the application.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex gap-4">
        <Button variant="outline" onClick={() => setTheme('light')}>
          Light
        </Button>
        <Button variant="outline" onClick={() => setTheme('dark')}>
          Dark
        </Button>
        <Button variant="outline" onClick={() => setTheme('system')}>
          System
        </Button>
      </CardContent>
    </Card>
  );
}

function FeederManager() {
  const { feeders, addFeeder, updateFeeder, deleteFeeder } =
    useContext(EventContext);
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [currentFeeder, setCurrentFeeder] = useState<Feeder | null>(null);
  const [feederToDelete, setFeederToDelete] = useState<Feeder | null>(null);

  const openDialog = (feeder: Feeder | null) => {
    setCurrentFeeder(feeder);
    setIsDialogOpen(true);
  };

  const openDeleteAlert = (feeder: Feeder) => {
    setFeederToDelete(feeder);
    setIsAlertOpen(true);
  };

  const handleSaveFeeder = (formData: FormData) => {
    const name = formData.get('name') as string;
    const voltage = formData.get('voltage') as '33kV' | '132kV';

    if (!name || !voltage) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Feeder name and voltage are required.',
      });
      return;
    }

    if (currentFeeder) {
      updateFeeder({ ...currentFeeder, name, voltage });
      toast({ title: 'Feeder Updated', description: `Updated ${name}.` });
    } else {
      addFeeder({ id: `f_${Date.now()}`, name, voltage });
      toast({ title: 'Feeder Added', description: `Added ${name}.` });
    }
    setIsDialogOpen(false);
    setCurrentFeeder(null);
  };

  const handleDeleteConfirm = () => {
    if (feederToDelete) {
      deleteFeeder(feederToDelete.id);
      toast({
        title: 'Feeder Deleted',
        description: `Removed ${feederToDelete.name}.`,
      });
      setIsAlertOpen(false);
      setFeederToDelete(null);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Feeder Management</CardTitle>
            <CardDescription>
              Add, edit, or remove feeder information.
            </CardDescription>
          </div>
          <Button onClick={() => openDialog(null)}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Feeder
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Voltage</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {feeders
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((feeder) => (
                <TableRow key={feeder.id}>
                  <TableCell className="font-medium">{feeder.name}</TableCell>
                  <TableCell>{feeder.voltage}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openDialog(feeder)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="ml-2 text-destructive"
                      onClick={() => openDeleteAlert(feeder)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </CardContent>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {currentFeeder ? 'Edit Feeder' : 'Add New Feeder'}
            </DialogTitle>
          </DialogHeader>
          <form action={handleSaveFeeder} className="space-y-4">
            <div>
              <Label htmlFor="name">Feeder Name</Label>
              <Input
                id="name"
                name="name"
                defaultValue={currentFeeder?.name}
                required
              />
            </div>
            <div>
              <Label htmlFor="voltage">Voltage Level</Label>
              <Select
                name="voltage"
                defaultValue={currentFeeder?.voltage}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select voltage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="33kV">33kV</SelectItem>
                  <SelectItem value="132kV">132kV</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {currentFeeder ? 'Save Changes' : 'Add Feeder'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the feeder: <strong>{feederToDelete?.name}</strong>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}

function StaffManager() {
  const { dutyStaff, addStaff, updateStaff, deleteStaff } = useContext(EventContext);
  const { toast } = useToast();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [currentStaff, setCurrentStaff] = useState<DutyStaff | null>(null);
  const [staffToDelete, setStaffToDelete] = useState<DutyStaff | null>(null);
  const [activeTab, setActiveTab] = useState<StaffCategory>('Operator');

  const openDialog = (staff: DutyStaff | null) => {
    setCurrentStaff(staff);
    setIsDialogOpen(true);
  };

  const openDeleteAlert = (staff: DutyStaff) => {
    setStaffToDelete(staff);
    setIsAlertOpen(true);
  };

  const handleSaveStaff = (formData: FormData) => {
    const name = formData.get('name') as string;
    const pattern = (formData.get('pattern') as string).split(',').map(s => s.trim());
    const patternStartDate = formData.get('patternStartDate') as string;

    if (!name || !pattern || pattern.length !== 7 || !patternStartDate) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'All fields are required. Pattern must be 7 comma-separated values.',
      });
      return;
    }
    
    // Validate date format YYYY-MM-DD
    if (!/^\d{4}-\d{2}-\d{2}$/.test(patternStartDate)) {
       toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please use YYYY-MM-DD format for the start date.',
      });
      return;
    }


    if (currentStaff) {
      updateStaff({ ...currentStaff, name, pattern: pattern as DutyStaff['pattern'], patternStartDate });
      toast({ title: 'Staff Updated', description: `Updated ${name}.` });
    } else {
      addStaff({
        id: `${activeTab.toLowerCase().slice(0,2)}_${Date.now()}`,
        name,
        pattern: pattern as DutyStaff['pattern'],
        category: activeTab,
        patternStartDate: patternStartDate,
        initialPatternIndex: 0,
      });
      toast({ title: 'Staff Added', description: `Added ${name}.` });
    }
    setIsDialogOpen(false);
    setCurrentStaff(null);
  };

  const handleDeleteConfirm = () => {
    if (staffToDelete) {
      deleteStaff(staffToDelete.id);
      toast({
        title: 'Staff Deleted',
        description: `Removed ${staffToDelete.name}.`,
      });
      setIsAlertOpen(false);
      setStaffToDelete(null);
    }
  };

  const renderTable = (category: StaffCategory) => {
    const staffList = dutyStaff.filter(s => s.category === category).sort((a, b) => a.name.localeCompare(b.name));
    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Weekly Pattern</TableHead>
            <TableHead>Pattern Start Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {staffList.map((staff) => (
            <TableRow key={staff.id}>
              <TableCell className="font-medium">{staff.name}</TableCell>
              <TableCell className='font-mono text-xs'>{staff.pattern.join(', ')}</TableCell>
              <TableCell className='font-mono text-xs'>{staff.patternStartDate}</TableCell>
              <TableCell className="text-right">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openDialog(staff)}
                >
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-2 text-destructive"
                  onClick={() => openDeleteAlert(staff)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Staff Management</CardTitle>
            <CardDescription>
              Add, edit, or remove staff and their duty patterns.
            </CardDescription>
          </div>
          <Button onClick={() => openDialog(null)}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Staff
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as StaffCategory)}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="Operator">Operators</TabsTrigger>
            <TabsTrigger value="Guard">Guards</TabsTrigger>
          </TabsList>
          <TabsContent value="Operator" className='mt-4'>
            {renderTable('Operator')}
          </TabsContent>
          <TabsContent value="Guard" className='mt-4'>
            {renderTable('Guard')}
          </TabsContent>
        </Tabs>
      </CardContent>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {currentStaff ? 'Edit Staff' : `Add New ${activeTab}`}
            </DialogTitle>
          </DialogHeader>
          <form action={handleSaveStaff} className="space-y-4">
            <div>
              <Label htmlFor="name">Staff Name</Label>
              <Input
                id="name"
                name="name"
                defaultValue={currentStaff?.name}
                required
              />
            </div>
            <div>
              <Label htmlFor="pattern">Weekly Pattern</Label>
              <Input
                id="pattern"
                name="pattern"
                defaultValue={currentStaff?.pattern.join(', ')}
                placeholder='e.g., A, A, B, B, C, C, Off'
                required
              />
              <p className="text-xs text-muted-foreground mt-1">Enter 7 comma-separated duty codes.</p>
            </div>
             <div>
              <Label htmlFor="patternStartDate">Pattern Start Date</Label>
              <Input
                id="patternStartDate"
                name="patternStartDate"
                defaultValue={currentStaff?.patternStartDate}
                placeholder='YYYY-MM-DD'
                required
              />
              <p className="text-xs text-muted-foreground mt-1">The date the pattern begins (e.g., 2025-09-01).</p>
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {currentStaff ? 'Save Changes' : 'Add Staff'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the staff member: <strong>{staffToDelete?.name}</strong>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}


export default function EditorPage() {
  return (
    <>
      <Header title="Editor" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="space-y-8">
          <ThemeSettings />
          <FeederManager />
          <StaffManager />
        </div>
      </main>
    </>
  );
}

    