import React, { useState } from "react"
import { TextField, Button, Box, Typography, Paper, Alert } from "@mui/material"
import type { Enrollment } from '../types'

type Props = {
    onCreate: (enrollment: Enrollment) => void
    onStatusFilterChange?: (status: string) => void
}

export const NewEnrollmentForm: React.FC<Props> = ({ onCreate, onStatusFilterChange }) => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [workshop, setWorkshop] = useState("")

    const allowedPending = [
        'React Basics',
        'Advanced TypeScript',
        'Node.js Fundamentals',
    ]

    const normalize = (s: string) => s.trim().toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ')
    const normalizedWorkshop = normalize(workshop)
    const normalizedAllowed = allowedPending.map(normalize)
        const nameHasAt = name.includes('@')
        const nameHasDigit = /\d/.test(name)
        const nameHasSymbol = /[^A-Za-zÀ-ÿ0-9\s'-]/.test(name)
        const nameInvalid = nameHasAt || nameHasDigit || nameHasSymbol
    const allowedEmailDomains = [
        'gmail.com',
        'outlook.com',
        'hotmail.com',
        'yahoo.com',
        'icloud.com',
        'me.com',
        'mac.com',
        'aol.com',
    ]
    const emailDomain = (() => {
        const v = email.trim().toLowerCase()
        const idx = v.lastIndexOf('@')
        return idx > -1 ? v.slice(idx + 1) : ''
    })()
    const emailInvalid = email.trim() !== '' && !allowedEmailDomains.includes(emailDomain)
    const isWorkshopValid = workshop.trim() === '' || normalizedAllowed.includes(normalizedWorkshop)
    const computedStatus = nameInvalid || emailInvalid ? 'cancelled' : (workshop.trim() === '' ? '' : (normalizedAllowed.includes(normalizedWorkshop) ? 'pending' : 'cancelled'))

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!name || !email || !workshop) return

        // allow submission even if workshop is invalid (we still show alerts and compute status)

        const status = nameInvalid ? 'cancelled' : (normalizedAllowed.includes(normalizedWorkshop) ? 'pending' : 'cancelled')

        const newEnrollment: Enrollment = {
            id: crypto.randomUUID(),
            student_name: name,
            email,
            workshop,
            status,
            created_at: new Date().toISOString(),
        }

        onCreate(newEnrollment)
        if (status === 'cancelled' && typeof onStatusFilterChange === 'function') {
            onStatusFilterChange('cancelled')
        }
        setName("")
        setEmail("")
        setWorkshop("")
    }

    return (
        <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>New Enrollment</Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                    label="Name"
                    variant="outlined"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    fullWidth
                />
                <TextField
                    label="Email"
                    type="email"
                    variant="outlined"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    fullWidth
                />
                {email.trim() !== '' && emailInvalid && (
                    <Alert severity="error">El correo no pertenece a proveedores permitidos (Gmail, Outlook/Hotmail, Yahoo, iCloud, AOL). La inscripción será creada con estado 'cancelled'.</Alert>
                )}
                <TextField
                    label="Workshop"
                    variant="outlined"
                    value={workshop}
                    onChange={(e) => setWorkshop(e.target.value)}
                    required
                    helperText="Only React Basics, Advanced TypeScript and Node.js Fundamentals will be created with status 'pending'."
                    fullWidth
                />
                {workshop.trim() !== '' && !isWorkshopValid && (
                    <Alert severity="error">El workshop no es válido. Solo React Basics, Advanced TypeScript y Node.js Fundamentals pueden crearse con estado 'pending'.</Alert>
                )}

                {nameInvalid && (
                    <Alert severity="error">El nombre contiene '@' — la inscripción será creada con estado 'cancelled'.</Alert>
                )}

                {workshop.trim() !== '' && (
                    <Typography variant="body2">
                        Estado calculado: {' '}
                        <Box component="span" sx={{ color: computedStatus === 'pending' ? 'success.main' : 'error.main', fontWeight: 'bold' }}>
                            {computedStatus || '-'}
                        </Box>
                    </Typography>
                )}
                <Button type="submit" variant="contained" color="primary">
                    Create
                </Button>
            </Box>
        </Paper>
    )
}
