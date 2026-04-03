export const ROLES = {
  CITIZEN: 'Citizen',
  COMMUNITY_MEMBER: 'Community Member',
  RESPONDER: 'Responder',
  COORDINATOR: 'Coordinator',
  ADMINISTRATOR: 'Administrator',
}

export const INCIDENT_TYPES = ['Fire', 'Flood', 'Accident', 'Health', 'Security Threat', 'Natural Disaster', 'Infrastructure', 'Other']
export const SEVERITIES = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']
export const STATUSES = ['Reported', 'Verified', 'Assigned', 'In Progress', 'Resolved', 'Closed']

export const severityColors = {
  CRITICAL: 'bg-red-600 text-white',
  HIGH: 'bg-red-600 text-white',
  MEDIUM: 'bg-amber-500 text-white',
  LOW: 'bg-emerald-600 text-white',
}

export const statusColors = {
  'In Progress': 'bg-amber-500 text-white',
  Assigned: 'bg-blue-600 text-white',
  Verified: 'bg-emerald-500 text-white',
  Resolved: 'bg-emerald-700 text-white',
  Closed: 'bg-gray-600 text-white',
  Reported: 'bg-gray-500 text-white',
}
