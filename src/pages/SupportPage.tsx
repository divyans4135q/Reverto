import { Box, Button, CircularProgress } from '@mui/material';
import type { Column } from '../components/common/DataTable';
import DataTable from '../components/common/DataTable';
import BadgeStatus from '../components/common/BadgeStatus';
import { useSupportTickets } from '../hooks/useDashboardData';

const columns: Column[] = [
  { id: 'id', label: 'Ticket ID', minWidth: 100 },
  { id: 'subject', label: 'Subject', minWidth: 200 },
  { id: 'user', label: 'User', minWidth: 150 },
  { 
      id: 'priority', 
      label: 'Priority', 
      minWidth: 120,
      format: (val) => <span className={val === 'High' ? 'text-red-600 font-bold' : ''}>{val}</span>
  },
  { 
      id: 'status', 
      label: 'Status', 
      minWidth: 120,
      format: (value) => <BadgeStatus status={value} />
  },
  { id: 'date', label: 'Date', minWidth: 120 },
  { 
      id: 'actions', 
      label: 'Actions', 
      minWidth: 120,
      align: 'right',
      format: () => (
          <Button size="small" variant="outlined">Resolve</Button>
      )
  },
];

export default function SupportPage() {
    const { data: rows = [], isLoading } = useSupportTickets();

    if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  return (
    <Box>
      <DataTable 
        title="Support Center" 
        columns={columns} 
        rows={rows} 
        actions={<Button variant="contained">New Ticket</Button>}
      />
    </Box>
  );
}
