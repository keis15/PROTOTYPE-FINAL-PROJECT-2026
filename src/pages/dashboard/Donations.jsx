import React, { useState, useMemo } from 'react'
import { Navigate } from 'react-router-dom'
import {
  DollarSign,
  Package,
  Download,
  Search,
  Filter,
  CreditCard,
  Truck,
  FileText,
} from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { financialDonations, equipmentDonations } from '../../data/donations'
import { useAuth } from '../../context/AuthContext'
import { ROLES } from '../../data/constants'

const FINANCIAL_STATUSES = ['All', 'Received', 'Processed', 'Pending']
const EQUIPMENT_STATUSES = ['All', 'Pending review', 'Scheduled', 'Received']

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString(undefined, { dateStyle: 'medium' })
}

function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount)
}

export function Donations() {
  const { role } = useAuth()
  const [activeTab, setActiveTab] = useState('financial') // 'financial' | 'equipment'
  const [financialStatusFilter, setFinancialStatusFilter] = useState('All')
  const [equipmentStatusFilter, setEquipmentStatusFilter] = useState('All')
  const [searchFinancial, setSearchFinancial] = useState('')
  const [searchEquipment, setSearchEquipment] = useState('')

  const isAllowed = role === ROLES.ADMINISTRATOR || role === ROLES.COORDINATOR
  if (!isAllowed) {
    return <Navigate to="/dashboard" replace />
  }

  const filteredFinancial = useMemo(() => {
    return financialDonations.filter((d) => {
      const matchStatus = financialStatusFilter === 'All' || d.status === financialStatusFilter
      const q = searchFinancial.toLowerCase()
      const matchSearch =
        !q ||
        d.donorName.toLowerCase().includes(q) ||
        d.reference.toLowerCase().includes(q) ||
        d.id.toLowerCase().includes(q)
      return matchStatus && matchSearch
    })
  }, [financialStatusFilter, searchFinancial])

  const filteredEquipment = useMemo(() => {
    return equipmentDonations.filter((d) => {
      const matchStatus = equipmentStatusFilter === 'All' || d.status === equipmentStatusFilter
      const q = searchEquipment.toLowerCase()
      const matchSearch =
        !q ||
        d.donorName.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.id.toLowerCase().includes(q)
      return matchStatus && matchSearch
    })
  }, [equipmentStatusFilter, searchEquipment])

  const totalFinancialThisMonth = useMemo(() => {
    const now = new Date()
    const thisMonth = financialDonations.filter((d) => {
      const dDate = new Date(d.date)
      return dDate.getMonth() === now.getMonth() && dDate.getFullYear() === now.getFullYear() && d.status === 'Received'
    })
    return thisMonth.reduce((sum, d) => sum + d.amount, 0)
  }, [])

  const pendingEquipmentCount = equipmentDonations.filter((d) => d.status === 'Pending review').length

  return (
    <DashboardLayout
      title="Donations"
      subtitle="Financial and equipment donations received"
      headerAction={
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-rapid-border bg-rapid-card px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-rapid-border"
        >
          <Download className="h-4 w-4" />
          Export
        </button>
      }
    >
      <div className="space-y-6">
        {/* Summary cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">Financial this month</p>
                <p className="mt-1 text-2xl font-bold text-white">{formatCurrency(totalFinancialThisMonth)}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20">
                <DollarSign className="h-6 w-6 text-emerald-400" />
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">Total financial records</p>
                <p className="mt-1 text-2xl font-bold text-white">{financialDonations.length}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20">
                <CreditCard className="h-6 w-6 text-blue-400" />
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">Equipment donations</p>
                <p className="mt-1 text-2xl font-bold text-white">{equipmentDonations.length}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20">
                <Package className="h-6 w-6 text-amber-400" />
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">Pending review</p>
                <p className="mt-1 text-2xl font-bold text-white">{pendingEquipmentCount}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rapid-red/20">
                <Truck className="h-6 w-6 text-rapid-red" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-rapid-border">
          <button
            type="button"
            onClick={() => setActiveTab('financial')}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
              activeTab === 'financial'
                ? 'border-rapid-red text-rapid-red'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <CreditCard className="h-4 w-4" />
            Financial donations
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('equipment')}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
              activeTab === 'equipment'
                ? 'border-rapid-red text-rapid-red'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Package className="h-4 w-4" />
            Equipment donations
          </button>
        </div>

        {activeTab === 'financial' && (
          <>
            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-rapid-border bg-rapid-card p-4">
              <Filter className="h-5 w-5 text-gray-400" />
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search by donor, reference, ID..."
                  value={searchFinancial}
                  onChange={(e) => setSearchFinancial(e.target.value)}
                  className="w-full rounded-lg border border-rapid-border bg-rapid-dark py-2 pl-9 pr-4 text-sm text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
                />
              </div>
              <select
                value={financialStatusFilter}
                onChange={(e) => setFinancialStatusFilter(e.target.value)}
                className="flex items-center gap-2 rounded-lg border border-rapid-border bg-rapid-dark px-3 py-2 text-sm text-white focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
              >
                {FINANCIAL_STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="overflow-hidden rounded-xl border border-rapid-border bg-rapid-card">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-rapid-border bg-rapid-dark/50">
                      <th className="px-4 py-3 text-left font-medium text-gray-400">ID</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-400">Date</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-400">Donor</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-400">Amount</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-400">Type</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-400">Method</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-400">Status</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-400">Reference</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredFinancial.map((d) => (
                      <tr key={d.id} className="border-b border-rapid-border last:border-0 hover:bg-white/5">
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-gray-400">{d.id}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-gray-300">{formatDate(d.date)}</td>
                        <td className="px-4 py-3 text-white">{d.donorName}</td>
                        <td className="whitespace-nowrap px-4 py-3 font-semibold text-white">{formatCurrency(d.amount, d.currency)}</td>
                        <td className="px-4 py-3">
                          <span className={d.type === 'Recurring' ? 'text-rapid-red' : 'text-gray-300'}>{d.type}</span>
                        </td>
                        <td className="px-4 py-3 text-gray-400">{d.method}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              d.status === 'Received' ? 'bg-emerald-500/20 text-emerald-400' :
                              d.status === 'Processed' ? 'bg-blue-500/20 text-blue-400' : 'bg-amber-500/20 text-amber-400'
                            }`}
                          >
                            {d.status}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-gray-500">{d.reference}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredFinancial.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                  <FileText className="h-10 w-10 mb-2 opacity-50" />
                  <p>No financial donations match your filters.</p>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'equipment' && (
          <>
            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-rapid-border bg-rapid-card p-4">
              <Filter className="h-5 w-5 text-gray-400" />
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search by donor, description, ID..."
                  value={searchEquipment}
                  onChange={(e) => setSearchEquipment(e.target.value)}
                  className="w-full rounded-lg border border-rapid-border bg-rapid-dark py-2 pl-9 pr-4 text-sm text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
                />
              </div>
              <select
                value={equipmentStatusFilter}
                onChange={(e) => setEquipmentStatusFilter(e.target.value)}
                className="flex items-center gap-2 rounded-lg border border-rapid-border bg-rapid-dark px-3 py-2 text-sm text-white focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
              >
                {EQUIPMENT_STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="overflow-hidden rounded-xl border border-rapid-border bg-rapid-card">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-rapid-border bg-rapid-dark/50">
                      <th className="px-4 py-3 text-left font-medium text-gray-400">ID</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-400">Date</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-400">Donor</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-400">Description</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-400">Status</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-400">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEquipment.map((d) => (
                      <tr key={d.id} className="border-b border-rapid-border last:border-0 hover:bg-white/5">
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-gray-400">{d.id}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-gray-300">{formatDate(d.date)}</td>
                        <td className="px-4 py-3 text-white">{d.donorName}</td>
                        <td className="max-w-xs px-4 py-3 text-gray-300">{d.description}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              d.status === 'Received' ? 'bg-emerald-500/20 text-emerald-400' :
                              d.status === 'Scheduled' ? 'bg-blue-500/20 text-blue-400' : 'bg-amber-500/20 text-amber-400'
                            }`}
                          >
                            {d.status}
                          </span>
                        </td>
                        <td className="max-w-[200px] px-4 py-3 text-gray-500">{d.notes || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredEquipment.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                  <Package className="h-10 w-10 mb-2 opacity-50" />
                  <p>No equipment donations match your filters.</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  )
}
