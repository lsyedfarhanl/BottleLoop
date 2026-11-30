// Mock Data and Default Store for BottleBack LPU
const DEFAULT_BOTTLEBACK_DATA = {
  // Current Student Demo Profile
  currentUser: {
    id: "lpu_11904523",
    name: "Aarav Sharma",
    regNo: "12115682",
    program: "B.Tech Computer Science & Engg",
    hostel: "Boys Hostel 3 (BH-3)",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=256",
    pointsBalance: 340,
    totalBottlesVerified: 68,
    currentStreak: 6,
    longestStreak: 14,
    lastCheckInDate: "2026-11-29",
    co2SavedKg: 5.44, // approx 0.08 kg per PET bottle
    plasticDivertedKg: 1.70, // approx 25g per bottle
    nextRewardThreshold: 400
  },

  // 5 Featured Partner Zones + Veggie Grill
  partnerZones: [
    {
      id: "zone-mfc",
      name: "Main Food Court",
      location: "Central Academic Block Concourse, Ground Floor",
      shortDesc: "The bustling core of LPU dining featuring multi-cuisine quick service and hot meals.",
      approxCoord: [31.2538, 75.7032],
      rating: 4.6,
      openHours: "09:00 AM - 10:30 PM",
      category: "Multi-Cuisine & Fast Food",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800",
      isFeatured: true,
      tags: ["High Capacity", "Pocket Friendly", "Thalis & Meals"],
      offers: [
        {
          id: "off-mfc-1",
          title: "Flat ₹50 OFF on Deluxe Thali",
          pointsCost: 120,
          originalPrice: 180,
          discountText: "Save ₹50",
          validTill: "2026-12-15",
          outletName: "Punjab Flavours @ Main FC",
          terms: "Valid on orders above ₹150. One coupon per order."
        },
        {
          id: "off-mfc-2",
          title: "Buy 1 Fresh Lime / Mojito Get 1 Free",
          pointsCost: 80,
          originalPrice: 90,
          discountText: "BOGO Free Drink",
          validTill: "2026-12-20",
          outletName: "Juice Nation @ Main FC",
          terms: "Applicable on mocktails and iced fruit coolers."
        }
      ]
    },
    {
      id: "zone-nk56",
      name: "N.K. Food Court, Block 56",
      location: "Near Block 56 Engineering & Polytechnic Quadrangle",
      shortDesc: "Famous for steaming parathas, tandoori wraps, rolls, and afternoon chai breaks.",
      approxCoord: [31.2562, 75.7048],
      rating: 4.8,
      openHours: "08:30 AM - 11:00 PM",
      category: "Wraps, Parathas & North Indian",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800",
      isFeatured: true,
      tags: ["Student Favourite", "Block 56 Special", "Night Canteen"],
      offers: [
        {
          id: "off-nk-1",
          title: "Free Paneer/Chicken Roll Upgrade",
          pointsCost: 100,
          originalPrice: 130,
          discountText: "Save ₹40",
          validTill: "2026-12-18",
          outletName: "Kathi & Kulcha Corner",
          terms: "Buy any jumbo roll and get double filling or beverage combo."
        },
        {
          id: "off-nk-2",
          title: "20% OFF on Special Tandoori Platter",
          pointsCost: 150,
          originalPrice: 220,
          discountText: "20% Discount",
          validTill: "2026-12-25",
          outletName: "Amritsari Tadka 56",
          terms: "Valid on dine-in after 4:00 PM."
        }
      ]
    },
    {
      id: "zone-unimall",
      name: "Uni-Mall / Uni-Centre",
      location: "Uni-Mall Arcade, 1st & 2nd Floor Dining Plaza",
      shortDesc: "The prime on-campus commercial hub offering branded bakeries, milkshakes, and pizza cafes.",
      approxCoord: [31.2520, 75.7020],
      rating: 4.7,
      openHours: "10:00 AM - 10:00 PM",
      category: "Bakery, Pizza & Beverages",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
      isFeatured: true,
      tags: ["Air Conditioned", "Branded Outlets", "Weekend Hangout"],
      offers: [
        {
          id: "off-um-1",
          title: "Free Belgian Chocolate Waffle on ₹250+",
          pointsCost: 160,
          originalPrice: 140,
          discountText: "Free Dessert (₹140 value)",
          validTill: "2026-12-22",
          outletName: "The Sweet Spot Uni-Mall",
          terms: "Valid on a minimum invoice value of ₹250."
        },
        {
          id: "off-um-2",
          title: "Flat ₹75 OFF on Large Farmhouse Pizza",
          pointsCost: 140,
          originalPrice: 320,
          discountText: "Save ₹75",
          validTill: "2026-12-30",
          outletName: "Crust & Crave Pizza",
          terms: "Valid on all 11-inch crust pizzas."
        }
      ]
    },
    {
      id: "zone-b41",
      name: "Kitchen Ette Food and Drinks, Block 41",
      location: "Block 41 Courtyard (Near School of Architecture)",
      shortDesc: "Popular student dine-in spot with continental pastas, burgers, and soothing shakes.",
      approxCoord: [31.2545, 75.7060],
      rating: 4.5,
      openHours: "09:30 AM - 10:00 PM",
      category: "Continental, Pastas & Shakes",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
      isFeatured: true,
      tags: ["Block 41 Courtyard", "Cozy Ambience", "Pastas & Fries"],
      offers: [
        {
          id: "off-b41-1",
          title: "Buy White Sauce Pasta, Get Iced Tea at ₹10",
          pointsCost: 90,
          originalPrice: 210,
          discountText: "Save ₹60",
          validTill: "2026-12-14",
          outletName: "Kitchen Ette Kitchen",
          terms: "Valid on all pasta bowls."
        },
        {
          id: "off-b41-2",
          title: "25% OFF on Gourmet Veg/Chicken Burgers",
          pointsCost: 110,
          originalPrice: 160,
          discountText: "25% OFF",
          validTill: "2026-12-28",
          outletName: "Kitchen Ette Grill",
          terms: "Includes french fries side with burger purchase."
        }
      ]
    },
    {
      id: "zone-ccd15a",
      name: "Café Coffee Day, Block 15A",
      location: "Block 15A Promenade, Ground Floor Entrance",
      shortDesc: "High-energy coffee destination for study sessions, meetings, cold brews, and toasted sandwiches.",
      approxCoord: [31.2512, 75.7045],
      rating: 4.6,
      openHours: "08:00 AM - 11:30 PM",
      category: "Artisan Coffee, Frappes & Snacks",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800",
      isFeatured: true,
      tags: ["Study Spot", "Power Sockets", "Premium Coffee"],
      offers: [
        {
          id: "off-ccd-1",
          title: "Complimentary Cookie with Large Cappuccino",
          pointsCost: 75,
          originalPrice: 60,
          discountText: "Free Bakery Item",
          validTill: "2026-12-19",
          outletName: "CCD Block 15A",
          terms: "Present verified coupon code at barista counter before billing."
        },
        {
          id: "off-ccd-2",
          title: "Flat 20% OFF on Devils Own & Frappes",
          pointsCost: 130,
          originalPrice: 220,
          discountText: "20% Cold Coffee Discount",
          validTill: "2026-12-31",
          outletName: "CCD Block 15A",
          terms: "Valid on all signature cold beverages."
        }
      ]
    },
    {
      id: "zone-veggiegrill",
      name: "Veggie Grill (Near Boys Hostel 1)",
      location: "Near Boys Hostel 1 (BH-1) Gate & Sports Arena",
      shortDesc: "Late evening healthy grill, soya chaap, paneer tikka, and fresh juices.",
      approxCoord: [31.2575, 75.7015],
      rating: 4.9,
      openHours: "04:00 PM - 01:00 AM",
      category: "Grill, Tandoori & Healthy Bites",
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800",
      isFeatured: false,
      isFuturePartner: true,
      tags: ["Hostel Favorite", "Late Night", "High Protein"],
      offers: [
        {
          id: "off-vg-1",
          title: "Special Late-Night Grill Combo: 15% OFF",
          pointsCost: 95,
          originalPrice: 190,
          discountText: "Save ₹30",
          validTill: "2026-12-24",
          outletName: "Veggie Grill BH-1",
          terms: "Special student partner voucher for evening hostel dining."
        }
      ]
    }
  ],

  // Registered Campus Disposal Points (For Check-in)
  campusDisposalPoints: [
    { id: "DISP-LPU-01", name: "Uni-Mall Central Quad Bin #1", code: "LPU-BIN-UM01", zone: "Uni-Mall" },
    { id: "DISP-LPU-02", name: "Main Food Court East Bin #3", code: "LPU-BIN-MFC03", zone: "Main Food Court" },
    { id: "DISP-LPU-03", name: "Block 56 Engineering Entrance", code: "LPU-BIN-B5601", zone: "Block 56" },
    { id: "DISP-LPU-04", name: "Block 41 Architecture Courtyard", code: "LPU-BIN-B4102", zone: "Block 41" },
    { id: "DISP-LPU-05", name: "Block 15A CCD Pathway Point", code: "LPU-BIN-B15A01", zone: "Block 15A" },
    { id: "DISP-LPU-06", name: "BH-1 to BH-3 Central Walkway", code: "LPU-BIN-BH104", zone: "Boys Hostels" },
    { id: "DISP-LPU-07", name: "Central Library Lawns Bin #2", code: "LPU-BIN-LIB02", zone: "Central Library" }
  ],

  // Student Check-In Activity Records
  checkIns: [
    {
      id: "chk-901",
      userId: "lpu_11904523",
      studentName: "Aarav Sharma",
      qrCode: "LPU-BIN-MFC03",
      locationName: "Main Food Court East Bin #3",
      bottlesCount: 2,
      timestamp: "2026-11-29 18:42",
      date: "2026-11-29",
      status: "verified", // pending, verified, rejected
      pointsAwarded: 10,
      verificationNote: "Automated scan validated + disposal point active"
    },
    {
      id: "chk-892",
      userId: "lpu_11904523",
      studentName: "Aarav Sharma",
      qrCode: "LPU-BIN-B5601",
      locationName: "Block 56 Engineering Entrance",
      bottlesCount: 3,
      timestamp: "2026-11-28 13:15",
      date: "2026-11-28",
      status: "verified",
      pointsAwarded: 15,
      verificationNote: "Verified by campus demo audit"
    },
    {
      id: "chk-879",
      userId: "lpu_11904523",
      studentName: "Aarav Sharma",
      qrCode: "LPU-BIN-UM01",
      locationName: "Uni-Mall Central Quad Bin #1",
      bottlesCount: 1,
      timestamp: "2026-11-27 19:10",
      date: "2026-11-27",
      status: "verified",
      pointsAwarded: 5,
      verificationNote: "Verified demo entry"
    },
    {
      id: "chk-860",
      userId: "lpu_11904523",
      studentName: "Aarav Sharma",
      qrCode: "LPU-BIN-B4102",
      locationName: "Block 41 Architecture Courtyard",
      bottlesCount: 2,
      timestamp: "2026-11-26 12:30",
      date: "2026-11-26",
      status: "verified",
      pointsAwarded: 10,
      verificationNote: "Verified demo entry"
    },
    {
      id: "chk-851",
      userId: "lpu_11904523",
      studentName: "Aarav Sharma",
      qrCode: "LPU-BIN-B15A01",
      locationName: "Block 15A CCD Pathway Point",
      bottlesCount: 2,
      timestamp: "2026-11-25 17:05",
      date: "2026-11-25",
      status: "verified",
      pointsAwarded: 10,
      verificationNote: "Verified demo entry"
    },
    {
      id: "chk-834",
      userId: "lpu_11904523",
      studentName: "Aarav Sharma",
      qrCode: "LPU-BIN-BH104",
      locationName: "BH-1 to BH-3 Central Walkway",
      bottlesCount: 3,
      timestamp: "2026-11-24 21:10",
      date: "2026-11-24",
      status: "verified",
      pointsAwarded: 15,
      verificationNote: "Verified demo entry"
    },
    {
      id: "chk-820",
      userId: "lpu_11904523",
      studentName: "Aarav Sharma",
      qrCode: "LPU-BIN-MFC03",
      locationName: "Main Food Court East Bin #3",
      bottlesCount: 1,
      timestamp: "2026-11-22 14:02",
      date: "2026-11-22",
      status: "rejected",
      pointsAwarded: 0,
      verificationNote: "Duplicate test scan detected within same time window"
    }
  ],

  // Student Coupons (Wallet)
  userCoupons: [
    {
      id: "CPN-MFC-5092",
      offerId: "off-mfc-1",
      title: "Flat ₹50 OFF on Deluxe Thali",
      outletName: "Punjab Flavours @ Main FC",
      discountText: "Save ₹50",
      code: "LPU-THALI-5092",
      pointsSpent: 120,
      claimedAt: "2026-11-25",
      validTill: "2026-12-15",
      status: "available", // available, redeemed, expired
      redeemedAt: null
    },
    {
      id: "CPN-CCD-2184",
      offerId: "off-ccd-1",
      title: "Complimentary Cookie with Large Cappuccino",
      outletName: "CCD Block 15A",
      discountText: "Free Cookie",
      code: "LPU-CCD-COOKIE",
      pointsSpent: 75,
      claimedAt: "2026-11-22",
      validTill: "2026-12-10",
      status: "redeemed",
      redeemedAt: "2026-11-24 16:30"
    }
  ],

  // Leaderboard (Weekly & All-Time)
  leaderboardWeekly: [
    { rank: 1, name: "Harpreet Singh", regNo: "12003891", dept: "CSE", bottles: 28, points: 140, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150", badge: "Campus Champion 🥇" },
    { rank: 2, name: "Simran Kaur", regNo: "12104928", dept: "BioTech", bottles: 24, points: 120, avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150", badge: "Eco Warrior 🥈" },
    { rank: 3, name: "Tanya Verma", regNo: "12219482", dept: "Architecture", bottles: 22, points: 110, avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=150", badge: "Green Star 🥉" },
    { rank: 4, name: "Aarav Sharma (You)", regNo: "12115682", dept: "CSE", bottles: 19, points: 95, avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150", badge: "Streak Master 🔥", isCurrentUser: true },
    { rank: 5, name: "Rohit Deshmukh", regNo: "12109845", dept: "Mechanical", bottles: 18, points: 90, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150", badge: "Eco Saver" },
    { rank: 6, name: "Divya Nambiar", regNo: "12204511", dept: "BBA", bottles: 16, points: 80, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150", badge: "Green Scout" }
  ],

  leaderboardAllTime: [
    { rank: 1, name: "Simran Kaur", regNo: "12104928", dept: "BioTech", bottles: 246, points: 1230, avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150", badge: "LPU Legend 🏆" },
    { rank: 2, name: "Harpreet Singh", regNo: "12003891", dept: "CSE", bottles: 210, points: 1050, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150", badge: "Master Recycler 🌿" },
    { rank: 3, name: "Rohan Mehra", regNo: "11918342", dept: "Pharmacy", bottles: 184, points: 920, avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150", badge: "Planet Guardian 🌎" },
    { rank: 4, name: "Aarav Sharma (You)", regNo: "12115682", dept: "CSE", bottles: 148, points: 740, avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150", badge: "Streak Master 🔥", isCurrentUser: true },
    { rank: 5, name: "Ananya Dixit", regNo: "12108711", dept: "Law", bottles: 132, points: 660, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150", badge: "Zero Waste Hero" }
  ],

  // Platform Impact Statistics (Clearly labeled demo figures)
  stats: {
    totalBottlesRecycled: 48920,
    totalStudentsActive: 3840,
    foodCouponsRedeemed: 9210,
    co2EmissionsPreventedKg: 3913.6,
    pointsDistributed: 244600
  },

  // Student Testimonials
  testimonials: [
    {
      quote: "Between lectures at Block 56 and evenings at N.K. Food Court, returning bottles has become second nature. I haven't paid full price for a kathi roll in three weeks!",
      name: "Gurpreet Chawla",
      role: "B.Tech CSE, 3rd Year",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120"
    },
    {
      quote: "BottleBack solved the single biggest issue on campus—PET bottles littered after cultural fests. The coupon for CCD iced coffee at Block 15A keeps my study group motivated.",
      name: "Mehak Preet Kaur",
      role: "MBA, Mittal School of Business",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
    },
    {
      quote: "The streak system is genuinely addictive! Our hostel wing in BH-1 has a mini-competition going. Great initiative for Lovely Professional University.",
      name: "Abhishek Rajput",
      role: "B.Des Architecture, Block 41",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120"
    }
  ]
};

// Store helper with localStorage sync
const Store = {
  get: function() {
    try {
      const data = localStorage.getItem("bottleback_lpu_data");
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.warn("Could not read from localStorage, using default", e);
    }
    this.save(DEFAULT_BOTTLEBACK_DATA);
    return JSON.parse(JSON.stringify(DEFAULT_BOTTLEBACK_DATA));
  },
  save: function(data) {
    try {
      localStorage.setItem("bottleback_lpu_data", JSON.stringify(data));
    } catch (e) {
      console.error("Could not save to localStorage", e);
    }
  },
  reset: function() {
    this.save(DEFAULT_BOTTLEBACK_DATA);
    return JSON.parse(JSON.stringify(DEFAULT_BOTTLEBACK_DATA));
  }
};
