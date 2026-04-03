import React, { useState } from 'react'
import { Package, Truck, Users, MapPin, Pencil, Plus } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { resources } from '../../data/resources'

const typeIcon = { Vehicle: Truck, Supply: Package, Personnel: Users }
const STATUS_OPTIONS = ['Available', 'Deployed', 'Under maintenance', 'In stock', 'On duty']

export function Resources() {
  const [typeFilter, setTypeFilter] = useState('All')
  const [items, setItems] = useState(resources)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({
    id: '',
    name: '',
    type: 'Vehicle',
    category: '',
    status: 'Available',
    location: '',
    assignedTo: '',
    stockLevel: '',
    unit: '',
    imageUrl: '',
    notes: '',
  })

  const filtered = typeFilter === 'All'
    ? items
    : items.filter((r) => r.type === typeFilter)

  const byType = { Vehicle: 0, Supply: 0, Personnel: 0 }
  items.forEach((r) => { byType[r.type] = (byType[r.type] || 0) + 1 })

  const openEditor = (resource) => {
    if (resource) {
      setForm({
        id: resource.id,
        name: resource.name || '',
        type: resource.type || 'Vehicle',
        category: resource.category || '',
        status: resource.status || 'Available',
        location: resource.location || '',
        assignedTo: resource.assignedTo || '',
        stockLevel: resource.stockLevel ?? '',
        unit: resource.unit || '',
        imageUrl: resource.imageUrl || '',
        notes: resource.notes || '',
      })
      setEditing(resource.id)
    } else {
      setForm({
        id: `r-${items.length + 1}`,
        name: '',
        type: 'Vehicle',
        category: '',
        status: 'Available',
        location: '',
        assignedTo: '',
        stockLevel: '',
        unit: '',
        imageUrl: '',
        notes: '',
      })
      setEditing('new')
    }
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const saveResource = (e) => {
    e.preventDefault()
    const next = {
      ...form,
      stockLevel: form.stockLevel === '' ? null : Number(form.stockLevel),
    }
    setItems((prev) => {
      if (editing === 'new') {
        return [...prev, next]
      }
      return prev.map((r) => (r.id === editing ? { ...r, ...next } : r))
    })
    setEditing(null)
  }

  const updateStatus = (id, status) => {
    setItems((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
  }

  return (
    <DashboardLayout
      title="Resource management"
      subtitle="Inventory, allocation, and deployment"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-rapid-border dark:bg-rapid-card dark:shadow-none">
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <Truck className="h-5 w-5 text-rapid-red" />
              <span className="text-sm">Vehicles</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">{byType.Vehicle}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-rapid-border dark:bg-rapid-card dark:shadow-none">
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <Package className="h-5 w-5" />
              <span className="text-sm">Supplies</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">{byType.Supply}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-rapid-border dark:bg-rapid-card dark:shadow-none">
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <Users className="h-5 w-5" />
              <span className="text-sm">Personnel</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">{byType.Personnel}</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
          {['All', 'Vehicle', 'Supply', 'Personnel'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                typeFilter === t
                  ? 'border-rapid-red bg-rapid-red/20 text-rapid-red dark:text-white'
                  : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:bg-rapid-card dark:text-gray-300 dark:hover:bg-rapid-border'
              }`}
            >
              {t}
            </button>
          ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:bg-rapid-card dark:text-gray-300 dark:hover:bg-rapid-border">
              Deployment history
            </button>
            <button type="button" className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:bg-rapid-card dark:text-gray-300 dark:hover:bg-rapid-border">
              Resource request
            </button>
            <button type="button" className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:bg-rapid-card dark:text-gray-300 dark:hover:bg-rapid-border">
              Maintenance schedule
            </button>
            <button
            type="button"
            onClick={() => openEditor(null)}
            className="inline-flex items-center gap-2 rounded-lg bg-rapid-red px-3 py-2 text-sm font-medium text-white shadow hover:bg-rapid-red/90"
          >
            <Plus className="h-4 w-4" />
            Add resource
          </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-rapid-border dark:bg-rapid-card dark:shadow-none">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 dark:border-rapid-border dark:bg-rapid-dark/50">
                  <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400">Resource</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400">Name</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400">Category</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400">Status</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400">Location</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400">Stock level</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400">Assigned to</th>
                  <th className="px-4 py-3 text-right font-medium text-gray-500 dark:text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => {
                  const Icon = typeIcon[r.type]
                  return (
                    <tr key={r.id} className="border-b border-gray-200 last:border-0 hover:bg-gray-50 dark:border-rapid-border dark:hover:bg-white/5">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3 text-gray-900 dark:text-white">
                          {r.imageUrl ? (
                            <img
                              src={r.imageUrl}
                              alt={r.name}
                              className="h-9 w-9 rounded-md object-cover"
                            />
                          ) : (
                            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gray-700">
                              {Icon && <Icon className="h-4 w-4 text-gray-300" />}
                            </div>
                          )}
                          <div className="hidden text-xs text-gray-500 sm:block dark:text-gray-400">
                            <div className="font-medium text-gray-900 dark:text-white">{r.type}</div>
                            <div>ID: {r.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-medium text-white">
                        <div className="flex items-center justify-between gap-2">
                          <span>{r.name}</span>
                          <button
                            type="button"
                            onClick={() => openEditor(r)}
                            className="inline-flex items-center gap-1 rounded-md border border-gray-300 px-2 py-0.5 text-[11px] text-gray-700 hover:bg-gray-100 sm:hidden dark:border-rapid-border dark:text-gray-200 dark:hover:bg-rapid-border"
                          >
                            <Pencil className="h-3 w-3" />
                            Manage
                          </button>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-400">{r.category}</td>
                      <td className="px-4 py-3">
                        <select
                          value={r.status}
                          onChange={(e) => updateStatus(r.id, e.target.value)}
                          className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-xs text-gray-800 focus:border-rapid-red focus:outline-none dark:border-rapid-border dark:bg-rapid-dark dark:text-gray-100"
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-gray-500 dark:text-gray-400">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {r.location}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-500 dark:text-gray-400">
                        {r.stockLevel != null ? (
                          <span className={r.lowStock ? 'text-amber-600 dark:text-amber-400' : ''}>
                            {r.stockLevel} {r.unit}
                            {r.lowStock && ' (low)'}
                          </span>
                        ) : '—'}
                      </td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                        {r.assignedTo || 'Unassigned'}
                      </td>
                      <td className="hidden px-4 py-3 text-right sm:table-cell">
                        <button
                          type="button"
                          onClick={() => openEditor(r)}
                          className="inline-flex items-center gap-1 rounded-md border border-gray-300 px-2 py-1 text-xs text-gray-700 hover:bg-gray-100 dark:border-rapid-border dark:text-gray-200 dark:hover:bg-rapid-border"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Manage
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {editing && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
            <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-gray-200 bg-white p-4 shadow-xl dark:border-rapid-border dark:bg-rapid-card sm:p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                {editing === 'new' ? 'Add new resource' : 'Manage resource'}
              </h2>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Update status, assignment, location, and optional picture or notes.
              </p>
              <form className="mt-4 space-y-3" onSubmit={saveResource}>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium text-gray-300">Name</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleFormChange}
                      required
                      className="mt-1 w-full rounded-md border border-rapid-border bg-rapid-dark px-3 py-1.5 text-sm text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none"
                      placeholder="Resource name"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-300">Type</label>
                    <select
                      name="type"
                      value={form.type}
                      onChange={handleFormChange}
                      className="mt-1 w-full rounded-md border border-rapid-border bg-rapid-dark px-3 py-1.5 text-sm text-white focus:border-rapid-red focus:outline-none"
                    >
                      <option value="Vehicle">Vehicle</option>
                      <option value="Supply">Supply</option>
                      <option value="Personnel">Personnel</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-300">Category</label>
                    <input
                      name="category"
                      value={form.category}
                      onChange={handleFormChange}
                      className="mt-1 w-full rounded-md border border-rapid-border bg-rapid-dark px-3 py-1.5 text-sm text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none"
                      placeholder="Medical, Fire, Relief..."
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-300">Status</label>
                    <select
                      name="status"
                      value={form.status}
                      onChange={handleFormChange}
                      className="mt-1 w-full rounded-md border border-rapid-border bg-rapid-dark px-3 py-1.5 text-sm text-white focus:border-rapid-red focus:outline-none"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-300">Location</label>
                    <input
                      name="location"
                      value={form.location}
                      onChange={handleFormChange}
                      className="mt-1 w-full rounded-md border border-rapid-border bg-rapid-dark px-3 py-1.5 text-sm text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none"
                      placeholder="Where this resource is now"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-300">Assigned to</label>
                    <input
                      name="assignedTo"
                      value={form.assignedTo}
                      onChange={handleFormChange}
                      className="mt-1 w-full rounded-md border border-rapid-border bg-rapid-dark px-3 py-1.5 text-sm text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none"
                      placeholder="Incident, team, or person"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-300">Stock level</label>
                    <input
                      type="number"
                      name="stockLevel"
                      value={form.stockLevel}
                      onChange={handleFormChange}
                      className="mt-1 w-full rounded-md border border-rapid-border bg-rapid-dark px-3 py-1.5 text-sm text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none"
                      placeholder="Only for supplies"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-300">Unit</label>
                    <input
                      name="unit"
                      value={form.unit}
                      onChange={handleFormChange}
                      className="mt-1 w-full rounded-md border border-rapid-border bg-rapid-dark px-3 py-1.5 text-sm text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none"
                      placeholder="kits, units, packs..."
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-300">Picture URL</label>
                  <input
                    name="imageUrl"
                    value={form.imageUrl}
                    onChange={handleFormChange}
                    className="mt-1 w-full rounded-md border border-rapid-border bg-rapid-dark px-3 py-1.5 text-sm text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none"
                    placeholder="Paste link to resource picture"
                  />
                  {form.imageUrl && (
                    <div className="mt-2">
                      <img
                        src={form.imageUrl}
                        alt="Preview"
                        className="h-24 w-full rounded-md object-cover"
                      />
                    </div>
                  )}
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-300">Notes</label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleFormChange}
                    rows={2}
                    className="mt-1 w-full rounded-md border border-rapid-border bg-rapid-dark px-3 py-1.5 text-sm text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none"
                    placeholder="Maintenance, special instructions, or other details"
                  />
                </div>
                <div className="mt-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing(null)}
                    className="rounded-lg border border-rapid-border px-4 py-2 text-sm font-medium text-gray-200 hover:bg-rapid-border"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-rapid-red px-4 py-2 text-sm font-medium text-white hover:bg-rapid-red/90"
                  >
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
