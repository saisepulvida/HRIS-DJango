from django.contrib import admin

from .models import Attendance


@admin.register(Attendance)
class AttendanceAdmin(admin.ModelAdmin):
    list_display = ('employee', 'date', 'time_in', 'time_out', 'work_hours', 'late_minutes', 'undertime_minutes')
    list_filter = ('date',)
    date_hierarchy = 'date'
    search_fields = ('employee__employee_number', 'employee__first_name', 'employee__last_name')
    autocomplete_fields = ('employee',)
