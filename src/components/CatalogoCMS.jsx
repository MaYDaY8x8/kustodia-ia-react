import { useEffect, useState } from 'react';
import {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
} from '../services/productoService';

const PRODUCTOS_RESPALDO = [
  {
    id: '1',
    nombre: 'Cerradura Biométrica K-Lock Pro',
    categoria: 'cerraduras',
    tag: 'Más Vendido',
    icono: '🚪',
    descripcion: 'Reconocimiento facial 3D, huella dactilar ultrarrápida y clave temporal por app.',
    fichaTecnica:
      'Apertura por reconocimiento facial infrarrojo, huella biométrica (0.3s), tarjeta RFID, llave física y códigos temporales desde App. Batería recargable de 6 meses con alerta de carga baja.',
    precio: 1290,
    incluye: 'inc. instalación',
    activo: true,
  },
  {
    id: '2',
    nombre: 'Cámara Exterior K-Vision 4K',
    categoria: 'camaras',
    tag: 'Visión IA',
    icono: '📹',
    descripcion: 'Detección humana inteligente, seguimiento automático y visión nocturna a color.',
    fichaTecnica:
      'Resolución 4K Ultra HD, algoritmo de visión artificial integrado (ignora mascotas y lluvia), sirena disuasiva activa, audio bidireccional y resistencia IP67.',
    precio: 680,
    incluye: 'inc. instalación',
    activo: true,
  },
  {
    id: '3',
    nombre: 'Hub Central Kustodia Core',
    categoria: 'ecosistema',
    tag: 'Central',
    icono: '🎛️',
    descripcion: 'Unifica cerraduras, cámaras, luces y sensores en una sola interfaz con respaldo de batería.',
    fichaTecnica:
      'Compatible con protocolos Matter, Zigbee 3.0 y Wi-Fi 6. Incluye batería interna de respaldo de 8 horas ante cortes de luz y almacenamiento local cifrado.',
    precio: 540,
    incluye: 'inc. configuración',
    activo: true,
  },
  {
    id: '4',
    nombre: 'Control de Acceso K-Gate',
    categoria: 'cerraduras',
    tag: 'Condominios',
    icono: '🏢',
    descripcion: 'Terminal facial y QR para puertas principales de edificios y oficinas corporativas.',
    fichaTecnica:
      'Capacidad para 5,000 rostros y 10,000 tarjetas. Genera pases QR dinámicos para visitantes y registra bitácora exportable en tiempo real.',
    precio: 1850,
    incluye: 'inc. instalación',
    activo: true,
  },
];

