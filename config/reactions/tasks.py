from celery import shared_task
from django.contrib.auth import get_user_model
from .models import Reaction

User = get_user_model()

@shared_task
def update_rating(user_id):
    user = User.objects.get(id=user_id)

    likes = Reaction.objects.filter(post__author=user, reaction='like').count()
    dislikes = Reaction.objects.filter(post__author=user, reaction='dislike').count()

    user.rating = likes - dislikes
    user.save()