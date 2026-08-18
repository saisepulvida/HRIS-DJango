from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from . import views

urlpatterns = [
    path('login/', views.LoginView.as_view(), name='account-login'),
    path('refresh/', TokenRefreshView.as_view(), name='account-refresh'),
    path('me/', views.MeView.as_view(), name='account-me'),
]
