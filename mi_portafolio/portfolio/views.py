
from django.shortcuts import render
from datetime import datetime

def inicio(request):
    hora_actual = datetime.now().hour
    
    if 5 <= hora_actual < 12:
        saludo = "Buenos días"
        icono_saludo = "☀️"
        color_saludo = "text-warning"
    elif 12 <= hora_actual < 18:
        saludo = "Buenas tardes"
        icono_saludo = "🌤️"
        color_saludo = "text-info"
    else:
        saludo = "Buenas noches"
        icono_saludo = "🌙"
        color_saludo = "text-primary"
    
    contexto = {
        'saludo': saludo,
        'icono_saludo': icono_saludo,
        'color_saludo': color_saludo,
        'nombre': 'Tomás Fuentes',
        'profesion': 'Desarrollador Full Stack',
        'biografia': 'Soy un desarrollador apasionado por crear soluciones tecnológicas innovadoras.'
    }
    
    return render(request, 'portfolio/inicio.html', contexto)

def proyectos(request):
    """Vista para mostrar proyectos filtrados por estado"""
    todos_los_proyectos = [
        {
            "title": "Proyecto A", 
            "description": "Desarrollo web con Django", 
            "in_progress": True, 
            "image": "img1.jpg",
            "tecnologias": ["Django", "Python", "Bootstrap"],
            "progreso": 75
        },
        {
            "title": "Proyecto B", 
            "description": "Aplicación móvil con Flutter", 
            "in_progress": False, 
            "image": "img2.jpg",
            "tecnologias": ["Flutter", "Dart", "Firebase"],
            "progreso": 100
        },
        {
            "title": "Proyecto C", 
            "description": "Análisis de datos con Python", 
            "in_progress": True, 
            "image": "img3.jpg",
            "tecnologias": ["Python", "Pandas", "Matplotlib"],
            "progreso": 60
        },
    ]
    
    # Filtrar proyectos en desarrollo
    proyectos_en_desarrollo = [p for p in todos_los_proyectos if p['in_progress']]
    proyectos_completados = [p for p in todos_los_proyectos if not p['in_progress']]
    
    contexto = {
        'proyectos_en_desarrollo': proyectos_en_desarrollo,
        'proyectos_completados': proyectos_completados,
        'total_proyectos': len(todos_los_proyectos),
        'proyectos_activos': len(proyectos_en_desarrollo)
    }
    
    return render(request, 'portfolio/proyectos.html', contexto)

def contacto(request):
    """Vista para el formulario de contacto"""
    contexto = {
        'titulo': 'Contáctame',
        'subtitulo': 'Estoy siempre abierto a nuevas oportunidades y colaboraciones'
    }
    
    return render(request, 'portfolio/contacto.html', contexto)