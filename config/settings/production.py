"""
本番環境用設定（Railway デプロイ用）
"""
import os

import dj_database_url

from .base import *  # noqa: F401,F403

DEBUG = False

# Railway のドメインと独自ドメインを許可する
ALLOWED_HOSTS = [
    h.strip()
    for h in os.environ.get('ALLOWED_HOSTS', '.railway.app').split(',')
    if h.strip()
]

# Railway が発行する DATABASE_URL から PostgreSQL 接続情報を構築する
DATABASES = {
    'default': dj_database_url.config(
        default=os.environ.get('DATABASE_URL'),
        conn_max_age=600,
    )
}

# WhiteNoise で静的ファイルを配信（圧縮・ハッシュ付きファイル名）
STORAGES = {
    'default': {
        'BACKEND': 'django.core.files.storage.FileSystemStorage',
    },
    'staticfiles': {
        'BACKEND': 'whitenoise.storage.CompressedManifestStaticFilesStorage',
    },
}

CSRF_TRUSTED_ORIGINS = [
    o.strip()
    for o in os.environ.get(
        'CSRF_TRUSTED_ORIGINS',
        'https://*.railway.app',
    ).split(',')
    if o.strip()
]

# 本番では HTTPS を強制する
SECURE_SSL_REDIRECT = True
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')
