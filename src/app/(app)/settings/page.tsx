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
import type { Feeder } from '@/lib/types';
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
      // Update existing feeder
      updateFeeder({ ...currentFeeder, name, voltage });
      toast({ title: 'Feeder Updated', description: `Updated ${name}.` });
    } else {
      // Add new feeder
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

export default function SettingsPage() {
  return (
    <>
      <Header title="Settings" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="space-y-8">
          <ThemeSettings />
          <FeederManager />
        </div>
      </main>
    </>
  );
}
