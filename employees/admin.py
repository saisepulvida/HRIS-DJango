from django.contrib import admin

from .models import Department, Employee


@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    list_display = ('name', 'code')
    search_fields = ('name', 'code')


@admin.register(Employee)
class EmployeeAdmin(admin.ModelAdmin):
    list_display = (
        'employee_id',
        'full_name',
        'department',
        'position',
        'employment_status',
        'date_hired',
    )
    list_filter = ('department', 'employment_status', 'gender')
    search_fields = (
        'employee_id',
        'user__first_name',
        'user__last_name',
        'user__username',
    )
    autocomplete_fields = ('user', 'department')

    @admin.display(description='Name', ordering='user__last_name')
    def full_name(self, obj):
        return obj.user.get_full_name() or obj.user.username
