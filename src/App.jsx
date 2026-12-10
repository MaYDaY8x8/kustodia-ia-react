import { useState } from 'react';
import './App.css';
import CatalogoCMS from './components/CatalogoCMS';
import SoporteTecnico from './components/SoporteTecnico';
import ComunidadUsuarios from './components/ComunidadUsuarios';
import AuditoriaSeguridad from './components/AuditoriaSeguridad';

const DATOS_CASOS = {
  hogar: {
    badge: 'Residencial',
    titulo: 'Tranquilidad total para tu familia estés donde estés',
    desc: 'Recibe alertas instantáneas cuando tus hijos llegan del colegio, otorga acceso temporal al personal de limpieza sin entregar llaves físicas y activa la simulación de presencia cuando salgas de viaje.',
    items: [
      '✓ Apertura sin llaves mediante huella o rostro',
      '✓ Alertas perimetrales sin falsas alarmas por mascotas',
      '✓ Encendido automático de luces al detectar movimiento nocturno',
    ],
    kitTitulo: 'Kit Recomendado Hogar',
    kitItems: ['• 1 Cerradura K-Lock Pro', '• 2 Cámaras K-Vision 4K', '• 1 Hub Kustodia Core'],
  },
  corporativo: {
    badge: 'Corporativo y Oficinas',
    titulo: 'Control de asistencia y vigilancia proactiva para tu empresa',
    desc: 'Gestiona el acceso de empleados por horarios, protege salas de servidores o almacenes con reconocimiento facial y supervisa tus oficinas desde un solo panel gerencial.',
    items: [
      '✓ Registro automático de ingresos y salidas del personal',
      '✓ Detección de intrusos fuera del horario laboral',
      '✓ Ahorro energético con apagado inteligente de climatización y luces',
    ],
    kitTitulo: 'Kit Recomendado Oficina',
    kitItems: ['• 1 Terminal K-Gate Facial', '• 4 Cámaras K-Vision 4K', '• 1 Hub Kustodia Core'],
  },
  condominios: {
    badge: 'Condominios y Edificios',
    titulo: 'Accesos rápidos para residentes y seguridad blindada para visitas',
    desc: 'Moderniza la recepción de tu edificio con pases QR temporales para invitados y delivery, eliminando cuadernos manuales y reduciendo costos de vigilancia.',
    items: [
      '✓ Códigos QR de un solo uso enviados por WhatsApp a visitantes',
      '✓ Bitácora digital auditada disponible para la junta de propietarios',
      '✓ Monitoreo continuo en cocheras, ascensores y perímetros',
    ],
    kitTitulo: 'Kit Recomendado Edificio',
    kitItems: ['• 2 Terminales K-Gate', '• 8 Cámaras K-Vision 4K', '• 2 Hubs Redundantes'],
  },
};

const PREGUNTAS_FAQ = [
  {
    pregunta: '¿Qué pasa si se va la luz o el internet?',
    respuesta:
      'Nuestras cerraduras funcionan con baterías internas de larga duración y llave física de emergencia. Además, el Hub Central cuenta con respaldo energético de 8 horas y sigue operando localmente sin internet.',
  },
  {
    pregunta: '¿Es fácil de hackear un sistema inteligente?',
    respuesta:
      'No. Utilizamos cifrado bancario AES-256 de extremo a extremo, autenticación de dos factores y redes IoT aisladas de tu Wi-Fi principal para máxima ciberseguridad.',
  },
  {
    pregunta: '¿Puedo instalarlo en una puerta antigua?',
    respuesta:
      'Sí. Nuestros técnicos evalúan el grosor y material de tu puerta (madera, metal o blindada) para adaptar la cerradura biométrica sin dañar la estética original.',
  },
  {
    pregunta: '¿Qué cobertura geográfica tienen?',
    respuesta:
      'Realizamos instalación presencial llave en mano y soporte técnico en toda Lima Metropolitana, y enviamos kits preconfigurados a todo el Perú.',
  },
];

