import type { MaintenanceTask, MaintenanceNote } from './types';

export const mockMaintenanceTasks: MaintenanceTask[] = [
  // Transformers
  { id: 'mtask_T01', title: 'Check oil & winding temperature indicators on OTI/WTI.', equipmentType: 'Transformer', frequency: 'Daily', status: 'Pending', source: 'manual' },
  { id: 'mtask_T02', title: 'Observe cooling fans and oil pumps (auto/manual start).', equipmentType: 'Transformer', frequency: 'Daily', status: 'Pending', source: 'manual' },
  { id: 'mtask_T03', title: 'Listen for abnormal noise/vibration.', equipmentType: 'Transformer', frequency: 'Daily', status: 'Pending', source: 'manual' },
  { id: 'mtask_T04', title: 'Check marshalling box: DC supply healthy, space heaters ON.', equipmentType: 'Transformer', frequency: 'Daily', status: 'Pending', source: 'manual' },
  { id: 'mtask_T05', title: 'Check annunciations (Buchholz, PRD, OLTC alarms).', equipmentType: 'Transformer', frequency: 'Daily', status: 'Pending', source: 'manual' },
  { id: 'mtask_T06', title: 'Check oil level in conservator tank and OLTC diverter tank.', equipmentType: 'Transformer', frequency: 'Weekly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T07', title: 'Check oil level in bushings with sight glasses.', equipmentType: 'Transformer', frequency: 'Weekly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T08', title: 'Inspect for any oil leakage around flanges, radiators, cooler headers.', equipmentType: 'Transformer', frequency: 'Weekly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T09', title: 'Check silica gel breather colour and condition of oil seal cup.', equipmentType: 'Transformer', frequency: 'Weekly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T10', title: 'Inspect breather air vent for blockage.', equipmentType: 'Transformer', frequency: 'Weekly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T11', title: 'Record gas volume in Buchholz relay; drain if present.', equipmentType: 'Transformer', frequency: 'Monthly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T12', title: 'Clean radiator fins and cooler fans externally.', equipmentType: 'Transformer', frequency: 'Monthly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T13', title: 'Operate cooling fans & pumps in manual mode; check direction of rotation.', equipmentType: 'Transformer', frequency: 'Monthly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T14', title: 'Check relay flag positions (gas relay, temp relays, pressure relief).', equipmentType: 'Transformer', frequency: 'Monthly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T15', title: 'Check tightness of control connections in marshalling box.', equipmentType: 'Transformer', frequency: 'Monthly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T16', title: 'Collect oil sample: test for dielectric strength (BDV) and moisture.', equipmentType: 'Transformer', frequency: 'Quarterly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T17', title: 'Check & tighten neutral grounding connections.', equipmentType: 'Transformer', frequency: 'Quarterly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T18', title: 'Thermovision scan of bushings, terminals, connections.', equipmentType: 'Transformer', frequency: 'Quarterly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T19', title: 'Clean bushings with dry cloth; inspect porcelain for cracks.', equipmentType: 'Transformer', frequency: 'Half-Yearly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T20', title: 'Winding resistance measurement.', equipmentType: 'Transformer', frequency: 'Yearly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T21', title: 'Turns Ratio Test (TTR) of each winding.', equipmentType: 'Transformer', frequency: 'Yearly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T22', title: 'Tan-delta & capacitance test of windings & bushings.', equipmentType: 'Transformer', frequency: 'Yearly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T23', title: 'Dissolved Gas Analysis (DGA) of oil.', equipmentType: 'Transformer', frequency: 'Yearly', status: 'Pending', source: 'manual' },
  { id: 'mtask_T24', title: 'Low BDV oil sample → filtration immediately.', equipmentType: 'Transformer', frequency: 'SOS', status: 'Pending', source: 'manual' },

  // Circuit Breakers
  { id: 'mtask_CB01', title: 'Check SF6 gas pressure/density gauges.', equipmentType: 'Switchgear', frequency: 'Daily', status: 'Pending', source: 'manual' },
  { id: 'mtask_CB02', title: 'Confirm spring mechanism is charged.', equipmentType: 'Switchgear', frequency: 'Daily', status: 'Pending', source: 'manual' },
  { id: 'mtask_CB03', title: 'Verify closing coil and tripping coil continuity.', equipmentType: 'Switchgear', frequency: 'Weekly', status: 'Pending', source: 'manual' },
  { id: 'mtask_CB04', title: 'Operate CB locally & remotely (no load).', equipmentType: 'Switchgear', frequency: 'Monthly', status: 'Pending', source: 'manual' },
  { id: 'mtask_CB05', title: 'Conduct CB timing tests: open, close, close-open.', equipmentType: 'Switchgear', frequency: 'Quarterly', status: 'Pending', source: 'manual' },
  { id: 'mtask_CB06', title: 'IR test of pole columns.', equipmentType: 'Switchgear', frequency: 'Yearly', status: 'Pending', source: 'manual' },

  // Isolators & Earth Switches
  { id: 'mtask_ISO01', title: 'Visual inspection: blade alignment, arcing horns.', equipmentType: 'Switchgear', frequency: 'Weekly', status: 'Pending', source: 'manual' },
  { id: 'mtask_ISO02', title: 'Manual operation of each isolator; check smoothness.', equipmentType: 'Switchgear', frequency: 'Monthly', status: 'Pending', source: 'manual' },
  { id: 'mtask_ISO03', title: 'IR test across open contacts.', equipmentType: 'Switchgear', frequency: 'Yearly', status: 'Pending', source: 'manual' },

  // CTs
  { id: 'mtask_CT01', title: 'Visual check: oil level (oil-filled CTs).', equipmentType: 'Switchgear', frequency: 'Monthly', status: 'Pending', source: 'manual' },
  { id: 'mtask_CT02', title: 'Thermovision scan of secondary box and terminals.', equipmentType: 'Switchgear', frequency: 'Quarterly', status: 'Pending', source: 'manual' },
  { id: 'mtask_CT03', title: 'IR measurement primary to secondary & earth.', equipmentType: 'Switchgear', frequency: 'Yearly', status: 'Pending', source: 'manual' },

  // VTs
  { id: 'mtask_VT01', title: 'Inspect porcelain, check for cracks.', equipmentType: 'Switchgear', frequency: 'Monthly', status: 'Pending', source: 'manual' },
  { id: 'mtask_VT02', title: 'IR measurement.', equipmentType: 'Switchgear', frequency: 'Yearly', status: 'Pending', source: 'manual' },

  // Surge Arresters
  { id: 'mtask_SA01', title: 'Visual check: porcelain, leakage counters, earth leads.', equipmentType: 'Yard', frequency: 'Monthly', status: 'Pending', source: 'manual' },
  { id: 'mtask_SA02', title: 'Measure earth resistance of arrester earth.', equipmentType: 'Yard', frequency: 'Yearly', status: 'Pending', source: 'manual' },

  // Batteries
  { id: 'mtask_BATT01', title: 'Measure total battery voltage and pilot cell data.', equipmentType: 'Battery', frequency: 'Daily', status: 'Pending', source: 'manual' },
  { id: 'mtask_BATT02', title: 'Verify charger indicating correct float/boost.', equipmentType: 'Battery', frequency: 'Daily', status: 'Pending', source: 'manual' },
  { id: 'mtask_BATT03', title: 'Inspect battery room ventilation.', equipmentType: 'Battery', frequency: 'Weekly', status: 'Pending', source: 'manual' },
  { id: 'mtask_BATT04', title: 'Clean terminals & apply petroleum jelly.', equipmentType: 'Battery', frequency: 'Monthly', status: 'Pending', source: 'manual' },
  { id: 'mtask_BATT05', title: 'Top-up distilled water in cells.', equipmentType: 'Battery', frequency: 'Monthly', status: 'Pending', source: 'manual' },
  { id: 'mtask_BATT06', title: '10-hour discharge test (capacity test).', equipmentType: 'Battery', frequency: 'Yearly', status: 'Pending', source: 'manual' },
  { id: 'mtask_BATT07', title: 'If pilot cell voltage/SG below threshold → issue alert.', equipmentType: 'Battery', frequency: 'SOS', status: 'Pending', source: 'manual' },

  // ACDB/DCDB
  { id: 'mtask_DB01', title: 'Check meters, relays on DCDB/ACDB panels.', equipmentType: 'ACDB/DCDB', frequency: 'Monthly', status: 'Pending', source: 'manual' },
  
  // Yard
  { id: 'mtask_YARD01', title: 'Yard cleanliness; no obstruction of drains.', equipmentType: 'Yard', frequency: 'Daily', status: 'Pending', source: 'manual' },
  { id: 'mtask_YARD02', title: 'Security locks, fencing, gates, signage intact.', equipmentType: 'Yard', frequency: 'Daily', status: 'Pending', source: 'manual' },
  { id: 'mtask_YARD03', title: 'Check fire extinguishers.', equipmentType: 'Yard', frequency: 'Weekly', status: 'Pending', source: 'manual' },
  { id: 'mtask_YARD04', title: 'Earth pit resistance measurement.', equipmentType: 'Yard', frequency: 'Monthly', status: 'Pending', source: 'manual' },
];


export const mockMaintenanceNotes: MaintenanceNote[] = [
    {
        id: 'mnote_001',
        title: 'Replace defective insulator on 33kV Bari feeder',
        description: 'Insulator on B-Phase near pole #12 is showing signs of cracking. Plan for replacement during next available shutdown.',
        equipmentType: 'Yard',
        plannedDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
        priority: 'Critical',
        status: 'Pending',
    },
    {
        id: 'mnote_002',
        title: 'Vegetation trimming along 132kV Jajpur line',
        description: 'Tree branches are getting close to the line between towers 5 and 6. Schedule trimming before monsoon season.',
        plannedDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days from now
        priority: 'Normal',
        status: 'Pending',
    },
    {
        id: 'mnote_003',
        title: 'Check TRF-2 oil sample results',
        description: 'Follow up with the lab on the quarterly oil sample test results for Transformer 2.',
        plannedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
        priority: 'Normal',
        status: 'Done'
    }
]

    