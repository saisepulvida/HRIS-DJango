from django.db import models

from apps.hr_management.models import Employee


class Attendance(models.Model):
    employee = models.ForeignKey(
        Employee,
        on_delete=models.CASCADE,
        related_name='attendance_records',
    )
    date = models.DateField()
    time_in = models.DateTimeField(null=True, blank=True)
    time_out = models.DateTimeField(null=True, blank=True)

    # Stored, computed on save via services.calculate_attendance() from
    # time_in/time_out. work_hours is real; late_minutes/undertime_minutes are
    # placeholders (0) until a Shift model defines the actual cutoffs — see
    # attendance/services.py.
    work_hours = models.DecimalField(max_digits=5, decimal_places=2, default=0)
    late_minutes = models.PositiveIntegerField(default=0)
    undertime_minutes = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-date', 'employee']
        constraints = [
            models.UniqueConstraint(fields=['employee', 'date'], name='unique_employee_date'),
        ]

    def __str__(self):
        return f'{self.employee.employee_number} - {self.date}'
