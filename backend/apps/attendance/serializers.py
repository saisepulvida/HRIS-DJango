from rest_framework import serializers

from .models import Attendance
from .services import calculate_attendance


class AttendanceSerializer(serializers.ModelSerializer):
    employee_name = serializers.CharField(source='employee.full_name', read_only=True)

    class Meta:
        model = Attendance
        fields = (
            'id',
            'employee',
            'employee_name',
            'date',
            'time_in',
            'time_out',
            'work_hours',
            'late_minutes',
            'undertime_minutes',
        )
        read_only_fields = ('work_hours', 'late_minutes', 'undertime_minutes')

    def _apply_calculation(self, validated_data):
        time_in = validated_data.get('time_in', getattr(self.instance, 'time_in', None))
        time_out = validated_data.get('time_out', getattr(self.instance, 'time_out', None))
        work_hours, late_minutes, undertime_minutes = calculate_attendance(time_in, time_out)
        validated_data['work_hours'] = work_hours
        validated_data['late_minutes'] = late_minutes
        validated_data['undertime_minutes'] = undertime_minutes
        return validated_data

    def create(self, validated_data):
        return super().create(self._apply_calculation(validated_data))

    def update(self, instance, validated_data):
        return super().update(instance, self._apply_calculation(validated_data))
