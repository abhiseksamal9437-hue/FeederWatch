
'use client';
import { createContext, useState, type ReactNode, useEffect } from 'react';
import { mockEvents, mockFeeders } from '@/lib/data';
import type { EventLog, Feeder } from '@/lib/types';

type EventContextType = {
  events: EventLog[];
  feeders: Feeder[];
  addEvent: (event: EventLog) => void;
  updateEventStatus: (eventId: string, status: 'Active' | 'Restored') => void;
  deleteEvent: (eventId: string) => void;
  addFeeder: (feeder: Feeder) => void;
  updateFeeder: (feeder: Feeder) => void;
  deleteFeeder: (feederId: string) => void;
};

export const EventContext = createContext<EventContextType>({
  events: [],
  feeders: [],
  addEvent: () => {},
  updateEventStatus: () => {},
deleteEvent: () => {},
  addFeeder: () => {},
  updateFeeder: () => {},
  deleteFeeder: () => {},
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

  useEffect(() => {
    if(isBrowser) localStorage.setItem('events', JSON.stringify(events));
  }, [events]);
  
  useEffect(() => {
    if(isBrowser) localStorage.setItem('feeders', JSON.stringify(feeders));
  }, [feeders]);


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
          // Note: We don't remove chargeTime if status reverts to Active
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


  return (
    <EventContext.Provider value={{ events, feeders, addEvent, updateEventStatus, deleteEvent, addFeeder, updateFeeder, deleteFeeder }}>
      {children}
    </EventContext.Provider>
  );
}
