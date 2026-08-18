from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from apps.account.models import User
from apps.account.permissions import IsAdminOrReadOnly

from .models import Department, Employee
from .serializers import DepartmentSerializer, EmployeeSerializer


class DepartmentViewSet(viewsets.ModelViewSet):
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer
    permission_classes = (IsAdminOrReadOnly,)


class EmployeeViewSet(viewsets.ModelViewSet):
    serializer_class = EmployeeSerializer
    permission_classes = (IsAdminOrReadOnly,)

    def get_queryset(self):
        user = self.request.user
        if user.role == User.Role.SYSTEM_ADMIN:
            return Employee.objects.select_related('department', 'user').all()
        return Employee.objects.select_related('department', 'user').filter(user=user)

    @action(detail=False, methods=['get'])
    def me(self, request):
        employee = Employee.objects.filter(user=request.user).first()
        if employee is None:
            return Response(None)
        return Response(self.get_serializer(employee).data)
