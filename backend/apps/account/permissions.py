from rest_framework.permissions import SAFE_METHODS, BasePermission

from .models import User


class IsSystemAdministrator(BasePermission):
    """Grants access only to System Administrator accounts."""

    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and request.user.role == User.Role.SYSTEM_ADMIN
        )


class IsAdminOrReadOnly(BasePermission):
    """System Administrators have full access. Everyone else (Employees) may
    only read — object-level scoping (e.g. an employee seeing only their own
    record) is left to each view's get_queryset().
    """

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        if request.user.role == User.Role.SYSTEM_ADMIN:
            return True
        return request.method in SAFE_METHODS
