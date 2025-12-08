import { Box, Paper, Typography, Switch, FormControlLabel, Button, TextField } from '@mui/material';

export default function SettingsPage() {
  return (
    <Box>
       <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>Platform Settings</Typography>
       
       <Paper sx={{ p: 4, mb: 4 }}>
           <Typography variant="h6" sx={{ mb: 3 }}>General Configuration</Typography>
           <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, maxWidth: 600 }}>
             <TextField label="Platform Name" defaultValue="FlipBack Admin" />
             <TextField label="Support Email" defaultValue="support@flipback.com" />
             <FormControlLabel control={<Switch defaultChecked />} label="Enable New Rider Registration" />
             <FormControlLabel control={<Switch defaultChecked />} label="Enable Email Notifications" />
             <Button variant="contained" sx={{ width: 'fit-content' }}>Save Changes</Button>
           </Box>
       </Paper>

       <Paper sx={{ p: 4 }}>
           <Typography variant="h6" sx={{ mb: 3 }}>Roles & Permissions</Typography>
           <Typography color="text.secondary">Role management implementation...</Typography>
       </Paper>
    </Box>
  );
}
