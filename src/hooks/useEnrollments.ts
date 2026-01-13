import { useEffect, useState } from 'react'
import { fetchEnrollments } from '../api/enrollments'
import type { Enrollment } from '../types'

export const useEnrollments = () => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<Error | null>(null)
  const [filteredEnrollments, setFilteredEnrollments] = useState<Enrollment[]>([])
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [textFilter, setTextFilter] = useState<string>('')

  useEffect(() => {
    let result: Enrollment[] = enrollments
    if (statusFilter !== 'all') {
      result = enrollments.filter((e: Enrollment) => e.status === statusFilter)
    }

    const text = textFilter.trim().toLowerCase()
    if (text) {
      result = result.filter((e: Enrollment) => (
        (e.student_name || '').toLowerCase().includes(text) ||
        (e.email || '').toLowerCase().includes(text)
      ))
    }

    setFilteredEnrollments(result)
  }, [statusFilter, enrollments, textFilter])

  useEffect(() => {
    setLoading(true)
    const storageKey = 'enrollments'
    const stored = localStorage.getItem(storageKey)

    if (stored) {
      try {
        const parsedRaw = JSON.parse(stored)
        if (Array.isArray(parsedRaw)) {
          const parsed: Enrollment[] = parsedRaw.map((e) => {
            const obj = e as Record<string, unknown>
            const id = String(obj.id ?? '')
            const student_name = String(obj.student_name ?? '')
            const emailVal = String(obj.email ?? '')
            const workshopVal = String(obj.workshop ?? '')
            const statusVal = String(obj.status ?? 'cancelled')
            const created_at = typeof obj.created_at === 'string' ? new Date(obj.created_at) : (obj.created_at as Date | undefined) ?? new Date()
            return ({ id, student_name, email: emailVal, workshop: workshopVal, status: statusVal as Enrollment['status'], created_at })
          })
          setEnrollments(parsed)
          setLoading(false)
          return
        }
      } catch (err) {
        console.error('Failed to parse enrollments from storage', err)
      }
    }

    fetchEnrollments()
      .then((data) => {
        setEnrollments(data)
        try { localStorage.setItem(storageKey, JSON.stringify(data)) } catch {}
      })
      .catch((err) => setError(err instanceof Error ? err : new Error(String(err))))
      .finally(() => setLoading(false))
  }, [])

  const persist = (next: Enrollment[]) => {
    try { localStorage.setItem('enrollments', JSON.stringify(next)) } catch {}
  }

  const addEnrollment = (enrollment: Enrollment) => {
    setEnrollments((prev) => {
      const normalized: Enrollment = { ...enrollment, created_at: enrollment.created_at instanceof Date ? enrollment.created_at : new Date(enrollment.created_at) }
      const next = [...prev, normalized]
      persist(next)
      return next
    })
  }

  const confirmEnrollment = (id: string) => {
    setEnrollments((prev) => {
      const next = prev.map((e: Enrollment) => e.id === id ? { ...e, status: 'confirmed' } : e)
      persist(next)
      return next
    })
  }

  return {
    enrollments,
    filteredEnrollments,
    loading,
    error,
    statusFilter,
    setStatusFilter,
    textFilter,
    setTextFilter,
    addEnrollment,
    confirmEnrollment,
  }
}
