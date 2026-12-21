from django.urls import path

from landing import views

# The same paths as the React entries (`legacy-react/vite.config.ts`), so no
# link or search result breaks at the cut-over.
urlpatterns = [
    path("", views.index, name="index"),
    path("acerca/", views.about, name="about"),
    path("conducta/", views.conduct, name="conduct"),
    path("hotel/", views.hotel, name="hotel"),
    path("patrocinio/", views.sponsor, name="sponsor"),
]
