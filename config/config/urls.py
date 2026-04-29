from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from forum.views import TopicViewSet, PostViewSet
from reactions.views import ReactionViewSet
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

router = DefaultRouter()
router.register(r'topics', TopicViewSet)
router.register(r'posts', PostViewSet)
router.register(r'reactions', ReactionViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]

urlpatterns += [
    path('api/token/', TokenObtainPairView.as_view()),
    path('api/token/refresh/', TokenRefreshView.as_view()),
]
