"""
Rules and Business Logic for BottleBack LPU:
- Normal bottle rewards: 1 verified bottle = 10 points.
- Daily cap: Max 2 rewarded bottles per student per day (Max 20 normal points/day).
- Streaks: Consecutive days. Milestone bonuses: 3 days = 10 pts, 7 days = 25 pts, 14 days = 60 pts, 30 days = 150 pts.
- Bottle count milestones: 5=10 pts, 10=20 pts, 20=50 pts, 30=80 pts, 50=150 pts, 100=350 pts. (Awarded once).
- Referrals: Registration = 5 pts. First verified deposit = 15 pts. Milestones: 3=30 pts, 5=60 pts, 10=150 pts.
- Mandatory Minimum Order Value: Every coupon must satisfy MOV at redemption.
"""

from datetime import datetime, timedelta

# Configurable Milestones & Rules
MILESTONE_BOTTLES = {
    5: 10,
    10: 20,
    20: 50,
    30: 80,
    50: 150,
    100: 350
}

MILESTONE_STREAKS = {
    3: 10,
    7: 25,
    14: 60,
    30: 150
}

MILESTONE_REFERRALS = {
    3: 30,
    5: 60,
    10: 150
}

POINTS_PER_BOTTLE = 10
MAX_BOTTLES_PER_DAY = 2
MAX_NORMAL_POINTS_PER_DAY = MAX_BOTTLES_PER_DAY * POINTS_PER_BOTTLE

def calculate_streak_update(last_checkin_date_str: str, today_str: str, current_streak: int, longest_streak: int) -> tuple:
    """
    Computes updated current streak and longest streak.
    Returns: (new_current_streak, new_longest_streak, is_new_calendar_day)
    """
    if not last_checkin_date_str:
        return (1, max(1, longest_streak), True)

    try:
        last_date = datetime.strptime(last_checkin_date_str, "%Y-%m-%d").date()
        today = datetime.strptime(today_str, "%Y-%m-%d").date()
        diff = (today - last_date).days

        if diff == 0:
            # Same calendar day: streaks do not increment multiple times per day
            return (current_streak, longest_streak, False)
        elif diff == 1:
            # Consecutive day
            new_curr = current_streak + 1
            return (new_curr, max(new_curr, longest_streak), True)
        else:
            # Missed a day: streak resets to 1, but previously earned points remain
            return (1, longest_streak, True)
    except Exception:
        return (1, max(1, longest_streak), True)
