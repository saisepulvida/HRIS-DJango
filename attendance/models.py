import datetime

from django.db import models

from employees.models import Employee

# Employees checking in after this time are marked Late.
LATE_CUTOFF = datetime.time(9, 15)


class Attendance(models.Model):
    class Status(models.TextChoices):
        PRESENT = 'PRESENT', 'Present'
        LATE = 'LATE', 'Late'
        ABSENT = 'ABSENT', 'Absent'
        HALF_DAY = 'HALF_DAY', 'Half-day'
        ON_LEAVE = 'ON_LEAVE', 'On Leave'

    employee = models.ForeignKey(
        Employee,
        on_delete=models.CASCADE,
        related_name='attendance_records',
    )
    date = models.DateField()
    time_in = models.TimeField(null=True, blank=True)
    time_out = models.TimeField(null=True, blank=True)
    status = models.CharField(max_length=10, choices=Status.choices, blank=True)
    remarks = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-date', 'employee']
        constraints = [
            models.UniqueConstraint(fields=['employee', 'date'], name='unique_employee_date'),
        ]

    def __str__(self):
        return f'{self.employee.employee_id} - {self.date}'

    def save(self, *args, **kwargs):
        # Auto-derive status from time_in when the caller hasn't set one explicitly,
        # while still allowing manual overrides (e.g. On Leave, Absent).
        if not self.status:
            if not self.time_in:
                self.status = self.Status.ABSENT
            elif self.time_in > LATE_CUTOFF:
                self.status = self.Status.LATE
            else:
                self.status = self.Status.PRESENT
        super().save(*args, **kwargs)
