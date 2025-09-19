# **App Name**: FeederWatch

## Core Features:

- Feeder Selection: Two-level hierarchical selection for 33kV and 132kV feeders with multi-select capability. After the first feeder selection, prompt for 'Fault' or 'Planned Shutdown'.
- Fault Logging: If 'Fault' is selected, log feeder events with details including fault type, affected phase(s), current values (Ia, Ib, Ic), timestamps, remarks, and attachments.
- Planned Shutdown Logging: If 'Planned Shutdown' is selected, prompt for 'Hand Tripped' or 'L/C'.
- Event Grouping: Automatically group simultaneous feeder trips under a shared Event Group ID.
- Fault Monitoring: Monitor and display a list of active (unrestored) faults with a 'Mark Restored' action.
- Excel Export: Generate monthly Excel workbooks (Fault_Log_<Month-Year>.xlsx) with grouped events by feeder, including the Event Group ID and sorted by feeder name and time.
- AI Anomaly Detection: In premium mode, use a tool to detect abnormal current readings compared to historical averages and provide predictive alerts for potential feeder trips.
- AI Root Cause Analysis: In premium mode, provide AI-powered root-cause suggestions based on fault patterns (e.g., 'Repeated O/C faults in Phase A — check insulator condition').
- Login Page: Secure login page with username/password authentication and 'change password' functionality.
- Android App: Targeted as a native Android application for field use.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) to convey stability and reliability, vital for monitoring critical systems.
- Background color: Light gray-blue (#E8EAF6) for a clean, professional look.
- Accent color: Orange (#FF9800) for highlighting urgent alerts and CTAs, drawing immediate attention.
- Body and headline font: 'Inter', a sans-serif font known for its readability, making it perfect for both headlines and body text in the application.
- Use clear, technical icons to represent feeder types and fault statuses.
- Prioritize clear data presentation in the fault logs and AI dashboards, with a user-friendly design for field engineers.
- Subtle transitions and animations to indicate real-time updates and fault status changes.