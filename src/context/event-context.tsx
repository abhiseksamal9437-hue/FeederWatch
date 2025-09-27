
'use client';
import { createContext, useState, type ReactNode, useEffect, useMemo, useCallback } from 'react';
import { mockEvents, mockFeeders, mockDutyStaff } from '@/lib/data';
import type { EventLog, Feeder, DutyStaff } from '@/lib/types';

type EventContextType = {
  events: EventLog[];
  feeders: Feeder[];
  dutyStaff: DutyStaff[];
  addEvent: (event: EventLog) => void;
  updateEventStatus: (eventId: string, status: 'Active' | 'Restored') => void;
  deleteEvent: (eventId: string) => void;
  addFeeder: (feeder: Feeder) => void;
  updateFeeder: (feeder: Feeder) => void;
  deleteFeeder: (feederId: string) => void;
  addStaff: (staff: DutyStaff) => void;
  updateStaff: (staff: DutyStaff) => void;
  deleteStaff: (staffId: string) => void;
  getFeederName: (id: string) => string;
};

export const EventContext = createContext<EventContextType>({
  events: [],
  feeders: [],
  dutyStaff: [],
  addEvent: () => {},
  updateEventStatus: () => {},
  deleteEvent: () => {},
  addFeeder: () => {},
  updateFeeder: () => {},
  deleteFeeder: () => {},
  addStaff: () => {},
  updateStaff: () => {},
  deleteStaff: () => {},
  getFeederName: () => 'Unknown Feeder',
});

const isBrowser = typeof window !== 'undefined';

const getInitialState = <T,>(key: string, fallback: T): T => {
  if (!isBrowser) return fallback;
  try {
    const storedValue = localStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : fallback;
  } catch (error) {
    console.error(`Error reading from localStorage key “${key}”:`, error);
    return fallback;
  }
};

export function EventProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<EventLog[]>(() => getInitialState('events', mockEvents));
  const [feeders, setFeeders] = useState<Feeder[]>(() => getInitialState('feeders', mockFeeders));
  const [dutyStaff, setDutyStaff] = useState<DutyStaff[]>(() => getInitialState('dutyStaff', mockDutyStaff));

  useEffect(() => {
    if(isBrowser) localStorage.setItem('events', JSON.stringify(events));
  }, [events]);
  
  useEffect(() => {
    if(isBrowser) localStorage.setItem('feeders', JSON.stringify(feeders));
  }, [feeders]);

  useEffect(() => {
    if(isBrowser) localStorage.setItem('dutyStaff', JSON.stringify(dutyStaff));
  }, [dutyStaff]);

  const feederMap = useMemo(() => {
    const map = new Map<string, string>();
    feeders.forEach(feeder => {
      map.set(feeder.id, feeder.name);
    });
    return map;
  }, [feeders]);

  const getFeederName = useCallback((id: string) => {
    return feederMap.get(id) || 'Unknown Feeder';
  }, [feederMap]);


  const addEvent = (event: EventLog) => {
    setEvents(prevEvents => [event, ...prevEvents]);
  };

  const updateEventStatus = (eventId: string, status: 'Active' | 'Restored') => {
    setEvents(prevEvents =>
      prevEvents.map(event => {
        if (event.id === eventId) {
          const updatedEvent = { ...event, status };
          if (status === 'Restored' && !updatedEvent.chargeTime) {
            updatedEvent.chargeTime = new Date().toISOString();
          }
          return updatedEvent;
        }
        return event;
      })
    );
  };

  const deleteEvent = (eventId: string) => {
    setEvents(prevEvents => prevEvents.filter(event => event.id !== eventId));
  };
  
  const addFeeder = (feeder: Feeder) => {
    setFeeders(prev => [...prev, feeder]);
  };
  
  const updateFeeder = (updatedFeeder: Feeder) => {
    setFeeders(prev => prev.map(f => f.id === updatedFeeder.id ? updatedFeeder : f));
  };

  const deleteFeeder = (feederId: string) => {
    setFeeders(prev => prev.filter(f => f.id !== feederId));
  };

  const addStaff = (staff: DutyStaff) => {
    setDutyStaff(prev => [...prev, staff]);
  }

  const updateStaff = (updatedStaff: DutyStaff) => {
    setDutyStaff(prev => prev.map(s => s.id === updatedStaff.id ? updatedStaff : s));
  }

  const deleteStaff = (staffId: string) => {
    setDutyStaff(prev => prev.filter(s => s.id !== staffId));
  }


  return (
    <EventContext.Provider value={{ events, feeders, dutyStaff, addEvent, updateEventStatus, deleteEvent, addFeeder, updateFeeder, deleteFeeder, addStaff, updateStaff, deleteStaff, getFeederName }}>
      {children}
    </EventContext.Provider>
  );
}
