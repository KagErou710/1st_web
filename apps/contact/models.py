from django.db import models


class Inquiry(models.Model):
    """お問い合わせフォームから送信された内容"""

    class ShopType(models.TextChoices):
        RESTAURANT = 'restaurant', '飲食店'
        BEAUTY = 'beauty', '美容院・サロン'
        RETAIL = 'retail', '小売店'
        OTHER = 'other', 'その他'

    name = models.CharField('名前', max_length=100)
    email = models.EmailField('メールアドレス')
    phone = models.CharField('電話番号', max_length=30, blank=True)
    line_id = models.CharField('LINE ID', max_length=100, blank=True)
    shop_type = models.CharField(
        '店舗種別', max_length=20, choices=ShopType.choices, default=ShopType.OTHER
    )
    message = models.TextField('お問い合わせ内容')
    is_read = models.BooleanField('既読', default=False)
    created_at = models.DateTimeField('送信日時', auto_now_add=True)

    class Meta:
        verbose_name = 'お問い合わせ'
        verbose_name_plural = 'お問い合わせ'
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} ({self.created_at:%Y-%m-%d %H:%M})'
