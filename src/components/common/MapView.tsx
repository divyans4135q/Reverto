import { Box, Typography } from '@mui/material';

interface MapViewProps {
  markers?: { lat: number; lng: number; label?: string }[];
  center?: { lat: number; lng: number };
  zoom?: number;
  height?: number | string;
}

export default function MapView({ height = 400 }: MapViewProps) {
  return (
    <Box 
        sx={{ 
            height, 
            width: '100%', 
            bgcolor: 'grey.200', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            borderRadius: 2
        }}
    >
      <Typography color="text.secondary">Map View Placeholder (Integrate Google Maps / Leaflet)</Typography>
    </Box>
  );
}
