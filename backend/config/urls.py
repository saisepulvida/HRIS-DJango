from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/account/', include('apps.account.urls')),
    path('api/hr-management/', include('apps.hr_management.urls')),
    path('api/attendance/', include('apps.attendance.urls')),
]
