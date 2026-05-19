from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Profile
from .serializers import ProfileSerializer


class ProfileViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer

    @action(detail=False, methods=["get"])
    def me(self, request):
        profile = Profile.objects.first()
        if not profile:
            return Response({"detail": "No profile found."}, status=404)
        serializer = self.get_serializer(profile)
        return Response(serializer.data)
