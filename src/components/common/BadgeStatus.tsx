import { Chip } from '@mui/material';

type StatusType = 'pending' | 'completed' | 'cancelled' | 'active' | 'inactive' | 'success' | 'warning' | 'error';

interface BadgeStatusProps {
    status: string;
    type?: StatusType;
}

const getColor = (status: string): "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning" => {
    const s = status.toLowerCase();
    if (s === 'completed' || s === 'active' || s === 'approved') return 'success';
    if (s === 'pending' || s === 'processing') return 'warning';
    if (s === 'cancelled' || s === 'rejected' || s === 'inactive') return 'error';
    if (s === 'assigned' || s === 'picked up') return 'info';
    return 'default';
};

export default function BadgeStatus({ status }: BadgeStatusProps) {
  return (
    <Chip 
        label={status} 
        color={getColor(status)} 
        size="small" 
        variant="filled" // or defined variant/sx
        sx={{ textTransform: 'capitalize', fontWeight: 600 }}
    />
  );
}
