import { Box, Button, CircularProgress, Typography } from '@mui/material';
import type { Column } from '../components/common/DataTable';
import DataTable from '../components/common/DataTable';
import MapView from '../components/common/MapView';
import { useHubs } from '../hooks/useDashboardData';

const columns: Column[] = [
  { id: 'name', label: 'Hub Name', minWidth: 150 },
  { id: 'location', label: 'Location', minWidth: 150 },
  { id: 'manager', label: 'Hub Manager', minWidth: 150 },
  { id: 'activeRiders', label: 'Active Riders', minWidth: 120 },
  { 
      id: 'actions', 
      label: 'Actions', 
      minWidth: 120,
      align: 'right',
      format: () => (
          <Button size="small" variant="text">Edit</Button>
      )
  },
];

export default function HubsPage() {
    const { data: rows = [], isLoading } = useHubs();

    if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>Hub Geolocation</Typography>
        <MapView height={300} />
      </Box>

      <DataTable 
        title="Courier Hub Management" 
        columns={columns} 
        rows={rows} 
        actions={<Button variant="contained">Create Hub</Button>}
      />
    </Box>
  );
}
