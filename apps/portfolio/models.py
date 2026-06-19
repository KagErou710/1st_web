from django.db import models


class Portfolio(models.Model):
    """制作実績（飲食店・美容院・小売店などの納品済みWebサイト）"""

    class Category(models.TextChoices):
        RESTAURANT = 'restaurant', '飲食'
        BEAUTY = 'beauty', '美容'
        RETAIL = 'retail', '小売'
        OTHER = 'other', 'その他'

    title = models.CharField('タイトル', max_length=200)
    description = models.TextField('説明')
    image = models.ImageField('画像', upload_to='portfolio/')
    url = models.URLField('サイトURL', blank=True)
    category = models.CharField(
        'カテゴリ', max_length=20, choices=Category.choices, default=Category.OTHER
    )
    created_at = models.DateTimeField('作成日時', auto_now_add=True)

    class Meta:
        verbose_name = '制作実績'
        verbose_name_plural = '制作実績'
        ordering = ['-created_at']

    def __str__(self):
        return self.title
