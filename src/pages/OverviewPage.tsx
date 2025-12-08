import { Paper, Typography, Box, CircularProgress } from '@mui/material';
import { useStats } from '../hooks/useDashboardData';

export default function OverviewPage() {
  const { data: stats, isLoading } = useStats();

  if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;
  if (!stats) return <Typography>No data available</Typography>;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>Overview Analytics</Typography>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {[
            { title: 'Total Requests', value: stats.totalRequests },
            { title: 'Completed Pickups', value: stats.completedPickups },
            { title: 'Pending Pickups', value: stats.pendingPickups },
            { title: 'Active Riders', value: stats.activeRiders },
            { title: 'Revenue', value: `$${stats.revenue}` },
            { title: 'Refund Cycles', value: stats.refundCycles },
        ].map((stat) => (
          <div key={stat.title}>
            <Paper sx={{ p: 3, display: 'flex', flexDirection: 'column', height: 140 }}>
              <Typography color="text.secondary" gutterBottom>
                {stat.title}
              </Typography>
              <Typography variant="h4" component="div" sx={{ mt: 'auto', fontWeight: 'bold' }}>
                {stat.value}
              </Typography>
            </Paper>
          </div>
        ))}
      </div>
    </Box>
  );
}
