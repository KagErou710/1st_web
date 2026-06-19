"""
URL configuration for config project.
"""
from django.conf import settings
from django.conf.urls.i18n import i18n_patterns
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

# 管理画面のタイトルを変更
admin.site.site_header = settings.ADMIN_SITE_HEADER
admin.site.site_title = settings.ADMIN_SITE_HEADER
admin.site.index_title = 'サイト管理パネル'

# 言語切替フォーム用（{% trans %}と組み合わせてヘッダーから言語を切り替える）
urlpatterns = [
    path('i18n/', include('django.conf.urls.i18n')),
]

# タイ語（デフォルト・プレフィックスなし）/ 英語（/en/）で言語別にURLを振り分ける
urlpatterns += i18n_patterns(
    path('admin/', admin.site.urls),
    path('', include('apps.core.urls')),
    path('contact/', include('apps.contact.urls')),
    prefix_default_language=False,
)

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
