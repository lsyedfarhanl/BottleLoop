"""
Seed data for BottleBack LPU:
Accurate research data reflecting LPU's vast dining ecosystem:
- 160+ food-service outlets in sustainability documentation
- 30+ restaurants and 80+ kiosks in prospectus
- Initial 20+ researched campus eateries
- 5 primary food-court zones + BH-1 and AP block
- Users across 3 roles: student, vendor, admin
"""

import hashlib
import uuid
from datetime import datetime, timedelta
from database import get_db, init_db

def hash_pw(pw: str) -> str:
    return hashlib.sha256(pw.encode('utf-8')).hexdigest()

def seed_all():
    init_db(force_reset=True)
    conn = get_db()
    c = conn.cursor()

    now = datetime.now().isoformat()
    yesterday = (datetime.now() - timedelta(days=1)).strftime("%Y-%m-%d")
    today = datetime.now().strftime("%Y-%m-%d")

    # 1. USERS & ROLES
    # Admin
    c.execute("""
    INSERT INTO users (id, email, password_hash, role, full_name, phone, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    """, ("usr-admin-1", "admin@bottleback.lpu.in", hash_pw("Admin@123"), "admin", "Dr. Rajesh K. Varma (Dean Sustainability)", "+91 98765 43210", now))

    # Reviewer
    c.execute("""
    INSERT INTO users (id, email, password_hash, role, full_name, phone, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    """, ("usr-reviewer-1", "reviewer@bottleback.lpu.in", hash_pw("Reviewer@123"), "reviewer", "Prof. Manjit Singh (Campus Verifier)", "+91 98765 43211", now))

    # Vendor: CCD Block 15A
    c.execute("""
    INSERT INTO users (id, email, password_hash, role, full_name, phone, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    """, ("usr-vendor-ccd", "ccd15a@vendor.lpu.in", hash_pw("Vendor@123"), "vendor", "Manager - Café Coffee Day (Block 15A)", "+91 98140 11223", now))

    # Vendor: Dominos Uni-Mall
    c.execute("""
    INSERT INTO users (id, email, password_hash, role, full_name, phone, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    """, ("usr-vendor-dominos", "dominos@vendor.lpu.in", hash_pw("Vendor@123"), "vendor", "Store Manager - Domino's Pizza Uni-Mall", "+91 98140 22334", now))

    # Vendor: N.K. Food Court Block 56
    c.execute("""
    INSERT INTO users (id, email, password_hash, role, full_name, phone, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    """, ("usr-vendor-nk56", "nk56@vendor.lpu.in", hash_pw("Vendor@123"), "vendor", "Sukhwinder Singh - N.K. Food Court Block 56", "+91 98140 33445", now))

    # Student 1: Aarav Sharma (Main Demo Student)
    c.execute("""
    INSERT INTO users (id, email, password_hash, role, full_name, phone, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    """, ("usr-std-aarav", "aarav.12115682@lpu.in", hash_pw("Student@123"), "student", "Aarav Sharma", "+91 98721 54321", now))

    # Student 2: Simran Kaur (High Rank)
    c.execute("""
    INSERT INTO users (id, email, password_hash, role, full_name, phone, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    """, ("usr-std-simran", "simran.12104928@lpu.in", hash_pw("Student@123"), "student", "Simran Kaur", "+91 98721 54322", now))

    # Student 3: Harpreet Singh (Referral Partner)
    c.execute("""
    INSERT INTO users (id, email, password_hash, role, full_name, phone, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    """, ("usr-std-harpreet", "harpreet.12003891@lpu.in", hash_pw("Student@123"), "student", "Harpreet Singh", "+91 98721 54323", now))

    # 2. STUDENT PROFILES
    c.execute("""
    INSERT INTO student_profiles (user_id, reg_number, department, year_of_study, hostel_or_dayscholar, avatar_url, referral_code, referred_by_code, show_on_leaderboard, points_balance, total_bottles_verified, current_streak, longest_streak, last_checkin_date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, ("usr-std-aarav", "12115682", "B.Tech Computer Science & Engg", 3, "Boys Hostel 3 (BH-3)", 
          "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=256", 
          "AARAV-LPU", None, 1, 340, 68, 6, 14, yesterday))

    c.execute("""
    INSERT INTO student_profiles (user_id, reg_number, department, year_of_study, hostel_or_dayscholar, avatar_url, referral_code, referred_by_code, show_on_leaderboard, points_balance, total_bottles_verified, current_streak, longest_streak, last_checkin_date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, ("usr-std-simran", "12104928", "B.Tech Biotechnology", 4, "Girls Hostel 2 (GH-2)", 
          "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=256", 
          "SIMRAN-ECO", None, 1, 1230, 246, 21, 28, today))

    c.execute("""
    INSERT INTO student_profiles (user_id, reg_number, department, year_of_study, hostel_or_dayscholar, avatar_url, referral_code, referred_by_code, show_on_leaderboard, points_balance, total_bottles_verified, current_streak, longest_streak, last_checkin_date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, ("usr-std-harpreet", "12003891", "B.Tech Mechanical Engg", 3, "Boys Hostel 1 (BH-1)", 
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256", 
          "HARP-GREEN", "AARAV-LPU", 1, 1050, 210, 18, 22, today))

    # 3. DINING ZONES
    zones = [
        ("zone-unimall", "Uni-Centre / Uni-Mall Food Court", "Central Complex", "Multi-storey commercial hub opposite central lawms", "Prime commercial dining center with national brands, multi-cuisine food courts and bakery outlets.", 1, 1, 31.2520, 75.7020, "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800"),
        ("zone-mfc", "Main Food Court", "Academic Concourse", "Central Ground Floor near Block 34", "Bustling central dining hall offering pocket-friendly daily student thalis, quick meals, and fresh fruit coolers.", 1, 1, 31.2538, 75.7032, "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800"),
        ("zone-nk56", "N.K. Food Court – Block 56", "Block 56", "Engineering & Polytechnic Quadrangle", "Student-favorite hub renowned for hot tandoori parathas, stuffed rolls, morning chai, and late study snacks.", 1, 1, 31.2562, 75.7048, "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800"),
        ("zone-b41", "Kitchen Ette Food and Drinks – Block 41", "Block 41", "School of Architecture & Design Courtyard", "Cozy continental corner popular for white sauce pasta, gourmet burgers, shakes, and outdoor seating.", 1, 1, 31.2545, 75.7060, "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800"),
        ("zone-ccd15a", "Café Coffee Day – Block 15A", "Block 15A", "Academic Promenade Ground Floor", "High-energy beverage and discussion space with barista coffees, iced frappes, cookies, and power sockets.", 1, 1, 31.2512, 75.7045, "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800"),
        ("zone-bh1", "BH-1 Food Court / Cafe D Vibes", "Boys Hostel 1", "Near Sports Arena & BH-1 Entrance", "Night canteen and evening dining hub offering wholesome vegetarian grills, paneer tikkas, and juices.", 1, 0, 31.2575, 75.7015, "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800"),
        ("zone-ap15", "WOW China & Pan-Asian – Building 15 (Block AP)", "Building 15 / Block AP", "Opposite Faculty Towers", "Indo-Chinese vegetarian specialties, hakka noodles, momos, and manchurian gravies.", 1, 0, 31.2528, 75.7052, "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=800")
    ]
    for z in zones:
        c.execute("""
        INSERT INTO dining_zones (id, name, campus_block, landmark, description, is_active, is_featured, approx_lat, approx_lng, zone_image_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, z)

    # 4. OUTLETS (Researched Campus Directory)
    outlets = [
        # Officially documented brands
        ("out-dominos-um", "zone-unimall", "usr-vendor-dominos", "Domino's Pizza", "Jubilant FoodWorks", "Uni-Mall", "Level 1 Arcade", "Pizza", 1, "Hand-tossed veg pizzas, garlic breadsticks, and dips.", "10:30 AM - 10:30 PM", "+91 1800 208 1234", "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600", 31.2520, 75.7020, "open", "active_partner", "verified"),
        ("out-ccd-15a", "zone-ccd15a", "usr-vendor-ccd", "Café Coffee Day", "Coffee Day Global", "Block 15A", "Ground Floor North Promenade", "Coffee and beverages", 1, "Espresso, cappuccino, frappes, cold brews, and cookies.", "08:00 AM - 11:30 PM", "+91 98140 11223", "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=600", 31.2512, 75.7045, "open", "active_partner", "verified"),
        ("out-lapinoz-um", "zone-unimall", None, "La Pino'z Pizza", "La Pino'z", "Uni-Mall", "Level 2 Dining Court", "Pizza", 1, "Giant slices, monster pizzas, and cheesy garlic breads.", "11:00 AM - 10:30 PM", None, "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=600", 31.2521, 75.7021, "open", "active_partner", "verified"),
        ("out-dosaplaza-um", "zone-unimall", None, "Dosa Plaza", "Dosa Plaza Ventures", "Uni-Mall", "Ground Floor Food Court", "South Indian", 1, "Over 25 varieties of fusion dosas, idli sambar, and filter coffee.", "09:00 AM - 10:00 PM", None, "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=600", 31.2519, 75.7019, "open", "active_partner", "verified"),
        ("out-chicagopizza-um", "zone-unimall", None, "Chicago Pizza", "Chicago Pizza Retail", "Uni-Mall", "1st Floor Kiosk 12", "Pizza", 1, "Deep dish single slices and cheesy stuffed pockets.", "11:00 AM - 10:00 PM", None, "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=600", 31.2522, 75.7022, "open", "active_partner", "verified"),
        ("out-burgerwalas-um", "zone-unimall", None, "Burgerwalas Punjab", "Burgerwalas", "Uni-Mall", "Food Court Stall 5", "Burgers", 1, "Crispy aloo tikki burgers, veg supreme, and masala fries.", "10:30 AM - 10:30 PM", None, "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600", 31.2520, 75.7023, "open", "active_partner", "verified"),
        
        # Additional verified campus business listings
        ("out-nk-rolls-56", "zone-nk56", "usr-vendor-nk56", "N.K. Food Court – Block 56", "N.K. Foods", "Block 56", "Quadrangle Canteen", "Rolls and wraps", 1, "Paneer rolls, tandoori parathas, lassi, and afternoon snacks.", "08:30 AM - 11:00 PM", "+91 98140 33445", "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=600", 31.2562, 75.7048, "open", "active_partner", "verified"),
        ("out-kitchenette-41", "zone-b41", None, "Kitchen Ette Food and Drinks", "Kitchen Ette Co", "Block 41", "Courtyard Floor 0", "Continental, Pastas & Shakes", 1, "White sauce penne, peri-peri burgers, hazelnut thickshakes.", "09:30 AM - 10:00 PM", None, "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600", 31.2545, 75.7060, "open", "active_partner", "verified"),
        ("out-cafedvibes-bh1", "zone-bh1", None, "BH-1 Food Court / Cafe D Vibes", "Cafe D Vibes", "BH-1", "Opposite Hostel Mess Gate", "Healthy food", 1, "Soya malai chaap, paneer tikka, grilled sandwiches, fresh fruit juices.", "04:00 PM - 01:00 AM", None, "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=600", 31.2575, 75.7015, "open", "active_partner", "verified"),
        ("out-wowchina-ap", "zone-ap15", None, "WOW China – Building 15, Block AP", "WOW China", "Building 15 / AP", "Ground Floor Plaza", "Chinese / Indo-Chinese vegetarian", 1, "Veg hakka noodles, paneer chilli, steamed veg momos.", "11:00 AM - 10:00 PM", None, "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=600", 31.2528, 75.7052, "open", "active_partner", "verified"),
        ("out-mfc-punjab", "zone-mfc", None, "Punjab Flavours – Main Food Court", "MFC Catering", "Academic Block 34", "Ground Floor Wing A", "Indian meals", 1, "Special student thalis, dal makhani, shahi paneer with tandoori rotis.", "09:00 AM - 10:30 PM", None, "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600", 31.2538, 75.7032, "open", "active_partner", "verified"),
        ("out-mfc-juicenation", "zone-mfc", None, "Juice Nation – Main Food Court", "Juice Nation", "Academic Block 34", "Counter 4", "Juice and shakes", 1, "Seasonal juices, mosambi, mango smoothie, iced virgin mojito.", "09:00 AM - 10:30 PM", None, "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=600", 31.2538, 75.7032, "open", "active_partner", "verified"),

        # Candidate student food ventures listed by LPU (marked candidate directory)
        ("out-cand-foozy", "zone-unimall", None, "Foozy", "Student Venture", "Uni-Mall", "Ground Kiosk", "Snacks", 1, "Quick bites, nachos, and loaded fries.", "11:00 AM - 09:00 PM", None, None, 31.2520, 75.7020, "open", "candidate", "pending_verification"),
        ("out-cand-abhiruchi", "zone-mfc", None, "Abhiruchi", "Student Venture", "Main Food Court", "Stall 9", "Indian meals", 1, "Traditional homely vegetarian lunches.", "10:00 AM - 08:00 PM", None, None, 31.2538, 75.7032, "open", "candidate", "pending_verification"),
        ("out-cand-urbancafe", "zone-b41", None, "Urban Cafe", "Student Venture", "Block 41", "1st Floor", "Coffee and beverages", 1, "Cold coffee and grilled toasties.", "10:00 AM - 09:00 PM", None, None, 31.2545, 75.7060, "open", "candidate", "pending_verification"),
        ("out-cand-apnaadda", "zone-nk56", None, "Apna Adda", "Student Venture", "Block 56", "Canteen Wing", "Snacks", 1, "Evening maggi, chai and pakoras.", "09:00 AM - 10:00 PM", None, None, 31.2562, 75.7048, "open", "candidate", "pending_verification"),
        ("out-cand-hungryengine", "zone-bh1", None, "Hungry Engine", "Student Venture", "BH-1 Lane", "Stall 3", "Burgers", 1, "Desi burgers and hot dogs.", "05:00 PM - 12:00 AM", None, None, 31.2575, 75.7015, "open", "candidate", "pending_verification"),
        ("out-cand-cafe1805", "zone-unimall", None, "Cafe 180'5", "Student Venture", "Uni-Mall", "Floor 2", "Sandwiches", 1, "Club sandwiches and ice-teas.", "11:00 AM - 09:00 PM", None, None, 31.2520, 75.7020, "open", "candidate", "pending_verification"),
        ("out-cand-greenbin", "zone-unimall", None, "Green Bin Healthy Cafe", "Student Eco Club", "Uni-Mall", "Corner Stall", "Healthy food", 1, "Sprout salads, detox juices, fruit bowls.", "09:00 AM - 08:00 PM", None, None, 31.2520, 75.7020, "open", "candidate", "pending_verification"),
        ("out-cand-kolkatakathi", "zone-nk56", None, "Kolkata Kathi Roll", "Student Venture", "Block 56", "Kiosk 2", "Rolls and wraps", 1, "Flaky paratha wraps with spiced fillings.", "11:00 AM - 10:00 PM", None, None, 31.2562, 75.7048, "open", "candidate", "pending_verification"),
        ("out-cand-unicafx", "zone-ccd15a", None, "UnicafX", "Student Venture", "Block 15A", "Walkway", "Juice and shakes", 1, "Fresh fruit shakes and energy smoothies.", "10:00 AM - 09:00 PM", None, None, 31.2512, 75.7045, "open", "candidate", "pending_verification")
    ]
    for o in outlets:
        c.execute("""
        INSERT INTO outlets (id, dining_zone_id, vendor_user_id, name, brand_or_vendor, campus_block, floor_or_landmark, category, is_vegetarian_only, menu_description, operating_hours, contact_phone, outlet_image_url, lat, lng, operating_status, partner_status, admin_verification_status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (*o, now))

    # 5. VENDOR OFFERS (MANDATORY Minimum Order Value on EVERY offer)
    offers = [
        ("off-dominos-1", "out-dominos-um", "Free Cheesy Garlic Bread", "Get a free Cheesy Garlic Bread with any medium or large pizza purchase.", "free_item", "Free Cheesy Bread (₹139 val)", 160, 199.0, "Medium/Large Veg Pizzas", "Must meet ₹199 min order. 1 coupon per bill.", 30, 300, 0, 1, "vendor_funded", "2026-11-01", "2026-12-31"),
        ("off-ccd-1", "out-ccd-15a", "Complimentary Cookie / Muffin with Large Cappuccino", "Enjoy a free bakery cookie with your large cappuccino purchase.", "free_item", "Free Cookie (₹60 val)", 75, 99.0, "All large coffee beverages", "Must meet ₹99 min order. Show code before barista bills.", 40, 400, 0, 1, "vendor_funded", "2026-11-01", "2026-12-31"),
        ("off-ccd-2", "out-ccd-15a", "Flat 20% OFF on Frappes & Cold Brews", "Beat the afternoon heat with 20% off all blended cold coffees.", "percentage", "20% OFF", 130, 149.0, "Devils Own, Cold Sparkle, Frappes", "Must meet ₹149 min order. Valid between 12 PM and 6 PM.", 25, 250, 0, 1, "vendor_funded", "2026-11-01", "2026-12-31"),
        ("off-nk-1", "out-nk-rolls-56", "Free Paneer Roll Upgrade", "Order any standard veg roll and get upgraded to Double Paneer Roll.", "upgrade", "Save ₹40 Upgrade", 100, 129.0, "All Kathi & Paneer Rolls", "Must meet ₹129 min order. Valid for dine-in & takeaway.", 35, 350, 0, 1, "vendor_funded", "2026-11-01", "2026-12-31"),
        ("off-nk-2", "out-nk-rolls-56", "Special Tandoori Platter: Flat ₹40 OFF", "Get ₹40 off our chef special tandoori paneer & chaap platter.", "fixed_amount", "Save ₹40", 150, 179.0, "Tandoori Platters", "Must meet ₹179 min order. Valid after 4:00 PM.", 20, 200, 0, 1, "joint_funded", "2026-11-01", "2026-12-31"),
        ("off-b41-1", "out-kitchenette-41", "Buy White Sauce Pasta, Get Iced Tea @ ₹10", "Get a refreshing lemon or peach iced tea for just ₹10 with pasta.", "combo", "Save ₹60 on Beverage", 90, 149.0, "Penne Alfredo & Arrabbiata", "Must meet ₹149 min order. Block 41 dining only.", 25, 250, 0, 1, "vendor_funded", "2026-11-01", "2026-12-31"),
        ("off-mfc-1", "out-mfc-punjab", "Flat ₹50 OFF on Deluxe Student Thali", "Savour rich Punjabi flavors with ₹50 discount on our 5-course Deluxe Thali.", "fixed_amount", "Save ₹50", 120, 179.0, "Deluxe & Special Thalis", "Must meet ₹179 min order. Valid daily at lunch & dinner.", 50, 500, 0, 1, "sponsor_funded", "2026-11-01", "2026-12-31"),
        ("off-mfc-2", "out-mfc-juicenation", "Buy 1 Fresh Cooler Get 1 Free (BOGO)", "Buy any fresh fruit shake or cooler and get second glass free.", "free_item", "BOGO Free Drink", 80, 99.0, "All mocktails and shakes", "Must meet ₹99 min order. Equal or lesser value.", 40, 400, 0, 1, "vendor_funded", "2026-11-01", "2026-12-31"),
        ("off-bh1-1", "out-cafedvibes-bh1", "Late-Night Healthy Grill Combo: 15% OFF", "Late night study boost with 15% off Soya Chaap and Paneer Tikka combos.", "percentage", "15% OFF", 95, 149.0, "Tandoori and grill items", "Must meet ₹149 min order. Valid between 8 PM and 12:30 AM.", 30, 300, 0, 1, "vendor_funded", "2026-11-01", "2026-12-31"),
        ("off-ap-1", "out-wowchina-ap", "Free Steamed Veg Momos (6 pcs) with Hakka Noodles", "Complimentary basket of hot steamed momos when you order noodles.", "free_item", "Free Momos (₹99 val)", 140, 179.0, "Hakka Noodles / Manchurian Bowls", "Must meet ₹179 min order. Block AP counter only.", 25, 250, 0, 1, "vendor_funded", "2026-11-01", "2026-12-31")
    ]
    for off in offers:
        c.execute("""
        INSERT INTO offers (id, outlet_id, title, description, discount_type, discount_value, points_required, min_order_value, eligible_items, redemption_conditions, daily_cap, monthly_cap, current_daily_claimed, is_active, funding_model, start_date, end_date, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (*off, now))

    # 6. CAMPUS DISPOSAL POINTS
    bins = [
        ("disp-um-01", "LPU-BIN-UM01", "Uni-Mall Central Quad Bin #1", "Uni-Mall", "Next to main escalator entrance"),
        ("disp-mfc-03", "LPU-BIN-MFC03", "Main Food Court East Bin #3", "Main Food Court", "Near tray return counter Block 34"),
        ("disp-b56-01", "LPU-BIN-B5601", "Block 56 Engineering Entrance Bin", "Block 56", "Main ramp opposite N.K. Food Court"),
        ("disp-b41-02", "LPU-BIN-B4102", "Block 41 Architecture Courtyard Bin", "Block 41", "Beside outdoor seating tree pavilion"),
        ("disp-b15a-01", "LPU-BIN-B15A01", "Block 15A CCD Pathway Point", "Block 15A", "Along central covered corridor near CCD"),
        ("disp-bh1-04", "LPU-BIN-BH104", "BH-1 to BH-3 Central Walkway Bin", "Boys Hostels", "Midway between BH-1 and BH-3 hostel gates"),
        ("disp-lib-02", "LPU-BIN-LIB02", "Central Library Lawns Bin #2", "Central Library", "Near fountain gazebo lawn entrance")
    ]
    for b in bins:
        c.execute("""
        INSERT INTO disposal_points (id, code, name, campus_zone, location_notes, is_active)
        VALUES (?, ?, ?, ?, ?, 1)
        """, b)

    # 7. INITIAL SUBMISSIONS
    c.execute("""
    INSERT INTO bottle_submissions (id, student_id, disposal_point_id, qr_code, bottles_count, photo_url, sha256_hash, phash_vector, status, verification_mode, points_awarded, reviewer_id, reviewer_notes, submission_date, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, ("sub-seed-1", "usr-std-aarav", "disp-mfc-03", "LPU-BIN-MFC03", 2, "https://images.unsplash.com/photo-1572021335469-31706a17aaef?auto=format&fit=crop&q=80&w=600",
          "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855", "1010101010101010", "approved", "demo_auto", 20, "usr-reviewer-1", "Verified deposit at Main Food Court", yesterday, now))

    # 8. POINTS LEDGER (Immutable transactions)
    ledger_entries = [
        ("tx-1", "usr-std-aarav", "bottle_deposit", 20, "sub-seed-1", "Verified 2 PET bottles @ Main Food Court East Bin #3", yesterday),
        ("tx-2", "usr-std-aarav", "milestone_bonus", 10, "ms-5-bottles", "Milestone reached: 5 Verified Bottles", yesterday),
        ("tx-3", "usr-std-aarav", "streak_bonus", 10, "st-3-days", "Streak achieved: 3 Consecutive Active Days", yesterday),
        ("tx-4", "usr-std-aarav", "referral_bonus", 5, "ref-harpreet", "Referred student registration: Harpreet Singh", yesterday),
        ("tx-5", "usr-std-aarav", "coupon_redemption", -75, "CPN-CCD-2184", "Claimed voucher: Complimentary Cookie @ CCD Block 15A", yesterday)
    ]
    for tx in ledger_entries:
        c.execute("""
        INSERT INTO points_ledger (id, student_id, transaction_type, amount, reference_id, description, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """, tx)

    # 9. COUPON CLAIMS
    c.execute("""
    INSERT INTO coupon_claims (id, student_id, offer_id, coupon_code, points_spent, min_order_value, status, claimed_at, expires_at, redeemed_at, redeemed_by_vendor_id, actual_bill_amount, vendor_notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, ("cpn-seed-1", "usr-std-aarav", "off-ccd-1", "LPU-CCD-2184", 75, 99.0, "redeemed", yesterday, "2026-12-15", now, "usr-vendor-ccd", 125.0, "Redeemed at barista counter with Large Cappuccino"))

    c.execute("""
    INSERT INTO coupon_claims (id, student_id, offer_id, coupon_code, points_spent, min_order_value, status, claimed_at, expires_at, redeemed_at, redeemed_by_vendor_id, actual_bill_amount, vendor_notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, ("cpn-seed-2", "usr-std-aarav", "off-mfc-1", "LPU-THALI-5092", 120, 179.0, "available", yesterday, "2026-12-20", None, None, None, None))

    # 10. REFERRALS
    c.execute("""
    INSERT INTO referrals (id, referrer_id, referred_user_id, registration_points_awarded, first_deposit_points_awarded, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    """, ("ref-seed-1", "usr-std-aarav", "usr-std-harpreet", 5, 15, "deposit_verified", now))

    # 11. NOTIFICATIONS
    notifications = [
        ("nt-1", "usr-std-aarav", "🎉 Welcome to BottleBack LPU!", "Your student sustainability wallet is now active. Recycle empty PET bottles to unlock campus food rewards.", "success", 0, now),
        ("nt-2", "usr-std-aarav", "🔥 Streak Bonus Awarded!", "You hit a 3-day active streak. +10 bonus points added to your balance.", "info", 0, now),
        ("nt-3", "usr-std-aarav", "🎟️ Coupon Ready to Redeem", "Your Flat ₹50 OFF Deluxe Thali coupon (LPU-THALI-5092) is valid until Dec 20.", "info", 0, now)
    ]
    for n in notifications:
        c.execute("""
        INSERT INTO notifications (id, user_id, title, message, type, is_read, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """, n)

    # 12. AUDIT LOGS
    c.execute("""
    INSERT INTO audit_logs (id, actor_id, action, entity_type, entity_id, details, ip_address, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, ("aud-1", "usr-admin-1", "SYSTEM_SEED", "DATABASE", "INIT", "Initial database seeded with LPU dining ecosystem and test accounts", "127.0.0.1", now))

    conn.commit()
    conn.close()
    print("Database successfully seeded with comprehensive LPU data!")

if __name__ == "__main__":
    seed_all()
