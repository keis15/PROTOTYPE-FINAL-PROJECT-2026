// Dummy audit log for prototype (Module 10 – Audit & Logging)
export const auditLog = [
  { id: '1', timestamp: '2026-02-27T14:32:00Z', user: 'admin@rapidaid.org', action: 'Login', resource: 'Auth', details: 'Successful login', ip: '192.168.1.1' },
  { id: '2', timestamp: '2026-02-27T14:28:00Z', user: 'coordinator@test.com', action: 'Assign', resource: 'Incident RA-2026-4521', details: 'Assigned to Jean Claude', ip: '192.168.1.5' },
  { id: '3', timestamp: '2026-02-27T14:15:00Z', user: 'responder@test.com', action: 'Status update', resource: 'Incident RA-2026-4520', details: 'Status: In Progress', ip: '192.168.1.12' },
  { id: '4', timestamp: '2026-02-27T13:58:00Z', user: 'coordinator@test.com', action: 'View', resource: 'Analytics', details: 'Dashboard access', ip: '192.168.1.5' },
  { id: '5', timestamp: '2026-02-27T13:45:00Z', user: 'admin@rapidaid.org', action: 'Config change', resource: 'System', details: 'Notification template updated', ip: '192.168.1.1' },
  { id: '6', timestamp: '2026-02-27T13:30:00Z', user: 'community@test.com', action: 'Create', resource: 'Report', details: 'New emergency report submitted', ip: '10.0.0.22' },
  { id: '7', timestamp: '2026-02-27T12:00:00Z', user: 'responder@test.com', action: 'Login', resource: 'Auth', details: 'Successful login', ip: '192.168.1.12' },
  { id: '8', timestamp: '2026-02-26T18:20:00Z', user: 'admin@rapidaid.org', action: 'Export', resource: 'Audit log', details: 'Exported last 30 days', ip: '192.168.1.1' },
]

export const auditActionTypes = ['All', 'Login', 'Logout', 'Create', 'Update', 'Assign', 'Status update', 'View', 'Export', 'Config change']
