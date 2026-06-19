"""
共通設定（開発・本番どちらからも読み込まれる）
"""
import os
from pathlib import Path

from dotenv import load_dotenv

# プロジェクトルート（config/settings/base.py から3階層上）
BASE_DIR = Path(__file__).resolve().parent.parent.parent

# .env ファイルを読み込む（存在しない場合は何もしない）
load_dotenv(BASE_DIR / '.env')

# SECRET_KEY は必ず環境変数から取得する（ハードコード禁止）
SECRET_KEY = os.environ.get(
    'SECRET_KEY',
    'django-insecure-local-dev-only-change-me-in-production',
)

DEBUG = False

ALLOWED_HOSTS = []

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'django.contrib.sitemaps',
    'django.contrib.humanize',

    # 自社サイト用アプリ
    'apps.core',
    'apps.portfolio',
    'apps.services',
    'apps.contact',
    'apps.blog',
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.locale.LocaleMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'config.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        # プロジェクト共通テンプレート（base.html等）
        'DIRS': [BASE_DIR / 'templates'],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
                'django.template.context_processors.i18n',
            ],
        },
    },
]

WSGI_APPLICATION = 'config.wsgi.application'

# Database はデフォルトで SQLite（開発用）。本番は production.py で上書きする。
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

# 多言語対応：タイ語をデフォルト、英語をサブとする
LANGUAGE_CODE = 'th'

TIME_ZONE = 'Asia/Bangkok'

USE_I18N = True

USE_TZ = True

LANGUAGES = [
    ('th', 'ไทย'),
    ('en', 'English'),
]

LOCALE_PATHS = [
    BASE_DIR / 'locale',
]

# 静的ファイル
STATIC_URL = 'static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'

# メディアファイル（アップロード画像）
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# 管理画面のタイトル
ADMIN_SITE_HEADER = 'サイト管理パネル'

# お問い合わせメール送信用 SendGrid 設定
# .env に SENDGRID_API_KEY を設定すると有効になり、未設定の場合はDB保存のみで動作する
SENDGRID_API_KEY = os.environ.get('SENDGRID_API_KEY', '')
CONTACT_NOTIFICATION_FROM_EMAIL = os.environ.get('CONTACT_NOTIFICATION_FROM_EMAIL', 'no-reply@example.com')
CONTACT_NOTIFICATION_TO_EMAIL = os.environ.get('CONTACT_NOTIFICATION_TO_EMAIL', '')
