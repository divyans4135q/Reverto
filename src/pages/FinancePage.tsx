import { Box, Paper, Typography } from '@mui/material';

export default function FinancePage() {
  return (
    <Box>
       <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>Finance & Payouts</Typography>
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Paper sx={{ p: 3 }}>
                <Typography color="text.secondary">Total Revenue</Typography>
                <Typography variant="h4" sx={{ fontWeight: 'bold', mt: 1 }}>$152,000</Typography>
            </Paper>
            <Paper sx={{ p: 3 }}>
                <Typography color="text.secondary">Pending Payouts</Typography>
                <Typography variant="h4" sx={{ fontWeight: 'bold', mt: 1 }}>$12,450</Typography>
            </Paper>
            <Paper sx={{ p: 3 }}>
                <Typography color="text.secondary">Net Profit</Typography>
                <Typography variant="h4" sx={{ fontWeight: 'bold', mt: 1 }}>$45,200</Typography>
            </Paper>
       </div>
       <Paper sx={{ p: 4 }}>
           <Typography variant="h6" gutterBottom>Recent Transactions</Typography>
           <Typography color="text.secondary">Transaction history table placeholder...</Typography>
       </Paper>
    </Box>
  );
}
