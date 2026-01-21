// Helper function to create mock resolved complaints for testing
export function createMockResolvedComplaint() {
  const mockComplaint = {
    id: `CMP${Date.now().toString().slice(-8)}`,
    department: 'Roads & Infrastructure',
    category: 'Potholes',
    description: 'Large pothole on Main Street causing vehicle damage and safety hazard.',
    photos: [
      'https://images.unsplash.com/photo-1590859808308-3d2d9c515b1a?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=400&fit=crop'
    ],
    location: {
      latitude: 15.2993,
      longitude: 74.1240,
      address: 'Panaji, Goa, India'
    },
    markedLocation: {
      latitude: 15.2993,
      longitude: 74.1240,
      address: 'Panaji, Goa, India'
    },
    landmark: 'Near City Center Mall',
    status: 'Resolved',
    spamScore: 5,
    flagStatus: 'valid',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
    userName: localStorage.getItem('userName') || 'Test User'
  };

  const storedComplaints = JSON.parse(localStorage.getItem('userComplaints') || '[]');
  storedComplaints.push(mockComplaint);
  localStorage.setItem('userComplaints', JSON.stringify(storedComplaints));
  
  return mockComplaint;
}
