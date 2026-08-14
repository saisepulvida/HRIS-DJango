from django.contrib import admin

from .models import Attendance


@admin.register(Attendance)
class AttendanceAdmin(admin.ModelAdmin):
    list_display = ('employee', 'date', 'time_in', 'time_out', 'status')
    list_filter = ('status', 'date')
    date_hierarchy = 'date'
    search_fields = (
        'employee__employee_id',
        'employee__user__first_name',
        'employee__user__last_name',
    )
    autocomplete_fields = ('employee',)