function App() {
  const [casoActivo, setCasoActivo] = useState('hogar');
  const [tipoInmueble, setTipoInmueble] = useState('departamento');
  const [cantCerraduras, setCantCerraduras] = useState(1);
  const [cantCamaras, setCantCamaras] = useState(2);
  const [clienteNombre, setClienteNombre] = useState('');
  const [faqAbiertas, setFaqAbiertas] = useState({});
  const [logs, setLogs] = useState([
    {
      id: 1,
      usuario: 'Sistema Kustodia IA',
      accion: 'Inicio de Sesión Operativa',
      detalle: 'Módulo Cliente inicializado en entorno React + Vite',
      fechaHora: new Date().toLocaleString('es-PE'),
    },
  ]);

  const registrarLog = (accion, detalle) => {
    const nuevoLog = {
      id: Date.now() + Math.random(),
      usuario: clienteNombre.trim() || 'Operador Kustodia IA',
      accion,
      detalle,
      fechaHora: new Date().toLocaleString('es-PE'),
    };
    setLogs((prev) => [nuevoLog, ...prev]);
  };

  const handleAgregarCotizacion = (producto) => {
    if (producto.categoria === 'cerraduras') {
      setCantCerraduras((prev) => Number(prev) + 1);
    } else if (producto.categoria === 'camaras') {
      setCantCamaras((prev) => Number(prev) + 1);
    }
    registrarLog('Cotizador', `Agregó "${producto.nombre}" a la cotización estimada`);
  };

  const totalEstimado =
    540 + (Number(cantCerraduras) || 0) * 1290 + (Number(cantCamaras) || 0) * 680;
  const precioFormateado = 'S/ ' + totalEstimado.toLocaleString('es-PE');

  const handleEnviarCotizacion = (e) => {
    e.preventDefault();
    registrarLog(
      'Solicitud de Cotización',
      `${clienteNombre} (${tipoInmueble}) - Estimado: ${precioFormateado}`
    );
    alert(
      `¡Gracias ${clienteNombre}! Tu solicitud de cotización para ${tipoInmueble} (${precioFormateado}) está lista para enviarse a un asesor de Kustodia IA.`
    );
  };

  const toggleFaq = (index) => {
    setFaqAbiertas((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const casoActual = DATOS_CASOS[casoActivo];

  return (
    <>
      <header className="navbar">
        <div className="container nav-content">
          <div className="logo">
            <span className="logo-icon">🛡️</span>
            <span className="logo-text">
              Kustodia <span className="highlight">IA</span>
            </span>
          </div>
          <nav className="nav-links">
            <a href="#soluciones">Soluciones IA</a>
            <a href="#catalogo">Catálogo CMS</a>
            <a href="#soporte">Soporte Técnico</a>
            <a href="#comunidad">Clientes</a>
            <a href="#auditoria">Auditoría</a>
            <a href="#cotizador">Cotizador</a>
          </nav>
          <a href="#cotizador" className="btn btn-primary">
            Cotizar Ahora
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <span className="badge">Vigilancia Activa 24/7 en Lima</span>
            <h1>Seguridad inteligente que previene intrusiones antes de que ocurran</h1>
            <p>
              Integramos cerraduras biométricas, cámaras con visión artificial y domótica
              centralizada en una sola plataforma. Instalación profesional llave en mano.
            </p>
            <div className="hero-buttons">
              <a href="#cotizador" className="btn btn-primary">
                Solicitar Asesoría
              </a>
              <a href="#catalogo" className="btn btn-outline">
                Ver Catálogo
              </a>
            </div>
            <div className="trust-badges">
              <span>✓ Cifrado AES-256</span>
              <span>✓ Soporte Local</span>
              <span>✓ Respaldo ante cortes</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="live-monitor">
              <div className="monitor-header">
                <span className="status-dot"></span>
                <span>CÁMARA PRINCIPAL • IA ACTIVA</span>
                <span className="tag-safe">SEGURO</span>
              </div>
              <div className="monitor-body">
                <div className="ai-box">
                  <span className="ai-label">Humano Identificado: Residente (99.4%)</span>
                </div>
                <div className="monitor-stats">
                  <div className="stat-item">
                    <small>Acceso Biométrico</small>
                    <strong>Desbloqueado • 18:42</strong>
                  </div>
                  <div className="stat-item">
                    <small>Falsas Alarmas Hoy</small>
                    <strong>0 (Filtro IA Activo)</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="soluciones" className="pillars">
        <div className="container">
          <div className="section-header">
            <h2>¿Por qué elegir Kustodia IA?</h2>
            <p>Eliminamos la complejidad de usar múltiples aplicaciones para proteger tu propiedad.</p>
          </div>
          <div className="pillars-grid">
            <div className="pillar-card">
              <div className="pillar-icon">👁️</div>
              <h3>Visión Artificial Proactiva</h3>
              <p>
                Nuestras cámaras diferencian personas de mascotas o sombras, enviando alertas reales
                a tu celular al instante.
              </p>
            </div>
            <div className="pillar-card">
              <div className="pillar-icon">🔐</div>
              <h3>Control Biométrico Total</h3>
              <p>
                Apertura por huella, rostro o códigos temporales para visitas, con registro exacto de
                cada ingreso y salida.
              </p>
            </div>
            <div className="pillar-card">
              <div className="pillar-icon">🛠️</div>
              <h3>Servicio Llave en Mano</h3>
              <p>
                Nos encargamos de todo: asesoría, suministro de hardware, cableado, configuración en
                red y mantenimiento local.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CatalogoCMS
        onAgregarCotizacion={handleAgregarCotizacion}
        onRegistrarLog={registrarLog}
      />

      <section id="casos-uso" className="use-cases">
        <div className="container">
          <div className="section-header">
            <h2>Soluciones por Tipo de Cliente</h2>
            <p>Selecciona tu perfil para descubrir cómo Kustodia IA protege tu entorno.</p>
          </div>
          <div className="tabs-bar">
            <button
              type="button"
              className={`tab-btn ${casoActivo === 'hogar' ? 'active' : ''}`}
              onClick={() => setCasoActivo('hogar')}
            >
              🏠 Hogar (Smart Home)
            </button>
            <button
              type="button"
              className={`tab-btn ${casoActivo === 'corporativo' ? 'active' : ''}`}
              onClick={() => setCasoActivo('corporativo')}
            >
              💼 Corporativo y Oficinas
            </button>
            <button
              type="button"
              className={`tab-btn ${casoActivo === 'condominios' ? 'active' : ''}`}
              onClick={() => setCasoActivo('condominios')}
            >
              🏢 Condominios y Edificios
            </button>
          </div>

          <div id="caso-contenido" className="case-box">
            <div className="case-info">
              <span className="badge">{casoActual.badge}</span>
              <h3>{casoActual.titulo}</h3>
              <p>{casoActual.desc}</p>
              <ul className="case-list">
                {casoActual.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="case-visual">
              <div className="case-card-preview">
                <h4>{casoActual.kitTitulo}</h4>
                {casoActual.kitItems.map((k, i) => (
                  <p key={i}>{k}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SoporteTecnico onRegistrarLog={registrarLog} />

      <ComunidadUsuarios onRegistrarLog={registrarLog} />

      <AuditoriaSeguridad logs={logs} onRegistrarLog={registrarLog} />

      <section id="cotizador" className="quote-section">
        <div className="container quote-grid">
          <div className="quote-form-box">
            <h2>Cotizador Rápido</h2>
            <p>Calcula una inversión estimada en segundos y recibe asesoría técnica en Lima.</p>
            <form onSubmit={handleEnviarCotizacion}>
              <div className="form-group">
                <label htmlFor="tipoInmueble">Tipo de Propiedad</label>
                <select
                  id="tipoInmueble"
                  value={tipoInmueble}
                  onChange={(e) => setTipoInmueble(e.target.value)}
                >
                  <option value="departamento">Departamento</option>
                  <option value="casa">Casa Residencial</option>
                  <option value="oficina">Oficina / Local Comercial</option>
                  <option value="condominio">Condominio / Edificio</option>
                </select>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="cantCerraduras">Cerraduras Smart</label>
                  <input
                    type="number"
                    id="cantCerraduras"
                    min="0"
                    max="20"
                    value={cantCerraduras}
                    onChange={(e) => setCantCerraduras(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cantCamaras">Cámaras con IA</label>
                  <input
                    type="number"
                    id="cantCamaras"
                    min="0"
                    max="30"
                    value={cantCamaras}
                    onChange={(e) => setCantCamaras(e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="clienteNombre">Nombre o Empresa</label>
                <input
                  type="text"
                  id="clienteNombre"
                  placeholder="Ej. Carlos Mendoza"
                  value={clienteNombre}
                  onChange={(e) => setClienteNombre(e.target.value)}
                  required
                />
              </div>
              <div className="estimate-display">
                <span>Inversión Estimada (Inc. Instalación):</span>
                <strong id="precioEstimado">{precioFormateado}</strong>
              </div>
              <button type="submit" className="btn btn-primary btn-full">
                Solicitar Propuesta por WhatsApp
              </button>
            </form>
          </div>

          <div id="faq" className="faq-box">
            <h2>Preguntas Frecuentes</h2>
            {PREGUNTAS_FAQ.map((faq, index) => {
              const abierta = Boolean(faqAbiertas[index]);
              return (
                <div key={index} className={`faq-item ${abierta ? 'active' : ''}`}>
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => toggleFaq(index)}
                  >
                    {faq.pregunta} <span>{abierta ? '−' : '+'}</span>
                  </button>
                  {abierta && (
                    <div className="faq-answer">
                      <p>{faq.respuesta}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-content">
          <div>
            <strong>Kustodia IA Perú</strong>
            <p>Seguridad física y control de accesos impulsado por Inteligencia Artificial.</p>
          </div>
          <div>
            <p>Miraflores, Lima - Perú | Soporte Técnico Local ({logs.length} logs registrados)</p>
            <small>© 2026 Kustodia IA. Proyecto Académico CIBERTEC.</small>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;