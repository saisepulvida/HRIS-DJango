from django.contrib import admin

from .models import Department, Employee


@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    list_display = ('name', 'code')
    search_fields = ('name', 'code')


@admin.register(Employee)
class EmployeeAdmin(admin.ModelAdmin):
    list_display = (
        'employee_number',
        'full_name',
        'department',
        'position',
        'employment_status',
        'date_hired',
    )
    list_filter = ('department', 'employment_status', 'gender')
    search_fields = ('employee_number', 'first_name', 'last_name')
    autocomplete_fields = ('user', 'department')
