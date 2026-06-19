from django import forms
from django.utils.translation import gettext_lazy as _

from .models import Inquiry


class InquiryForm(forms.ModelForm):
    """お問い合わせフォーム"""

    class Meta:
        model = Inquiry
        fields = ['name', 'email', 'phone', 'line_id', 'shop_type', 'message']
        widgets = {
            'name': forms.TextInput(attrs={
                'class': 'w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600',
                'placeholder': _('お名前'),
            }),
            'email': forms.EmailInput(attrs={
                'class': 'w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600',
                'placeholder': 'example@email.com',
            }),
            'phone': forms.TextInput(attrs={
                'class': 'w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600',
                'placeholder': '08X-XXX-XXXX',
            }),
            'line_id': forms.TextInput(attrs={
                'class': 'w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600',
                'placeholder': 'LINE ID',
            }),
            'shop_type': forms.Select(attrs={
                'class': 'w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600',
            }),
            'message': forms.Textarea(attrs={
                'class': 'w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600',
                'rows': 5,
                'placeholder': _('お問い合わせ内容をご記入ください'),
            }),
        }
