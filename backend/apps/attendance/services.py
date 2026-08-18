from decimal import ROUND_HALF_UP, Decimal


def calculate_attendance(time_in, time_out):
    """Derives (work_hours, late_minutes, undertime_minutes) from a check-in/
    check-out pair.

    work_hours is real math: (time_out - time_in) in hours.

    late_minutes and undertime_minutes are placeholders (always 0) until a
    Shift model exists to define per-employee cutoffs — computing them today
    would mean guessing a schedule. Keeping this logic in one function means
    wiring in real Shift-based rules later is a change here only, not a hunt
    across views/models/serializers.
    """
    work_hours = Decimal('0')
    if time_in and time_out and time_out > time_in:
        seconds = (time_out - time_in).total_seconds()
        work_hours = (Decimal(seconds) / Decimal(3600)).quantize(
            Decimal('0.01'), rounding=ROUND_HALF_UP
        )

    late_minutes = 0
    undertime_minutes = 0

    return work_hours, late_minutes, undertime_minutes
