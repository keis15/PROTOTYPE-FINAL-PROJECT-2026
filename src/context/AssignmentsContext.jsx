import { createContext, useContext, useState } from 'react'

const AssignmentsContext = createContext(null)

export function AssignmentsProvider({ children }) {
  const [assignments, setAssignments] = useState({}) // incidentId -> responderId

  const assign = (incidentId, responderId) => {
    setAssignments((prev) => {
      if (!responderId) {
        const next = { ...prev }
        delete next[incidentId]
        return next
      }
      return { ...prev, [incidentId]: responderId }
    })
  }

  const getAssignedResponderId = (incidentId) => assignments[incidentId] ?? null

  return (
    <AssignmentsContext.Provider value={{ assignments, assign, getAssignedResponderId }}>
      {children}
    </AssignmentsContext.Provider>
  )
}

export function useAssignments() {
  const ctx = useContext(AssignmentsContext)
  if (!ctx) return { assignments: {}, assign: () => {}, getAssignedResponderId: () => null }
  return ctx
}
