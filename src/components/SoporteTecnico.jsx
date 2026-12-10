import { useState } from 'react';

const SERVICIOS_INICIALES = [
  {
    id: 'SRV-101',
    cliente: 'Condominio Los Álamos',
    tipoServicio: 'Mantenimiento Preventivo',
    tecnico: 'Luis Paredes (Biometría y Redes)',
    fechaProgramada: '2026-12-12',
    estado: 'Pendiente',
  },
  {
    id: 'SRV-102',
    cliente: 'Oficina Miraflores Central',
    tipoServicio: 'Instalación de Cámara IA',
    tecnico: 'Carla Mendoza (Visión Artificial)',
    fechaProgramada: '2026-12-10',
    estado: 'En proceso',
  },
];

const INCIDENCIAS_INICIALES = [
  {
    id: 'INC-201',
    cliente: 'Residencia San Borja',
    descripcion: 'Sensor perimetral envía alerta tardía tras corte de luz breve.',
    fechaRegistro: '2026-12-09',
    prioridad: 'Alta',
    responsable: 'Luis Paredes',
    estado: 'En revisión',
  },
  {
    id: 'INC-202',
    cliente: 'Condominio Los Álamos',
    descripcion: 'Consulta sobre vigencia de códigos QR para visitas del fin de semana.',
    fechaRegistro: '2026-12-08',
    prioridad: 'Media',
    responsable: 'Carla Mendoza',
    estado: 'Pendiente',
  },
];

