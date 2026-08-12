from django.contrib import admin
from django.urls import path
from blooddonar import views

urlpatterns = [
    path('admin/', admin.site.urls),

    # Admin Panel
    path('', views.donor_home, name='donor_home'),
    path('delete/<int:id>/', views.delete_donor, name='delete_donor'),
    path('update/<int:id>/', views.update_donor, name='update_donor'),

    # User Panel
    path('user/', views.user_home, name='user_home'),
    path('profile/', views.profile, name='profile'),
]