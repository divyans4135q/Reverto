import { Box, Button, CircularProgress, Typography } from '@mui/material';
import type { Column } from '../components/common/DataTable';
import DataTable from '../components/common/DataTable';
import BadgeStatus from '../components/common/BadgeStatus';
import MapView from '../components/common/MapView';
import { useRiders } from '../hooks/useDashboardData';

const columns: Column[] = [
  { id: 'name', label: 'Rider Name', minWidth: 150 },
  { id: 'phone', label: 'Phone', minWidth: 120 },
  { 
      id: 'status', 
      label: 'Status', 
      minWidth: 120,
      format: (value) => <BadgeStatus status={value} />
  },
  { id: 'earnings', label: 'Earnings', minWidth: 100, format: (val) => `$${val}` },
  { id: 'rating', label: 'Rating', minWidth: 100 },
  { 
      id: 'actions', 
      label: 'Actions', 
      minWidth: 120,
      align: 'right',
      format: () => (
          <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
             <Button size="small" variant="text">Profile</Button>
          </Box>
      )
  },
];

export default function RidersPage() {
    const { data: rows = [], isLoading } = useRiders();

    if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;
  
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>Live Rider Map</Typography>
        <MapView height={300} />
      </Box>
      
      <DataTable 
        title="Rider Management" 
        columns={columns} 
        rows={rows} 
        actions={<Button variant="contained">Add Rider</Button>}
      />
    </Box>
  );
}
