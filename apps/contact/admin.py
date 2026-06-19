from django.contrib import admin

from .models import Inquiry


@admin.register(Inquiry)
class InquiryAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'shop_type', 'is_read', 'created_at')
    list_filter = ('is_read', 'shop_type')
    search_fields = ('name', 'email', 'message')
    readonly_fields = ('created_at',)
