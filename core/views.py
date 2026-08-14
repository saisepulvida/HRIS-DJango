from django.contrib.auth.decorators import login_required
from django.shortcuts import redirect, render
from django.utils import timezone


def home(request):
    if request.user.is_authenticated:
        return redirect('dashboard')
    return redirect('login')


@login_required
def dashboard(request):
    employee = getattr(request.user, 'employee_profile', None)
    attendance_records = None
    today_status = None

    if employee is not None:
        attendance_records = employee.attendance_records.all()[:5]
        today_status = employee.attendance_records.filter(date=timezone.localdate()).first()

    return render(request, 'dashboard.html', {
        'employee': employee,
        'attendance_records': attendance_records,
        'today_status': today_status,
    })
