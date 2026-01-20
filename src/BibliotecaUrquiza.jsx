import React, { useState } from 'react';
import { Menu, X, Book, Calendar, Users, MapPin, Phone, Mail, BookOpen, Clock, Wifi, Copy, Heart, Search, ChevronRight, Facebook, Instagram, Camera, ZoomIn } from 'lucide-react';

export default function BibliotecaUrquiza() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeCategory, setActiveCategory] = useState('todas');

  const servicios = [
    { icon: Book, titulo: 'Más de 20,000 libros', desc: 'Amplio catálogo para todas las edades' },
    { icon: BookOpen, titulo: 'Consulta en sala', desc: 'Espacios cómodos para lectura' },
    { icon: Wifi, titulo: 'WiFi gratuito', desc: 'Conectividad para todos' },
    { icon: Copy, titulo: 'Fotocopias', desc: 'Servicio de impresión' },
    { icon: Heart, titulo: 'Bibliomóvil', desc: 'Llevamos la lectura a tu hogar' },
    { icon: Users, titulo: 'Rincón infantil', desc: 'Espacio especial para niños' }
  ];

  const eventos = [
    { fecha: '25 Ene', titulo: 'Club de Lectura', hora: '18:00 hs' },
    { fecha: '2 Feb', titulo: 'Cuentacuentos Infantil', hora: '16:00 hs' },
    { fecha: '10 Feb', titulo: 'Taller de Escritura', hora: '19:00 hs' }
  ];

  const novedades = [
    { titulo: 'Nuevas adquisiciones en literatura argentina', fecha: '15 Ene 2026' },
    { titulo: 'El bibliomóvil amplía su recorrido', fecha: '10 Ene 2026' },
    { titulo: 'Horarios especiales de verano', fecha: '5 Ene 2026' }
  ];

  const categorias = [
    { id: 'todas', nombre: 'Todas' },
    { id: 'biblioteca', nombre: 'Instalaciones' },
    { id: 'eventos', nombre: 'Eventos' },
    { id: 'bibliomovil', nombre: 'Bibliomóvil' },
    { id: 'comunidad', nombre: 'Comunidad' }
  ];

  const fotos = [
    { id: 1, categoria: 'biblioteca', titulo: 'Sala principal de lectura', descripcion: 'Amplio espacio con luz natural' },
    { id: 2, categoria: 'biblioteca', titulo: 'Rincón infantil', descripcion: 'Espacio dedicado a los más pequeños' },
    { id: 3, categoria: 'biblioteca', titulo: 'Estantería general', descripcion: 'Más de 20,000 libros disponibles' },
    { id: 4, categoria: 'eventos', titulo: 'Club de lectura', descripcion: 'Encuentros mensuales de lectores' },
    { id: 5, categoria: 'eventos', titulo: 'Cuentacuentos', descripcion: 'Actividades para niños todos los sábados' },
    { id: 6, categoria: 'eventos', titulo: 'Presentación de libro', descripcion: 'Autores locales comparten sus obras' },
    { id: 7, categoria: 'bibliomovil', titulo: 'El bibliomóvil en ruta', descripcion: 'Llevando lectura a la comunidad desde 1995' },
    { id: 8, categoria: 'bibliomovil', titulo: 'Atención personalizada', descripcion: 'Servicio domiciliario para adultos mayores' },
    { id: 9, categoria: 'comunidad', titulo: 'Taller de escritura', descripcion: 'Fomentando la creatividad literaria' },
    { id: 10, categoria: 'comunidad', titulo: 'Voluntarios en acción', descripcion: 'El corazón de nuestra biblioteca' },
    { id: 11, categoria: 'biblioteca', titulo: 'Fachada histórica', descripcion: 'Edificio emblmático de San José' },
    { id: 12, categoria: 'eventos', titulo: 'Ciclo de conferencias', descripcion: 'Charlas culturales abiertas a la comunidad' }
  ];

  const fotosFiltradas = activeCategory === 'todas' 
    ? fotos 
    : fotos.filter(foto => foto.categoria === activeCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <Book className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Biblioteca Popular</h1>
                <p className="text-sm text-gray-600">General Urquiza</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex space-x-8">
              <a href="#inicio" className="text-gray-700 hover:text-blue-600 transition">Inicio</a>
              <a href="#servicios" className="text-gray-700 hover:text-blue-600 transition">Servicios</a>
              <a href="#eventos" className="text-gray-700 hover:text-blue-600 transition">Eventos</a>
              <a href="#galeria" className="text-gray-700 hover:text-blue-600 transition">Galería</a>
              <a href="#institucional" className="text-gray-700 hover:text-blue-600 transition">Institucional</a>
              <a href="#contacto" className="text-gray-700 hover:text-blue-600 transition">Contacto</a>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <nav className="md:hidden pb-4 space-y-2">
              <a href="#inicio" className="block py-2 text-gray-700 hover:text-blue-600">Inicio</a>
              <a href="#servicios" className="block py-2 text-gray-700 hover:text-blue-600">Servicios</a>
              <a href="#eventos" className="block py-2 text-gray-700 hover:text-blue-600">Eventos</a>
              <a href="#galeria" className="block py-2 text-gray-700 hover:text-blue-600">Galería</a>
              <a href="#institucional" className="block py-2 text-gray-700 hover:text-blue-600">Institucional</a>
              <a href="#contacto" className="block py-2 text-gray-700 hover:text-blue-600">Contacto</a>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Fomentando la lectura desde 1904
              </h2>
              <p className="text-xl mb-8 text-blue-100">
                Un espacio de cultura, conocimiento y comunidad en San José, Entre Ríos
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
                  Hacete Socio
                </button>
                <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition">
                  Ver Catálogo
                </button>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Clock className="mr-2" size={24} />
                Horarios de Atención
              </h3>
              <div className="space-y-2 text-blue-100">
                <p><strong>Lunes a Viernes:</strong> 8:00 a 12:00 y 17:00 a 21:00</p>
                <p><strong>Sábados:</strong> 8:00 a 12:00</p>
                <p className="text-sm mt-4">Enero y Febrero: solo horario matutino</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Nuestros Servicios
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicios.map((servicio, idx) => (
              <div key={idx} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition">
                <servicio.icon className="text-blue-600 mb-4" size={40} />
                <h3 className="text-xl font-semibold mb-2">{servicio.titulo}</h3>
                <p className="text-gray-600">{servicio.desc}</p>
              </div>
            ))}
          </div>

          {/* Bibliomóvil Destacado */}
          <div className="mt-12 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 border-2 border-green-200">
            <div className="flex items-start space-x-4">
              <Heart className="text-green-600 flex-shrink-0" size={48} />
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Bibliomóvil: Lectura a Domicilio
                </h3>
                <p className="text-gray-700 mb-4">
                  Desde 1995, llevamos libros a personas con dificultades para trasladarse y a hogares de ancianos. Un servicio único que acerca la cultura a toda la comunidad.
                </p>
                <button className="text-green-600 font-semibold flex items-center hover:text-green-700">
                  Conocer más <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eventos y Novedades */}
      <section id="eventos" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Próximos Eventos */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Próximos Eventos
              </h2>
              <div className="space-y-4">
                {eventos.map((evento, idx) => (
                  <div key={idx} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition">
                    <div className="flex items-start space-x-4">
                      <div className="bg-blue-600 text-white rounded-lg p-3 text-center min-w-16">
                        <div className="text-2xl font-bold">{evento.fecha.split(' ')[0]}</div>
                        <div className="text-xs">{evento.fecha.split(' ')[1]}</div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{evento.titulo}</h3>
                        <p className="text-gray-600 flex items-center">
                          <Clock size={16} className="mr-1" /> {evento.hora}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-6 text-blue-600 font-semibold flex items-center hover:text-blue-700">
                Ver todos los eventos <ChevronRight size={20} />
              </button>
            </div>

            {/* Novedades */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Novedades
              </h2>
              <div className="space-y-4">
                {novedades.map((novedad, idx) => (
                  <div key={idx} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition border-l-4 border-blue-600">
                    <p className="text-sm text-gray-500 mb-2">{novedad.fecha}</p>
                    <h3 className="font-semibold text-lg">{novedad.titulo}</h3>
                  </div>
                ))}
              </div>
              <button className="mt-6 text-blue-600 font-semibold flex items-center hover:text-blue-700">
                Ver todas las novedades <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Institucional Breve */}
      <section id="institucional" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Más de 120 años de historia
              </h2>
              <p className="text-gray-700 mb-4">
                Fundada en 1904, la Biblioteca Popular General Urquiza es una sociedad civil sin fines de lucro dedicada a fomentar el hábito de la lectura y la cultura en nuestra comunidad.
              </p>
              <p className="text-gray-700 mb-6">
                Somos parte de un movimiento único en Argentina, gestionado por voluntarios y abierto a todos los sectores de la sociedad, actuando como puente entre la experiencia local y el proceso global de producción cultural.
              </p>
              <button className="text-blue-600 font-semibold flex items-center hover:text-blue-700">
                Conocer nuestra historia completa <ChevronRight size={20} />
              </button>
            </div>
            <div className="bg-gray-100 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Cine-Teatro Urquiza</h3>
              <p className="text-gray-700 mb-4">
                Nuestra sala histórica ha sido testigo de los acontecimientos culturales más importantes de San José: cine, teatro, conferencias, festivales y eventos comunitarios.
              </p>
              <p className="text-gray-700">
                Un espacio plural y abierto que ha servido a la comunidad durante décadas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Galería de Fotos */}
      <section id="galeria" className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Galería de Fotos
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Conoce nuestras instalaciones, eventos y actividades que realizamos día a día
            </p>
          </div>

          {/* Filtros */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categorias.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2 rounded-full font-medium transition ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
              >
                {cat.nombre}
              </button>
            ))}
          </div>

          {/* Grid de Fotos */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {fotosFiltradas.map((foto) => (
              <div
                key={foto.id}
                className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer"
                onClick={() => setSelectedImage(foto)}
              >
                {/* Placeholder de imagen con gradiente */}
                <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-blue-100 to-blue-200 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Camera className="text-blue-400" size={64} />
                  </div>
                  {/* Overlay al hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition flex items-center justify-center">
                    <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition" size={40} />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1">{foto.titulo}</h3>
                  <p className="text-sm text-gray-600">{foto.descripcion}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Mensaje si no hay fotos */}
          {fotosFiltradas.length === 0 && (
            <div className="text-center py-12">
              <Camera className="mx-auto text-gray-400 mb-4" size={64} />
              <p className="text-gray-600">No hay fotos en esta categoría</p>
            </div>
          )}
        </div>
      </section>

      {/* Modal de imagen ampliada */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full">
            <button
              className="absolute -top-12 right-0 text-white hover:text-gray-300"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <div className="bg-white rounded-lg overflow-hidden">
              {/* Placeholder de imagen grande */}
              <div className="aspect-w-16 aspect-h-9 bg-gradient-to-br from-blue-100 to-blue-200 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Camera className="text-blue-400" size={120} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedImage.titulo}</h3>
                <p className="text-gray-700">{selectedImage.descripcion}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contacto */}
      <section id="contacto" className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-xl font-bold mb-4">Ubicación</h3>
              <div className="space-y-3 text-gray-300">
                <p className="flex items-start">
                  <MapPin className="mr-2 flex-shrink-0 mt-1" size={20} />
                  25 de Mayo 1833<br />San José, Entre Ríos<br />E3283ADC
                </p>
                <p className="flex items-center">
                  <Phone className="mr-2 flex-shrink-0" size={20} />
                  (03447) 470530
                </p>
                <p className="flex items-center">
                  <Mail className="mr-2 flex-shrink-0" size={20} />
                  biburquiza@yahoo.com.ar
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Enlaces Rápidos</h3>
              <div className="space-y-2 text-gray-300">
                <a href="#" className="block hover:text-white">Catálogo en línea</a>
                <a href="#" className="block hover:text-white">Hacerse socio</a>
                <a href="#" className="block hover:text-white">Donar libros</a>
                <a href="#" className="block hover:text-white">Voluntariado</a>
                <a href="#" className="block hover:text-white">Literatura Regional</a>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Síguenos</h3>
              <div className="flex space-x-4 mb-6">
                <a href="#" className="bg-white/10 p-3 rounded-lg hover:bg-white/20 transition">
                  <Facebook size={24} />
                </a>
                <a href="#" className="bg-white/10 p-3 rounded-lg hover:bg-white/20 transition">
                  <Instagram size={24} />
                </a>
              </div>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition w-full">
                Suscribirse al Newsletter
              </button>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
            <p>© 2026 Biblioteca Popular General Urquiza - San José, Entre Ríos</p>
          </div>
        </div>
      </section>
    </div>
  );
}
np