from rest_framework import serializers
from .models import Topic, Post

class PostSerializer(serializers.ModelSerializer):
    author = serializers.StringRelatedField()

    class Meta:
        model = Post
        fields = '__all__'


class TopicSerializer(serializers.ModelSerializer):
    author = serializers.StringRelatedField()
    posts = PostSerializer(many=True, read_only=True)

    class Meta:
        model = Topic
        fields = '__all__'