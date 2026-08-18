from rest_framework import serializers

from .models import Department, Employee


class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = ('id', 'name', 'code')


class EmployeeSerializer(serializers.ModelSerializer):
    full_name = serializers.ReadOnlyField()
    department_name = serializers.CharField(source='department.name', read_only=True)

    class Meta:
        model = Employee
        fields = (
            'id',
            'user',
            'employee_number',
            'first_name',
            'middle_name',
            'last_name',
            'suffix',
            'full_name',
            'date_of_birth',
            'gender',
            'contact_number',
            'email',
            'address',
            'department',
            'department_name',
            'position',
            'employment_status',
            'date_hired',
        )