function CatalogoCMS({ onAgregarCotizacion, onRegistrarLog }) {
  const [productos, setProductos] = useState([]);
  const [categoriaActiva, setCategoriaActiva] = useState('todos');
  const [productoModal, setProductoModal] = useState(null);
  const [mostrarFormCMS, setMostrarFormCMS] = useState(false);
  const [estadoApi, setEstadoApi] = useState('Conectando...');

  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: '',
    categoria: 'cerraduras',
    tag: 'Nuevo Equipo',
    icono: '🛡️',
    precio: '',
    descripcion: '',
    fichaTecnica: '',
  });

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await obtenerProductos();
        setProductos(Array.isArray(data) && data.length > 0 ? data : PRODUCTOS_RESPALDO);
        setEstadoApi('JSON Server activo (puerto 3001)');
      } catch {
        setProductos(PRODUCTOS_RESPALDO);
        setEstadoApi('Modo local de respaldo (sin API)');
      }
    };
    cargar();
  }, []);

  const productosVisibles = productos.filter((prod) => {
    if (!prod.activo) return false;
    if (categoriaActiva === 'todos') return true;
    return prod.categoria === categoriaActiva;
  });

  const handleCrearProducto = async (e) => {
    e.preventDefault();
    const precioNum = Number(nuevoProducto.precio);
    if (!nuevoProducto.nombre.trim() || !precioNum || precioNum <= 0) return;

    const item = {
      id: String(Date.now()),
      nombre: nuevoProducto.nombre.trim(),
      categoria: nuevoProducto.categoria,
      tag: nuevoProducto.tag.trim() || 'Equipo IA',
      icono: nuevoProducto.icono || '🛡️',
      precio: precioNum,
      incluye: 'inc. instalación',
      descripcion:
        nuevoProducto.descripcion.trim() ||
        'Equipo certificado de seguridad física y control inteligente Kustodia IA.',
      fichaTecnica:
        nuevoProducto.fichaTecnica.trim() ||
        'Compatible con plataforma Kustodia IA, cifrado AES-256 y soporte técnico en Lima.',
      activo: true,
    };

    try {
      const creado = await crearProducto(item);
      setProductos((prev) => [...prev, creado]);
    } catch {
      setProductos((prev) => [...prev, item]);
    }

    onRegistrarLog?.('CMS - Publicar Producto', `Publicó "${item.nombre}" (S/ ${item.precio})`);
    setNuevoProducto({
      nombre: '',
      categoria: 'cerraduras',
      tag: 'Nuevo Equipo',
      icono: '🛡️',
      precio: '',
      descripcion: '',
      fichaTecnica: '',
    });
    setMostrarFormCMS(false);
  };

  const handleOcultarProducto = async (prod) => {
    const actualizado = { ...prod, activo: false };
    try {
      await actualizarProducto(prod.id, actualizado);
    } catch {
      // Si el servidor no está activo, igual actualizamos el estado local
    }
    setProductos((prev) => prev.map((p) => (p.id === prod.id ? actualizado : p)));
    onRegistrarLog?.('CMS - Retirar Producto', `Ocultó del catálogo "${prod.nombre}"`);
  };

  return (
    <section id="catalogo" className="catalog">
      <div className="container">
        <div className="section-header">
          <span className="badge">Módulo 1 • CMS de Catálogo ({estadoApi})</span>
          <h2>Catálogo de Productos y Sistemas</h2>
          <p>Filtra nuestros equipos certificados de seguridad física y control de accesos.</p>
          <div style={{ marginTop: '14px' }}>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setMostrarFormCMS((prev) => !prev)}
            >
              {mostrarFormCMS ? 'Cerrar Gestor CMS' : '+ Publicar Nuevo Equipo (CMS)'}
            </button>
          </div>
        </div>

        {mostrarFormCMS && (
          <form
            onSubmit={handleCrearProducto}
            className="quote-form-box"
            style={{ marginBottom: '32px' }}
          >
            <h3>Publicar Equipo en el Catálogo</h3>
            <div className="form-row" style={{ marginTop: '14px' }}>
              <div className="form-group">
                <label htmlFor="cmsNombre">Nombre del Equipo</label>
                <input
                  id="cmsNombre"
                  type="text"
                  placeholder="Ej. Sensor Perimetral Láser K-Guard"
                  value={nuevoProducto.nombre}
                  onChange={(e) =>
                    setNuevoProducto({ ...nuevoProducto, nombre: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="cmsCategoria">Categoría</label>
                <select
                  id="cmsCategoria"
                  value={nuevoProducto.categoria}
                  onChange={(e) =>
                    setNuevoProducto({ ...nuevoProducto, categoria: e.target.value })
                  }
                >
                  <option value="cerraduras">Cerraduras Smart</option>
                  <option value="camaras">Cámaras IA</option>
                  <option value="ecosistema">Ecosistema Domótico</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cmsPrecio">Precio Referencial (S/)</label>
                <input
                  id="cmsPrecio"
                  type="number"
                  min="1"
                  placeholder="Ej. 950"
                  value={nuevoProducto.precio}
                  onChange={(e) =>
                    setNuevoProducto({ ...nuevoProducto, precio: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="cmsTag">Etiqueta</label>
                <input
                  id="cmsTag"
                  type="text"
                  value={nuevoProducto.tag}
                  onChange={(e) =>
                    setNuevoProducto({ ...nuevoProducto, tag: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="cmsDesc">Descripción Corta</label>
              <input
                id="cmsDesc"
                type="text"
                placeholder="Resumen breve para la tarjeta del catálogo"
                value={nuevoProducto.descripcion}
                onChange={(e) =>
                  setNuevoProducto({ ...nuevoProducto, descripcion: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label htmlFor="cmsFicha">Ficha Técnica</label>
              <textarea
                id="cmsFicha"
                rows="2"
                placeholder="Especificaciones técnicas detalladas..."
                value={nuevoProducto.fichaTecnica}
                onChange={(e) =>
                  setNuevoProducto({ ...nuevoProducto, fichaTecnica: e.target.value })
                }
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Guardar en Catálogo
            </button>
          </form>
        )}

        <div className="filter-bar">
          {[
            { id: 'todos', label: 'Todos' },
            { id: 'cerraduras', label: 'Cerraduras Smart' },
            { id: 'camaras', label: 'Cámaras IA' },
            { id: 'ecosistema', label: 'Ecosistema Domótico' },
          ].map((filtro) => (
            <button
              key={filtro.id}
              type="button"
              className={`filter-btn ${categoriaActiva === filtro.id ? 'active' : ''}`}
              onClick={() => setCategoriaActiva(filtro.id)}
            >
              {filtro.label}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {productosVisibles.map((prod) => (
            <div key={prod.id} className="product-card">
              <div className="product-tag">{prod.tag}</div>
              <div className="product-img">{prod.icono}</div>
              <h3>{prod.nombre}</h3>
              <p className="product-desc">{prod.descripcion}</p>
              <div className="product-price">
                S/ {Number(prod.precio).toLocaleString('es-PE')}{' '}
                <span>{prod.incluye || 'inc. instalación'}</span>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-full"
                onClick={() => setProductoModal(prod)}
              >
                Ver Ficha Técnica
              </button>
              <button
                type="button"
                className="btn btn-outline btn-full"
                style={{ marginTop: '8px', padding: '7px 12px', fontSize: '0.82rem' }}
                onClick={() => handleOcultarProducto(prod)}
              >
                Ocultar del Catálogo
              </button>
            </div>
          ))}
        </div>
      </div>

      {productoModal && (
        <div className="modal" onClick={() => setProductoModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="close-modal"
              onClick={() => setProductoModal(null)}
              aria-label="Cerrar modal"
            >
              &times;
            </button>
            <span className="badge">Especificaciones Técnicas</span>
            <h3>{productoModal.nombre}</h3>
            <p>{productoModal.fichaTecnica || productoModal.descripcion}</p>
            <div className="modal-price">
              S/ {Number(productoModal.precio).toLocaleString('es-PE')} (Inc. Instalación)
            </div>
            <a
              href="#cotizador"
              className="btn btn-primary btn-full"
              onClick={() => {
                onAgregarCotizacion?.(productoModal);
                setProductoModal(null);
              }}
            >
              Agregar a mi Cotización
            </a>
          </div>
        </div>
      )}
    </section>
  );
}

export default CatalogoCMS;