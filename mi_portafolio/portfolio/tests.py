from django.test import TestCase, Client
from django.urls import reverse
from datetime import datetime
# Create your tests here.
class PortfolioViewsTest(TestCase):
    def setUp(self):
        self.client = Client()
    
    def test_vista_inicio(self):
        """Prueba que la página de inicio carga correctamente"""
        response = self.client.get(reverse('portfolio:inicio'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Mi Portafolio')
    
    def test_vista_proyectos(self):
        """Prueba que la página de proyectos carga correctamente"""
        response = self.client.get(reverse('portfolio:proyectos'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Mis Proyectos')
    
    def test_vista_contacto(self):
        """Prueba que la página de contacto carga correctamente"""
        response = self.client.get(reverse('portfolio:contacto'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Contáctame')
    
    def test_saludo_dinamico(self):
        """Prueba que el saludo cambia según la hora"""
        response = self.client.get(reverse('portfolio:inicio'))
        hora_actual = datetime.now().hour
        
        if 5 <= hora_actual < 12:
            self.assertContains(response, 'Buenos días')
        elif 12 <= hora_actual < 18:
            self.assertContains(response, 'Buenas tardes')
        else:
            self.assertContains(response, 'Buenas noches')