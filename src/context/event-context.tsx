
'use client';
import { createContext, useState, type ReactNode } from 'react';
import { mockEvents } from '@/lib/data';
import type { EventLog } from '@/lib/types';

type EventContextType = {
  events: EventLog[];
  addEvent: (event: EventLog) => void;
  updateEventStatus: (eventId: string, status: 'Active' | 'Restored') => void;
};

export const EventContext = createContext<EventContextType>({
  events: [],
  addEvent: () => {},
  updateEventStatus: () => {},
});

export function EventProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<EventLog[]>(mockEvents);

  const addEvent = (event: EventLog) => {
    setEvents(prevEvents => [event, ...prevEvents]);
  };

  const updateEventStatus = (eventId: string, status: 'Active' | 'Restored') => {
    setEvents(prevEvents =>
      prevEvents.map(event => {
        if (event.id === eventId) {
          const updatedEvent = { ...event, status };
          if (status === 'Restored') {
            updatedEvent.chargeTime = new Date().toISOString();
          } else {
            delete updatedEvent.chargeTime;
          }
          return updatedEvent;
        }
        return event;
      })
    );
  };

  return (
    <EventContext.Provider value={{ events, addEvent, updateEventStatus }}>
      {children}
    </EventContext.Provider>
  );
}
