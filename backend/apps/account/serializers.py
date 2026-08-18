from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from .models import User


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 'role')


class HRISTokenObtainPairSerializer(TokenObtainPairSerializer):
    """Adds the current user's profile to the login response, so the frontend
    doesn't need a second round-trip just to know who logged in and their role.
    """

    def validate(self, attrs):
        data = super().validate(attrs)
        data['user'] = UserSerializer(self.user).data
        return data
