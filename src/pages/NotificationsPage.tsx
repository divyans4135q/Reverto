import { Box, Button, CircularProgress, Paper, Typography, List, ListItem, ListItemText, Divider } from '@mui/material';
import { useNotifications } from '../hooks/useDashboardData';

export default function NotificationsPage() {
    const { data: notifications = [], isLoading } = useNotifications();

    if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  return (
    <Box>
       <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
         <Typography variant="h4" sx={{ fontWeight: 'bold' }}>Notifications</Typography>
         <Button variant="contained">Create Announcement</Button>
       </Box>
       
       <Paper>
           <List>
               {notifications.map((item, index) => (
                   <div key={item.id}>
                       <ListItem alignItems="flex-start">
                           <ListItemText
                               primary={<Typography variant="h6">{item.title}</Typography>}
                               secondary={
                                   <Box>
                                       <Typography component="span" variant="body2" color="text.primary">
                                            {item.date}
                                       </Typography>
                                       {" — "}{item.message}
                                   </Box>
                               }
                           />
                       </ListItem>
                       {index < notifications.length - 1 && <Divider component="li" />}
                   </div>
               ))}
           </List>
       </Paper>
    </Box>
  );
}
