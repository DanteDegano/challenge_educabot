export type Enrollment = {
  id: string
  student_name: string
  email: string
  workshop: string
  status: 'pending' | 'confirmed' | 'cancelled' | string
  created_at: string | Date
}

export type Status = Enrollment['status']
