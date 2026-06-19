from django.conf import settings
from django.urls import reverse_lazy
from django.views.generic import CreateView, TemplateView

from .forms import InquiryForm


class InquiryCreateView(CreateView):
    """お問い合わせフォームの表示・送信処理"""

    form_class = InquiryForm
    template_name = 'contact/contact_form.html'
    success_url = reverse_lazy('contact:thanks')

    def form_valid(self, form):
        response = super().form_valid(form)
        self._send_notification_email(self.object)
        return response

    def _send_notification_email(self, inquiry):
        """SENDGRID_API_KEY が設定されている場合のみ通知メールを送信する（未設定時はDB保存のみ）"""
        if not settings.SENDGRID_API_KEY or not settings.CONTACT_NOTIFICATION_TO_EMAIL:
            return

        from sendgrid import SendGridAPIClient
        from sendgrid.helpers.mail import Mail

        mail = Mail(
            from_email=settings.CONTACT_NOTIFICATION_FROM_EMAIL,
            to_emails=settings.CONTACT_NOTIFICATION_TO_EMAIL,
            subject=f'【お問い合わせ】{inquiry.name} 様より',
            plain_text_content=(
                f'名前: {inquiry.name}\n'
                f'メール: {inquiry.email}\n'
                f'電話番号: {inquiry.phone}\n'
                f'LINE ID: {inquiry.line_id}\n'
                f'店舗種別: {inquiry.get_shop_type_display()}\n\n'
                f'内容:\n{inquiry.message}'
            ),
        )
        SendGridAPIClient(settings.SENDGRID_API_KEY).send(mail)


class InquiryThanksView(TemplateView):
    """送信完了後のサンクスページ"""

    template_name = 'contact/thanks.html'
