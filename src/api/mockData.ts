export const mockStats = {
  totalRequests: 1234,
  completedPickups: 856,
  pendingPickups: 45,
  activeRiders: 12,
  revenue: 15430,
  refundCycles: 89,
};

export const mockReturns = [
  { id: 'ORD-001', customer: 'John Doe', pickupAddress: '123 Main St', status: 'Pending', rider: '-', date: '2025-10-24' },
  { id: 'ORD-002', customer: 'Jane Smith', pickupAddress: '456 Oak Ave', status: 'In Transit', rider: 'Mike Ross', date: '2025-10-24' },
  { id: 'ORD-003', customer: 'Bob Johnson', pickupAddress: '789 Pine Ln', status: 'Completed', rider: 'Harvey Specter', date: '2025-10-23' },
];

export const mockRiders = [
  { id: 'RID-001', name: 'Mike Ross', phone: '555-0101', status: 'Active', earnings: 1200, rating: 4.8 },
  { id: 'RID-002', name: 'Harvey Specter', phone: '555-0102', status: 'Offline', earnings: 3400, rating: 4.9 },
  { id: 'RID-003', name: 'Louis Litt', phone: '555-0103', status: 'Active', earnings: 800, rating: 4.5 },
];

export const mockSellers = [
  { id: 'SEL-001', name: 'TechStore Inc', plan: 'Premium', returns: 150, revenue: 5000 },
  { id: 'SEL-002', name: 'FashionHub', plan: 'Basic', returns: 45, revenue: 1200 },
];

export const mockHubs = [
  { id: 'HUB-001', name: 'Central Hub', location: 'Downtown', manager: 'Donna Paulsen', activeRiders: 15 },
  { id: 'HUB-002', name: 'North Hub', location: 'Northside', manager: 'Jessica Pearson', activeRiders: 8 },
];

export const mockSupportTickets = [
    { id: 'TCK-001', subject: 'Late Pickup', user: 'John Doe', status: 'Open', priority: 'High', date: '2025-10-25' },
    { id: 'TCK-002', subject: 'Wrong Refund Amount', user: 'Jane Smith', status: 'Resolved', priority: 'Medium', date: '2025-10-23' },
];

export const mockNotifications = [
    { id: 'NOT-001', title: 'System Maintenance', message: 'Scheduled maintenance at midnight.', date: '2025-10-25' },
    { id: 'NOT-002', title: 'New Rider Policies', message: 'Updated insurance policies for all riders.', date: '2025-10-24' },
];
