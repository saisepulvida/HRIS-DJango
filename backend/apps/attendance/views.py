from rest_framework import viewsets

from apps.account.models import User
from apps.account.permissions import IsAdminOrReadOnly

from .models import Attendance
from .serializers import AttendanceSerializer


class AttendanceViewSet(viewsets.ModelViewSet):
    serializer_class = AttendanceSerializer
    permission_classes = (IsAdminOrReadOnly,)

    def get_queryset(self):
        user = self.request.user
        queryset = Attendance.objects.select_related('employee')
        if user.role == User.Role.SYSTEM_ADMIN:
            return queryset.all()
        return queryset.filter(employee__user=user)
