from django.views.generic import TemplateView

from apps.portfolio.models import Portfolio


class IndexView(TemplateView):
    """トップページ"""

    template_name = 'core/index.html'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['portfolio_list'] = Portfolio.objects.all()[:3]
        return context
