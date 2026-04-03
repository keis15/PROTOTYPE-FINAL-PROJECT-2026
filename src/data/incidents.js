import { SEVERITIES, STATUSES } from './constants'

export const incidents = [
  { id: 'RA-2024-0651', type: 'Fire', location: 'District 5, Zone B', severity: 'CRITICAL', status: 'In Progress', date: '2026-02-22 14:32', responders: 2, description: 'Building fire reported at warehouse complex. Multiple units responding. Evacuation in progress. Smoke visible from main road.' },
  { id: 'RA-2024-0652', type: 'Flood', location: 'District 2, Zone A', severity: 'HIGH', status: 'Assigned', date: '2026-02-22 13:15', responders: 3, description: 'Flash flooding after heavy rain. Roads impassable. Several families trapped. Water levels rising. Rescue boats requested.' },
  { id: 'RA-2024-0653', type: 'Accident', location: 'Highway 7, KM 42', severity: 'MEDIUM', status: 'Verified', date: '2026-02-22 12:00', responders: 0, description: 'Multi-vehicle collision near exit 42. Two cars and one truck involved. Injuries reported. Traffic backed up 2 km.' },
  { id: 'RA-2024-0654', type: 'Health', location: 'Central Market', severity: 'HIGH', status: 'Resolved', date: '2026-02-21 18:45', responders: 5, description: 'Elderly person collapsed at market stall. CPR in progress. Ambulance en route. Crowd controlled.' },
  { id: 'RA-2024-0655', type: 'Fire', location: 'Industrial Zone C', severity: 'LOW', status: 'Closed', date: '2026-02-21 10:20', responders: 2, description: 'Small electrical fire in storage unit. Extinguished by facility staff. No injuries. Damage contained.' },
  { id: 'RA-2024-0891', type: 'Fire', location: 'District 5, Zone 8', severity: 'CRITICAL', status: 'In Progress', date: '2026-02-22 14:32', responders: 2, description: 'Residential building fire, third floor. People reported on balcony. Ladder truck and ambulance dispatched.' },
  { id: 'RA-2024-0875', type: 'Flood', location: 'District 2, Zone A', severity: 'HIGH', status: 'Resolved', date: '2026-02-19 09:00', responders: 3, description: 'Basement flooding in apartment block. Pumps deployed. Residents temporarily relocated.' },
  { id: 'RA-2024-0880', type: 'Accident', location: 'Highway 7', severity: 'MEDIUM', status: 'Closed', date: '2026-02-15 16:00', responders: 2, description: 'Single vehicle left the road. Driver extracted and transported. Vehicle recovered.' },
]

// Kigali, Rwanda area - coordinates for districts/zones
export const mapIncidents = [
  { id: 'RA-2024-8891', type: 'Fire', location: 'District 5, Zone B', severity: 'CRITICAL', reported: '12 min ago', lat: -1.9680, lng: 30.0770, description: 'Building fire reported at warehouse complex. Multiple units responding.' },
  { id: 'RA-2024-8892', type: 'Flood', location: 'District 2, Zone A', severity: 'HIGH', reported: '25 min ago', lat: -1.9450, lng: 30.0580, description: 'Flash flooding after heavy rain. Roads impassable. Rescue boats requested.' },
  { id: 'RA-2024-8893', type: 'Accident', location: 'Highway 7, KM 42', severity: 'MEDIUM', reported: '1 hr ago', lat: -1.9520, lng: 30.0950, description: 'Multi-vehicle collision. Injuries reported. Traffic backed up.' },
  { id: 'RA-2024-8894', type: 'Health', location: 'Central Market', severity: 'HIGH', reported: '2 hrs ago', lat: -1.9536, lng: 30.0606, description: 'Person collapsed at market. CPR in progress. Ambulance en route.' },
  { id: 'RA-2024-8895', type: 'Fire', location: 'Industrial Zone C', severity: 'LOW', reported: '3 hrs ago', lat: -1.9780, lng: 30.0420, description: 'Small electrical fire in storage unit. Extinguished. No injuries.' },
  { id: 'RA-2024-8896', type: 'Flood', location: 'District 8, Zone D', severity: 'MEDIUM', reported: '4 hrs ago', lat: -1.9350, lng: 30.0880, description: 'Basement flooding. Pumps deployed. Residents relocated.' },
]

export const nearbyResources = [
  { name: 'General Hospital', type: 'Hospital', distance: '1.2 km', icon: 'hospital' },
  { name: 'Fire Station Alpha', type: 'Fire Station', distance: '2.8 km', icon: 'fire' },
  { name: 'District Police HQ', type: 'Police', distance: '3.1 km', icon: 'shield' },
]
