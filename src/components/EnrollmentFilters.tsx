import React from "react"
import { FormControl, InputLabel, Select, MenuItem, Box, TextField } from "@mui/material"

type Props = {
    currentFilter: string
    onFilterChange: (filter: string) => void
    textFilter: string
    onTextFilterChange: (text: string) => void
}

export const EnrollmentFilters: React.FC<Props> = ({
    currentFilter,
    onFilterChange,
    textFilter,
    onTextFilterChange,
}) => {
    return (
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Box sx={{ minWidth: 160 }}>
                <FormControl fullWidth>
                    <InputLabel id="status-filter-label">Filter by Status</InputLabel>
                    <Select
                        labelId="status-filter-label"
                        id="status-filter"
                        value={currentFilter}
                        label="Filter by Status"
                        onChange={(e) => onFilterChange(e.target.value)}
                    >
                        <MenuItem value="all">All</MenuItem>
                        <MenuItem value="pending">Pending</MenuItem>
                        <MenuItem value="confirmed">Confirmed</MenuItem>
                        <MenuItem value="cancelled">Cancelled</MenuItem>
                    </Select>
                </FormControl>
            </Box>
            <TextField
                label="Search name or email"
                variant="outlined"
                value={textFilter}
                onChange={(e) => onTextFilterChange(e.target.value)}
                size="small"
            />
        </Box>
    )
}
