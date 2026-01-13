import React from 'react'
import {
  Button,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material'
import type { Enrollment } from '../types'

type Props = {
  enrollments: Enrollment[]
  onConfirm: (id: string) => void
}

const getStatusColor = (status: string): 'default' | 'success' | 'warning' | 'error' => {
  switch (status) {
    case 'confirmed':
      return 'success'
    case 'pending':
      return 'warning'
    case 'cancelled':
      return 'error'
    default:
      return 'default'
  }
}

export const EnrollmentsTable: React.FC<Props> = ({ enrollments, onConfirm }) => {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="enrollments table">
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Workshop</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {enrollments.map((enrollment: Enrollment) => (
            <TableRow
              key={enrollment.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {enrollment.student_name}
              </TableCell>
              <TableCell>{enrollment.email}</TableCell>
              <TableCell>{enrollment.workshop}</TableCell>
              <TableCell>
                <Chip
                  label={enrollment.status}
                  color={getStatusColor(enrollment.status)}
                  size="small"
                />
              </TableCell>
              <TableCell>{(enrollment.created_at instanceof Date ? enrollment.created_at : new Date(enrollment.created_at)).toLocaleDateString()}</TableCell>
              <TableCell>
                {enrollment.status === 'pending' && (
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => onConfirm(enrollment.id)}
                  >
                    Confirm
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
