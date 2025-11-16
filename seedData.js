// Initial seed data for mock backend

const seedData = {
  players: [
    { id: "P001", name: "Rahul Sharma", phone: "9876543210", sport: "Football" },
    { id: "P002", name: "Aditi Sen", phone: "9988776655", sport: "Swimming" }
  ],

  coaches: [
    { id: "C001", name: "Arjun Mehra", sport: "Football", availability: "Mon,Wed,Fri" },
    { id: "C002", name: "Neha Gupta", sport: "Tennis", availability: "Tue,Thu" }
  ],

  bookings: [
    { id: "B001", player: "P001", sport: "Football", date: "2025-03-05", time: "06:30", status: "Confirmed" },
    { id: "B002", player: "P002", sport: "Swimming", date: "2025-03-06", time: "05:00", status: "Pending" }
  ],

  sessions: [
    { id: "S001", player: "P001", sport: "Football", date: "2025-03-04", status: "Completed" },
    { id: "S002", player: "P001", sport: "Tennis", date: "2025-03-06", status: "Upcoming" }
  ],

  performance: {
    P001: { attended: 14, total: 16, hours: 22, weekly: [2,3,1,4,2,0,2] }
  },

  users: [
    { username: "admin", password: "admin123", role: "admin" },
    { username: "rahul", password: "rahul123", role: "player", playerId: "P001" }
  ]
};
