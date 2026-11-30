"""
BottleBack LPU Database Engine & Schema
Supports full enterprise SQLite schema with transactions, foreign keys, unique constraints,
and robust audit logging.
"""

import sqlite3
import hashlib
import json
import os
from datetime import datetime

DB_PATH = os.path.join(os.path.dirname(__file__), "bottleback.db")

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn

def init_db(force_reset=False):
    if force_reset and os.path.exists(DB_PATH):
        os.remove(DB_PATH)

    conn = get_db()
    cursor = conn.cursor()

    # 1. Users & Roles (student, vendor, admin, reviewer, vendor_manager)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'student',
        full_name TEXT NOT NULL,
        phone TEXT,
        is_active INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL
    )
    """)

    # 2. Student Profiles
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS student_profiles (
        user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
        reg_number TEXT,
        department TEXT NOT NULL,
        year_of_study INTEGER NOT NULL,
        hostel_or_dayscholar TEXT NOT NULL,
        avatar_url TEXT,
        referral_code TEXT UNIQUE NOT NULL,
        referred_by_code TEXT,
        referral_reward_claimed INTEGER DEFAULT 0,
        show_on_leaderboard INTEGER DEFAULT 1,
        points_balance INTEGER NOT NULL DEFAULT 0,
        total_bottles_verified INTEGER NOT NULL DEFAULT 0,
        current_streak INTEGER NOT NULL DEFAULT 0,
        longest_streak INTEGER NOT NULL DEFAULT 0,
        last_checkin_date TEXT
    )
    """)

    # 3. Dining Zones (Food Courts & Commercial Hubs)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS dining_zones (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        campus_block TEXT NOT NULL,
        landmark TEXT,
        description TEXT,
        is_active INTEGER NOT NULL DEFAULT 1,
        is_featured INTEGER NOT NULL DEFAULT 0,
        approx_lat REAL NOT NULL,
        approx_lng REAL NOT NULL,
        zone_image_url TEXT
    )
    """)

    # 4. Outlets (Individual Vendors)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS outlets (
        id TEXT PRIMARY KEY,
        dining_zone_id TEXT REFERENCES dining_zones(id) ON DELETE SET NULL,
        vendor_user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
        name TEXT NOT NULL,
        brand_or_vendor TEXT NOT NULL,
        campus_block TEXT NOT NULL,
        floor_or_landmark TEXT,
        category TEXT NOT NULL,
        is_vegetarian_only INTEGER NOT NULL DEFAULT 1,
        menu_description TEXT,
        operating_hours TEXT,
        contact_phone TEXT,
        outlet_image_url TEXT,
        lat REAL,
        lng REAL,
        operating_status TEXT NOT NULL DEFAULT 'open', 
        partner_status TEXT NOT NULL DEFAULT 'candidate',
        admin_verification_status TEXT NOT NULL DEFAULT 'verified',
        created_at TEXT NOT NULL
    )
    """)

    # 5. Offers (Vendor controlled, MANDATORY Minimum Order Value)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS offers (
        id TEXT PRIMARY KEY,
        outlet_id TEXT NOT NULL REFERENCES outlets(id) ON DELETE CASCADE,
        title TEXT NOT NULL,
        description TEXT,
        discount_type TEXT NOT NULL,
        discount_value TEXT NOT NULL,
        points_required INTEGER NOT NULL,
        min_order_value REAL NOT NULL,
        eligible_items TEXT,
        redemption_conditions TEXT,
        daily_cap INTEGER DEFAULT 20,
        monthly_cap INTEGER DEFAULT 200,
        current_daily_claimed INTEGER DEFAULT 0,
        is_active INTEGER NOT NULL DEFAULT 1,
        funding_model TEXT NOT NULL DEFAULT 'vendor_funded',
        start_date TEXT,
        end_date TEXT,
        created_at TEXT NOT NULL
    )
    """)

    # 6. Campus Disposal Points (Registered Bins)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS disposal_points (
        id TEXT PRIMARY KEY,
        code TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        campus_zone TEXT NOT NULL,
        location_notes TEXT,
        is_active INTEGER NOT NULL DEFAULT 1
    )
    """)

    # 7. Bottle Submissions & QR Check-ins
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS bottle_submissions (
        id TEXT PRIMARY KEY,
        student_id TEXT NOT NULL REFERENCES users(id),
        disposal_point_id TEXT REFERENCES disposal_points(id),
        qr_code TEXT NOT NULL,
        bottles_count INTEGER NOT NULL,
        photo_url TEXT,
        sha256_hash TEXT NOT NULL,
        phash_vector TEXT,
        status TEXT NOT NULL DEFAULT 'pending', 
        verification_mode TEXT NOT NULL DEFAULT 'manual_or_demo',
        points_awarded INTEGER NOT NULL DEFAULT 0,
        reviewer_id TEXT REFERENCES users(id),
        reviewer_notes TEXT,
        fraud_flags TEXT,
        similarity_score REAL DEFAULT 0,
        matched_submission_id TEXT,
        submission_date TEXT NOT NULL,
        created_at TEXT NOT NULL
    )
    """)

    # 8. Points Ledger (Strict Financial-Grade Immutable Transaction Log)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS points_ledger (
        id TEXT PRIMARY KEY,
        student_id TEXT NOT NULL REFERENCES users(id),
        transaction_type TEXT NOT NULL, 
        amount INTEGER NOT NULL,
        reference_id TEXT,
        description TEXT NOT NULL,
        created_at TEXT NOT NULL
    )
    """)

    # 9. Coupon Claims (Student Rewards Wallet)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS coupon_claims (
        id TEXT PRIMARY KEY,
        student_id TEXT NOT NULL REFERENCES users(id),
        offer_id TEXT NOT NULL REFERENCES offers(id),
        coupon_code TEXT UNIQUE NOT NULL,
        points_spent INTEGER NOT NULL,
        min_order_value REAL NOT NULL,
        status TEXT NOT NULL DEFAULT 'available',
        claimed_at TEXT NOT NULL,
        expires_at TEXT NOT NULL,
        redeemed_at TEXT,
        redeemed_by_vendor_id TEXT REFERENCES users(id),
        actual_bill_amount REAL,
        vendor_notes TEXT
    )
    """)

    # 10. Referrals Log
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS referrals (
        id TEXT PRIMARY KEY,
        referrer_id TEXT NOT NULL REFERENCES users(id),
        referred_user_id TEXT NOT NULL REFERENCES users(id) UNIQUE,
        registration_points_awarded INTEGER DEFAULT 0,
        first_deposit_points_awarded INTEGER DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'registered', 
        created_at TEXT NOT NULL
    )
    """)

    # 11. Milestone History
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS milestone_records (
        id TEXT PRIMARY KEY,
        student_id TEXT NOT NULL REFERENCES users(id),
        milestone_type TEXT NOT NULL, 
        milestone_level INTEGER NOT NULL,
        bonus_points INTEGER NOT NULL,
        awarded_at TEXT NOT NULL,
        UNIQUE(student_id, milestone_type, milestone_level)
    )
    """)

    # 12. In-App Notifications
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS notifications (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id),
        title TEXT NOT NULL,
        message TEXT NOT NULL,
        type TEXT NOT NULL DEFAULT 'info',
        is_read INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL
    )
    """)

    # 13. Audit Logs
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS audit_logs (
        id TEXT PRIMARY KEY,
        actor_id TEXT REFERENCES users(id),
        action TEXT NOT NULL,
        entity_type TEXT NOT NULL,
        entity_id TEXT,
        details TEXT,
        ip_address TEXT,
        created_at TEXT NOT NULL
    )
    """)

    conn.commit()
    conn.close()

if __name__ == "__main__":
    init_db(force_reset=True)
    print("BottleBack LPU Database Initialized.")
