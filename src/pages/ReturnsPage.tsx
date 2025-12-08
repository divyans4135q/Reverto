import { Box, Button, CircularProgress } from '@mui/material';
import type { Column } from '../components/common/DataTable';
import DataTable from '../components/common/DataTable';
import BadgeStatus from '../components/common/BadgeStatus';
import { useReturns } from '../hooks/useDashboardData';

const columns: Column[] = [
  { id: 'id', label: 'Order ID', minWidth: 100 },
  { id: 'customer', label: 'Customer', minWidth: 150 },
  { id: 'pickupAddress', label: 'Pickup Address', minWidth: 200 },
  { 
      id: 'status', 
      label: 'Status', 
      minWidth: 120,
      format: (value) => <BadgeStatus status={value} />
  },
  { id: 'rider', label: 'Assigned Rider', minWidth: 150 },
  { id: 'date', label: 'Date', minWidth: 120 },
  { 
      id: 'actions', 
      label: 'Actions', 
      minWidth: 100,
      align: 'right',
      format: () => (
          <Button size="small" variant="text">View</Button>
      )
  },
];

export default function ReturnsPage() {
  const { data: rows = [], isLoading } = useReturns();

  if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  return (
    <Box>
       <DataTable 
        title="Return Orders" 
        columns={columns} 
        rows={rows} 
        actions={<Button variant="contained">Export CSV</Button>}
       />
    </Box>
  );
}