function SoporteTecnico({ onRegistrarLog }) {
  const [servicios, setServicios] = useState(SERVICIOS_INICIALES);
  const [incidencias, setIncidencias] = useState(INCIDENCIAS_INICIALES);
  const [filtroClienteInc, setFiltroClienteInc] = useState('');

  const [nuevoServicio, setNuevoServicio] = useState({
    cliente: '',
    tipoServicio: 'Mantenimiento Preventivo',
    tecnico: 'Luis Paredes (Biometría y Redes)',
    fechaProgramada: '',
  });

  const [nuevaIncidencia, setNuevaIncidencia] = useState({
    cliente: '',
    descripcion: '',
    prioridad: 'Media',
    responsable: 'Luis Paredes',
  });

  const handleAgregarServicio = (e) => {
    e.preventDefault();
    if (!nuevoServicio.cliente.trim()) return;

    const creado = {
      id: `SRV-${Math.floor(103 + Math.random() * 890)}`,
      cliente: nuevoServicio.cliente.trim(),
      tipoServicio: nuevoServicio.tipoServicio,
      tecnico: nuevoServicio.tecnico,
      fechaProgramada: nuevoServicio.fechaProgramada || '2026-12-15',
      estado: 'Pendiente',
    };

    setServicios((prev) => [creado, ...prev]);
    onRegistrarLog?.(
      'Soporte - Asignación Técnica',
      `Asignó ${creado.tipoServicio} a ${creado.tecnico} para "${creado.cliente}"`
    );

    setNuevoServicio({
      cliente: '',
      tipoServicio: 'Mantenimiento Preventivo',
      tecnico: 'Luis Paredes (Biometría y Redes)',
      fechaProgramada: '',
    });
  };

  const cambiarEstadoServicio = (id, nuevoEstado) => {
    setServicios((prev) =>
      prev.map((srv) => (srv.id === id ? { ...srv, estado: nuevoEstado } : srv))
    );
    onRegistrarLog?.(
      'Soporte - Estado de Servicio',
      `Servicio ${id} cambió a estado "${nuevoEstado}"`
    );
  };

  const handleAgregarIncidencia = (e) => {
    e.preventDefault();
    if (!nuevaIncidencia.cliente.trim() || !nuevaIncidencia.descripcion.trim()) return;

    const creada = {
      id: `INC-${Math.floor(203 + Math.random() * 790)}`,
      cliente: nuevaIncidencia.cliente.trim(),
      descripcion: nuevaIncidencia.descripcion.trim(),
      fechaRegistro: new Date().toISOString().slice(0, 10),
      prioridad: nuevaIncidencia.prioridad,
      responsable: nuevaIncidencia.responsable,
      estado: 'Pendiente',
    };

    setIncidencias((prev) => [creada, ...prev]);
    onRegistrarLog?.(
      'Mesa de Ayuda - Nueva Incidencia',
      `Registró ${creada.id} (${creada.prioridad}) para "${creada.cliente}"`
    );

    setNuevaIncidencia({
      cliente: '',
      descripcion: '',
      prioridad: 'Media',
      responsable: 'Luis Paredes',
    });
  };

  const cambiarEstadoIncidencia = (id, nuevoEstado) => {
    setIncidencias((prev) =>
      prev.map((inc) => (inc.id === id ? { ...inc, estado: nuevoEstado } : inc))
    );
    onRegistrarLog?.(
      'Mesa de Ayuda - Estado de Incidencia',
      `Incidencia ${id} actualizada a "${nuevoEstado}"`
    );
  };

  const incidenciasFiltradas = incidencias.filter((inc) => {
    const q = filtroClienteInc.trim().toLowerCase();
    if (!q) return true;
    return (
      inc.cliente.toLowerCase().includes(q) ||
      inc.descripcion.toLowerCase().includes(q) ||
      inc.responsable.toLowerCase().includes(q)
    );
  });

  return (
    <section id="soporte" className="pillars">
      <div className="container">
        <div className="section-header">
          <span className="badge">Módulo 2 • Mantenimiento y Soporte Técnico</span>
          <h2>Asignación de Técnicos y Mesa de Ayuda</h2>
          <p>
            Coordina instalaciones y mantenimientos preventivos, y da seguimiento a las
            incidencias de los clientes en tiempo real.
          </p>
        </div>

        <div className="quote-grid">
          <div className="quote-form-box">
            <h3>Asignar Personal Técnico</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>
              Estados disponibles: Pendiente, En proceso y Completado.
            </p>

            <form onSubmit={handleAgregarServicio}>
              <div className="form-group">
                <label htmlFor="srvCliente">Cliente / Condominio</label>
                <input
                  id="srvCliente"
                  type="text"
                  placeholder="Ej. Condominio Parque Sur"
                  value={nuevoServicio.cliente}
                  onChange={(e) =>
                    setNuevoServicio({ ...nuevoServicio, cliente: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="srvTipo">Tipo de Servicio</label>
                  <select
                    id="srvTipo"
                    value={nuevoServicio.tipoServicio}
                    onChange={(e) =>
                      setNuevoServicio({ ...nuevoServicio, tipoServicio: e.target.value })
                    }
                  >
                    <option value="Mantenimiento Preventivo">Mantenimiento Preventivo</option>
                    <option value="Instalación de Cámara IA">Instalación de Cámara IA</option>
                    <option value="Configuración Control Acceso">Configuración Control Acceso</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="srvFecha">Fecha Programada</label>
                  <input
                    id="srvFecha"
                    type="date"
                    value={nuevoServicio.fechaProgramada}
                    onChange={(e) =>
                      setNuevoServicio({ ...nuevoServicio, fechaProgramada: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="srvTecnico">Técnico Asignado</label>
                <select
                  id="srvTecnico"
                  value={nuevoServicio.tecnico}
                  onChange={(e) =>
                    setNuevoServicio({ ...nuevoServicio, tecnico: e.target.value })
                  }
                >
                  <option value="Luis Paredes (Biometría y Redes)">
                    Luis Paredes (Biometría y Redes)
                  </option>
                  <option value="Carla Mendoza (Visión Artificial)">
                    Carla Mendoza (Visión Artificial)
                  </option>
                  <option value="Diego Rojas (Domótica y Hubs)">
                    Diego Rojas (Domótica y Hubs)
                  </option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                Programar Servicio Técnico
              </button>
            </form>

            <div style={{ marginTop: '24px', display: 'grid', gap: '12px' }}>
              {servicios.map((srv) => (
                <div key={srv.id} className="stat-item">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '8px',
                      marginBottom: '4px',
                    }}
                  >
                    <strong>
                      {srv.id} • {srv.cliente}
                    </strong>
                    <span className="tag-safe" style={{ marginLeft: 0 }}>
                      {srv.estado}
                    </span>
                  </div>
                  <small>
                    {srv.tipoServicio} — {srv.tecnico} ({srv.fechaProgramada})
                  </small>
                  <div style={{ marginTop: '8px' }}>
                    <select
                      aria-label={`Estado de ${srv.id}`}
                      value={srv.estado}
                      onChange={(e) => cambiarEstadoServicio(srv.id, e.target.value)}
                    >
                      <option value="Pendiente">Pendiente</option>
                      <option value="En proceso">En proceso</option>
                      <option value="Completado">Completado</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="quote-form-box">
            <h3>Bandeja de Incidencias (Mesa de Ayuda)</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>
              Estados disponibles: Pendiente, En revisión y Resuelto.
            </p>

            <form onSubmit={handleAgregarIncidencia}>
              <div className="form-group">
                <label htmlFor="incCliente">Cliente que Reporta</label>
                <input
                  id="incCliente"
                  type="text"
                  placeholder="Ej. Edificio Las Gardenias"
                  value={nuevaIncidencia.cliente}
                  onChange={(e) =>
                    setNuevaIncidencia({ ...nuevaIncidencia, cliente: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="incPrioridad">Prioridad</label>
                  <select
                    id="incPrioridad"
                    value={nuevaIncidencia.prioridad}
                    onChange={(e) =>
                      setNuevaIncidencia({ ...nuevaIncidencia, prioridad: e.target.value })
                    }
                  >
                    <option value="Baja">Baja</option>
                    <option value="Media">Media</option>
                    <option value="Alta">Alta</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="incResponsable">Responsable</label>
                  <select
                    id="incResponsable"
                    value={nuevaIncidencia.responsable}
                    onChange={(e) =>
                      setNuevaIncidencia({ ...nuevaIncidencia, responsable: e.target.value })
                    }
                  >
                    <option value="Luis Paredes">Luis Paredes</option>
                    <option value="Carla Mendoza">Carla Mendoza</option>
                    <option value="Diego Rojas">Diego Rojas</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="incDesc">Descripción de la Incidencia o Consulta</label>
                <textarea
                  id="incDesc"
                  rows="2"
                  placeholder="Describe la falla o consulta reportada..."
                  value={nuevaIncidencia.descripcion}
                  onChange={(e) =>
                    setNuevaIncidencia({ ...nuevaIncidencia, descripcion: e.target.value })
                  }
                  required
                />
              </div>

              <button type="submit" className="btn btn-secondary btn-full">
                Registrar Incidencia
              </button>
            </form>

            <div className="form-group" style={{ marginTop: '20px', marginBottom: '12px' }}>
              <label htmlFor="filtroIncCliente">Filtrar Historial por Cliente o Responsable</label>
              <input
                id="filtroIncCliente"
                type="text"
                placeholder="Ej. Los Álamos o Luis Paredes..."
                value={filtroClienteInc}
                onChange={(e) => setFiltroClienteInc(e.target.value)}
              />
            </div>

            <div style={{ display: 'grid', gap: '12px' }}>
              {incidenciasFiltradas.map((inc) => (
                <div key={inc.id} className="stat-item">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '8px',
                      marginBottom: '4px',
                    }}
                  >
                    <strong>
                      {inc.id} • {inc.cliente}
                    </strong>
                    <span className="badge" style={{ marginBottom: 0 }}>
                      Prioridad: {inc.prioridad}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.88rem', marginBottom: '6px' }}>{inc.descripcion}</p>
                  <small>
                    Responsable: {inc.responsable} • Fecha: {inc.fechaRegistro} • Estado:{' '}
                    <strong>{inc.estado}</strong>
                  </small>
                  <div style={{ marginTop: '8px' }}>
                    <select
                      aria-label={`Estado de ${inc.id}`}
                      value={inc.estado}
                      onChange={(e) => cambiarEstadoIncidencia(inc.id, e.target.value)}
                    >
                      <option value="Pendiente">Pendiente</option>
                      <option value="En revisión">En revisión</option>
                      <option value="Resuelto">Resuelto</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SoporteTecnico;