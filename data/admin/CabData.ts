export const cabStats: any = {
  today: {
    totalBooking: "1,248",
    airport: "420",
    outstation: "188",
    localRental: "640",
    onTrip: "182",
    completed: "1,042",
    cancelled: "62",
    activeDrivers: "328",
  },

  week: {
    totalBooking: "8,420",
    airport: "2,840",
    outstation: "1,248",
    localRental: "4,332",   
    onTrip: "684",
    completed: "7,220",
    cancelled: "182",
    activeDrivers: "1,240",
  },

  month: {
    totalBooking: "24,840",
    airport: "8,920",
    outstation: "4,820",
    localRental: "11,100",
    onTrip: "2,420",
    completed: "22,480",
    cancelled: "684",
    activeDrivers: "3,820",
  },

  year: {
    totalBooking: "1.8L",
    airport: "64K",
    outstation: "38K",
    localRental: "82K",
    onTrip: "12K",
    completed: "1.5L",
    cancelled: "8.2K",
    activeDrivers: "18K",
  },
};

export const rideAnalyticsData: any = {
  today: [
    { name: "6 AM", rides: 120 },
    { name: "9 AM", rides: 240 },
    { name: "12 PM", rides: 380 },
    { name: "3 PM", rides: 300 },
    { name: "6 PM", rides: 520 },
    { name: "9 PM", rides: 410 },
  ],

  week: [
    { name: "Mon", rides: 1200 },
    { name: "Tue", rides: 1480 },
    { name: "Wed", rides: 1820 },
    { name: "Thu", rides: 1640 },
    { name: "Fri", rides: 2240 },
    { name: "Sat", rides: 2820 },
    { name: "Sun", rides: 2480 },
  ],

  month: [
    { name: "Week 1", rides: 6200 },
    { name: "Week 2", rides: 8200 },
    { name: "Week 3", rides: 10200 },
    { name: "Week 4", rides: 12400 },
  ],

  year: [
    { name: "Jan", rides: 42000 },
    { name: "Mar", rides: 56000 },
    { name: "May", rides: 74000 },
    { name: "Jul", rides: 92000 },
    { name: "Sep", rides: 118000 },
    { name: "Dec", rides: 142000 },
  ],
};

export const tripStatusData = [
  {
    name: "Completed",
    value: 72,
    color: "#10b981",
  },

  {
    name: "On Trip",
    value: 14,
    color: "#2563eb",
  },

  {
    name: "Cancelled",
    value: 8,
    color: "#ef4444",
  },

  {
    name: "Pending",
    value: 6,
    color: "#f59e0b",
  },
];

export const zoneTrips = [
  {
    zone: "Mumbai Airport",
    rides: 4200,
    growth: "+14%",
  },

  {
    zone: "BKC",
    rides: 3200,
    growth: "+11%",
  },

  {
    zone: "Andheri",
    rides: 2840,
    growth: "+8%",
  },

  {
    zone: "Navi Mumbai",
    rides: 2480,
    growth: "+7%",
  },
];

export const driverAnalytics = [
  {
    status: "Available Drivers",
    count: 842,
    color: "emerald",
  },

  {
    status: "Drivers On Trip",
    count: 420,
    color: "blue",
  },

  {
    status: "Offline Drivers",
    count: 118,
    color: "red",
  },
];

export const paymentAnalytics = [
  {
    method: "UPI",
    value: 48,
  },

  {
    method: "Card",
    value: 24,
  },

  {
    method: "Cash",
    value: 18,
  },

  {
    method: "Wallet",
    value: 10,
  },
];

export const recentCabBookings = [
  {
    customer: "Rahul Sharma",
    pickup: "Mumbai Airport",
    drop: "BKC",
    cab: "Sedan",
    amount: "₹820",
    status: "Completed",
  },

  {
    customer: "Priya Patel",
    pickup: "Andheri",
    drop: "Pune",
    cab: "SUV",
    amount: "₹4,200",
    status: "On Trip",
  },

  {
    customer: "Amit Kumar",
    pickup: "Navi Mumbai",
    drop: "Lower Parel",
    cab: "Mini",
    amount: "₹620",
    status: "Cancelled",
  },

  {
    customer: "Neha Singh",
    pickup: "Bandra",
    drop: "Airport",
    cab: "Prime",
    amount: "₹1,140",
    status: "Completed",
  },
];