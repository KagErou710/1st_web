"""
開発環境用設定（ローカルでの `python manage.py runserver` 用）
"""
from .base import *  # noqa: F401,F403

DEBUG = True

ALLOWED_HOSTS = ['*']
