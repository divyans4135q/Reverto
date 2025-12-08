import { Box, Button, CircularProgress } from '@mui/material';
import type { Column } from '../components/common/DataTable';
import DataTable from '../components/common/DataTable';
import { useSellers } from '../hooks/useDashboardData';

const columns: Column[] = [
  { id: 'name', label: 'Seller Name', minWidth: 150 },
  { id: 'plan', label: 'Subscription Plan', minWidth: 150 },
  { id: 'returns', label: 'Total Returns', minWidth: 120 },
  { id: 'revenue', label: 'Revenue Generated', minWidth: 150, format: (val) => `$${val}` },
  { 
      id: 'actions', 
      label: 'Actions', 
      minWidth: 120,
      align: 'right',
      format: () => (
          <Button size="small" variant="text">Details</Button>
      )
  },
];

export default function SellersPage() {
    const { data: rows = [], isLoading } = useSellers();

    if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  return (
    <Box>
      <DataTable 
        title="Seller Management" 
        columns={columns} 
        rows={rows} 
        actions={<Button variant="contained">Onboard Seller</Button>}
      />
    </Box>
  );
}
