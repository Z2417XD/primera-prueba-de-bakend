
from django.urls import path
from . import views

app_name = 'portfolio'

urlpatterns = [
    path('', views.inicio, name='inicio'),
    path('projects/', views.proyectos, name='proyectos'),
    path('contact/', views.contacto, name='contacto'),
]