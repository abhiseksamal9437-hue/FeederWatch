'use client';

import { useState, useEffect } from 'react';

export function ClientTimestamp({ timestamp }: { timestamp: string }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null; 
  }

  return <>{new Date(timestamp).toLocaleString()}</>;
}
