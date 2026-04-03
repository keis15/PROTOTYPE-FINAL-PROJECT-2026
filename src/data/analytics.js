export const dashboardKpis = [
  { label: 'Active Incidents', value: '23', trend: '+3', trendUp: true, icon: 'alert' },
  { label: 'Avg Response Time', value: '7.2 min', trend: '-12%', trendUp: false, icon: 'clock' },
  { label: 'Resolved Today', value: '18', trend: '+5', trendUp: true, icon: 'check' },
  { label: 'Responders On Duty', value: '42', trend: '+2', trendUp: true, icon: 'users' },
]

export const weeklyChartData = [
  { day: 'Mon', incidents: 12, resolved: 10 },
  { day: 'Tue', incidents: 15, resolved: 14 },
  { day: 'Wed', incidents: 10, resolved: 11 },
  { day: 'Thu', incidents: 18, resolved: 16 },
  { day: 'Fri', incidents: 14, resolved: 15 },
  { day: 'Sat', incidents: 8, resolved: 7 },
  { day: 'Sun', incidents: 6, resolved: 8 },
]

export const incidentByType = [
  { name: 'Fire', value: 27, color: '#DC2626' },
  { name: 'Flood', value: 24, color: '#2563EB' },
  { name: 'Accident', value: 21, color: '#F59E0B' },
  { name: 'Health', value: 17, color: '#10B981' },
  { name: 'Other', value: 11, color: '#6B7280' },
]

export const analyticsKpis = [
  { label: 'Total Incidents', value: '1,247', sub: 'This month', trend: '+12%', trendUp: true, icon: 'report' },
  { label: 'Average Response Time', value: '6.8 min', sub: 'vs last month', trend: '-10%', trendUp: false, icon: 'clock' },
  { label: 'Resolution Rate', value: '94.2%', sub: '30-day average', trend: '+3.1%', trendUp: true, icon: 'check' },
  { label: 'Responders On Duty', value: '42', sub: 'Currently on duty', trend: '+8%', trendUp: true, icon: 'users' },
]

export const incidentVolumeData = [
  { month: 'Jul', reported: 98, resolved: 95 },
  { month: 'Aug', reported: 112, resolved: 108 },
  { month: 'Sep', reported: 105, resolved: 102 },
  { month: 'Oct', reported: 128, resolved: 120 },
  { month: 'Nov', reported: 118, resolved: 115 },
  { month: 'Dec', reported: 135, resolved: 130 },
  { month: 'Jan', reported: 122, resolved: 118 },
  { month: 'Feb', reported: 95, resolved: 90 },
]

export const categoryCounts = [
  { name: 'Fire', count: 312, color: '#DC2626' },
  { name: 'Flood', count: 278, color: '#2563EB' },
  { name: 'Accident', count: 245, color: '#F59E0B' },
  { name: 'Health', count: 195, color: '#10B981' },
  { name: 'Other', count: 134, color: '#6B7280' },
]

export const responseTimeTrend = [
  { month: 'Jan', time: 8.2, target: 7 },
  { month: 'Feb', time: 7.8, target: 7 },
  { month: 'Mar', time: 7.5, target: 7 },
  { month: 'Apr', time: 7.2, target: 7 },
  { month: 'May', time: 6.9, target: 7 },
  { month: 'Jun', time: 6.5, target: 7 },
  { month: 'Jul', time: 6.2, target: 7 },
  { month: 'Aug', time: 6.0, target: 7 },
  { month: 'Sep', time: 5.8, target: 7 },
  { month: 'Oct', time: 6.1, target: 7 },
  { month: 'Nov', time: 6.4, target: 7 },
  { month: 'Dec', time: 6.8, target: 7 },
]

export const incidentsByDistrict = [
  { district: 'D2', count: 180 },
  { district: 'D4', count: 145 },
  { district: 'D6', count: 120 },
  { district: 'D8', count: 95 },
]

export const hourlyPattern = [
  { hour: '0:00', count: 12 }, { hour: '2:00', count: 8 }, { hour: '4:00', count: 5 },
  { hour: '6:00', count: 15 }, { hour: '8:00', count: 45 }, { hour: '10:00', count: 72 },
  { hour: '12:00', count: 88 }, { hour: '14:00', count: 65 }, { hour: '16:00', count: 52 },
  { hour: '18:00', count: 48 }, { hour: '20:00', count: 35 }, { hour: '22:00', count: 22 },
]

export const performanceMetrics = [
  { label: 'First Response < 5 min', value: 67, color: 'blue' },
  { label: 'Incident Verified < 10 min', value: 82, color: 'blue' },
  { label: 'Team Assigned < 15 min', value: 91, color: 'green' },
  { label: 'Resolved < 2 hrs', value: 74, color: 'blue' },
]
