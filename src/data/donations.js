/**
 * Mock donations for Donations management (Admin/Coordinator).
 * In production this would come from an API.
 */
export const financialDonations = [
  { id: 'FD-2026-001', date: '2026-02-26', donorName: 'Jean Claude M.', donorEmail: 'j***@example.com', amount: 250, currency: 'USD', type: 'One-time', status: 'Received', method: 'Card', reference: 'ch_xxxx261' },
  { id: 'FD-2026-002', date: '2026-02-25', donorName: 'Anonymous', donorEmail: '—', amount: 50, currency: 'USD', type: 'One-time', status: 'Received', method: 'Card', reference: 'ch_xxxx262' },
  { id: 'FD-2026-003', date: '2026-02-25', donorName: 'Marie Uwera', donorEmail: 'm***@example.com', amount: 500, currency: 'USD', type: 'Recurring', status: 'Received', method: 'Card', reference: 'ch_xxxx263' },
  { id: 'FD-2026-004', date: '2026-02-24', donorName: 'David K.', donorEmail: 'd***@example.com', amount: 100, currency: 'USD', type: 'One-time', status: 'Processed', method: 'Bank transfer', reference: 'tr_xxxx264' },
  { id: 'FD-2026-005', date: '2026-02-24', donorName: 'Grace I.', donorEmail: 'g***@example.com', amount: 75, currency: 'USD', type: 'One-time', status: 'Received', method: 'Card', reference: 'ch_xxxx265' },
  { id: 'FD-2026-006', date: '2026-02-23', donorName: 'Anonymous', donorEmail: '—', amount: 1000, currency: 'USD', type: 'One-time', status: 'Received', method: 'Card', reference: 'ch_xxxx266' },
  { id: 'FD-2026-007', date: '2026-02-22', donorName: 'Paul R.', donorEmail: 'p***@example.com', amount: 25, currency: 'USD', type: 'Recurring', status: 'Received', method: 'Card', reference: 'ch_xxxx267' },
]

export const equipmentDonations = [
  { id: 'EQ-2026-001', date: '2026-02-26', donorName: 'Clinic Co.', donorContact: 'c***@clinic.co', description: '2 first-aid kits, 1 AED (defibrillator)', status: 'Pending review', notes: 'Available for pickup next week' },
  { id: 'EQ-2026-002', date: '2026-02-25', donorName: 'Anonymous', donorContact: '—', description: '1 response vehicle (4x4)', status: 'Scheduled', notes: 'Inspection scheduled 28 Feb' },
  { id: 'EQ-2026-003', date: '2026-02-24', donorName: 'Red Cross Partner', donorContact: 'partner@redcross.org', description: '10 emergency blankets, 5 stretchers', status: 'Received', notes: 'Delivered to Station Alpha' },
  { id: 'EQ-2026-004', date: '2026-02-23', donorName: 'Tech Solutions Ltd', donorContact: 'donate@techsol.com', description: '5 handheld radios, 2 base stations', status: 'Pending review', notes: '' },
  { id: 'EQ-2026-005', date: '2026-02-22', donorName: 'Marie Uwera', donorContact: 'm***@example.com', description: '3 first-aid kits', status: 'Received', notes: 'Picked up 24 Feb' },
]
