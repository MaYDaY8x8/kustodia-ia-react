import { useState } from 'react';

const CLIENTES_INICIALES = [
  {
    id: 'CLI-01',
    nombre: 'Condominio Los Álamos',
    tipo: 'Condominio / Edificio',
    distrito: 'Miraflores',
    correo: 'administracion@losalamos.pe',
    telefono: '987654321',
    usuarioPortal: 'losalamos_admin',
    estadoAcceso: 'Activo',
  },
  {
    id: 'CLI-02',
    nombre: 'Carlos Mendoza',
    tipo: 'Casa Residencial',
    distrito: 'San Borja',
    correo: 'cmendoza@gmail.com',
    telefono: '912345678',
    usuarioPortal: 'cmendoza_home',
    estadoAcceso: 'Activo',
  },
];

const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const REGEX_TELEFONO = /^9\d{8}$/;
const REGEX_NOMBRE = /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s.&-]{3,60}$/;

function ComunidadUsuarios({ onRegistrarLog }) {
  const [clientes, setClientes] = useState(CLIENTES_INICIALES);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('todos');
  const [errorForm, setErrorForm] = useState('');

  const [formCliente, setFormCliente] = useState({
    nombre: '',
    tipo: 'Departamento',
    distrito: 'Miraflores',
    correo: '',
    telefono: '',
    usuarioPortal: '',
  });

  const handleRegistrarCliente = (e) => {
    e.preventDefault();
    setErrorForm('');

    const nombreLimpio = formCliente.nombre.trim();
    const correoLimpio = formCliente.correo.trim();
    const telefonoLimpio = formCliente.telefono.trim();
    const usuarioBase =
      formCliente.usuarioPortal.trim() ||
      nombreLimpio
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_|_$/g, '');

    if (!REGEX_NOMBRE.test(nombreLimpio)) {
      setErrorForm('Ingresa un nombre o razón social válido (mínimo 3 caracteres).');
      return;
    }
    if (!REGEX_CORREO.test(correoLimpio)) {
      setErrorForm('Ingresa un correo electrónico válido (ej. cliente@correo.com).');
      return;
    }
    if (!REGEX_TELEFONO.test(telefonoLimpio)) {
      setErrorForm('Ingresa un número celular válido en Perú (9 dígitos, empezando con 9).');
      return;
    }

    const nuevoCliente = {
      id: `CLI-${String(clientes.length + 1).padStart(2, '0')}`,
      nombre: nombreLimpio,
      tipo: formCliente.tipo,
      distrito: formCliente.distrito,
      correo: correoLimpio,
      telefono: telefonoLimpio,
      usuarioPortal: usuarioBase,
      estadoAcceso: 'Activo',
    };

    setClientes((prev) => [nuevoCliente, ...prev]);
    onRegistrarLog?.(
      'Comunidad - Registro Cliente',
      `Registró a "${nuevoCliente.nombre}" (${nuevoCliente.distrito}) con acceso "${nuevoCliente.estadoAcceso}"`
    );

    setFormCliente({
      nombre: '',
      tipo: 'Departamento',
      distrito: 'Miraflores',
      correo: '',
      telefono: '',
      usuarioPortal: '',
    });
  };

  const cambiarEstadoAcceso = (id, nuevoEstado) => {
    setClientes((prev) =>
      prev.map((cli) => (cli.id === id ? { ...cli, estadoAcceso: nuevoEstado } : cli))
    );
    onRegistrarLog?.(
      'Comunidad - Control de Credenciales',
      `Cliente ${id} cambió su acceso a "${nuevoEstado}"`
    );
  };

  const restablecerCredencial = (cliente) => {
    onRegistrarLog?.(
      'Comunidad - Restablecer Credencial',
      `Se generó restablecimiento de clave para usuario "${cliente.usuarioPortal}"`
    );
    alert(
      `Se generó restablecimiento de clave para el usuario "${cliente.usuarioPortal}" (${cliente.correo}).`
    );
  };

  const clientesFiltrados = clientes.filter((cli) => {
    const coincideEstado =
      filtroEstado === 'todos' || cli.estadoAcceso.toLowerCase() === filtroEstado;
    const texto = busqueda.trim().toLowerCase();
    const coincideTexto =
      !texto ||
      cli.nombre.toLowerCase().includes(texto) ||
      cli.distrito.toLowerCase().includes(texto) ||
      cli.correo.toLowerCase().includes(texto) ||
      cli.usuarioPortal.toLowerCase().includes(texto);
    return coincideEstado && coincideTexto;
  });

  return (
    <section id="comunidad" className="use-cases">
      <div className="container">
        <div className="section-header">
          <span className="badge">Módulo 3 • Comunidad, Cartera y Accesos (Ley N.° 29733)</span>
          <h2>Gestión de Clientes y Credenciales</h2>
          <p>
            Registra clientes con validación por expresiones regulares, filtra la cartera y
            administra el acceso al portal de seguimiento.
          </p>
        </div>

        <div className="quote-grid">
          <div className="quote-form-box">
            <h3>Registro de Cliente y Cuenta</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>
              Validación estricta con RegExp para nombre, correo y celular (9 dígitos).
            </p>

            {errorForm && (
              <div
                style={{
                  backgroundColor: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid #ef4444',
                  color: '#fca5a5',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  marginBottom: '14px',
                  fontSize: '0.88rem',
                }}
              >
                {errorForm}
              </div>
            )}

            <form onSubmit={handleRegistrarCliente} noValidate>
              <div className="form-group">
                <label htmlFor="cliNombre">Nombre Completo o Razón Social</label>
                <input
                  id="cliNombre"
                  type="text"
                  placeholder="Ej. Residencial El Parque"
                  value={formCliente.nombre}
                  onChange={(e) => setFormCliente({ ...formCliente, nombre: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="cliTipo">Segmento</label>
                  <select
                    id="cliTipo"
                    value={formCliente.tipo}
                    onChange={(e) => setFormCliente({ ...formCliente, tipo: e.target.value })}
                  >
                    <option value="Departamento">Departamento</option>
                    <option value="Casa Residencial">Casa Residencial</option>
                    <option value="Oficina / Corporativo">Oficina / Corporativo</option>
                    <option value="Condominio / Edificio">Condominio / Edificio</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="cliDistrito">Distrito (Lima)</label>
                  <input
                    id="cliDistrito"
                    type="text"
                    value={formCliente.distrito}
                    onChange={(e) => setFormCliente({ ...formCliente, distrito: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="cliCorreo">Correo Electrónico</label>
                  <input
                    id="cliCorreo"
                    type="email"
                    placeholder="contacto@cliente.pe"
                    value={formCliente.correo}
                    onChange={(e) => setFormCliente({ ...formCliente, correo: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="cliTelefono">Celular (9 dígitos)</label>
                  <input
                    id="cliTelefono"
                    type="tel"
                    maxLength="9"
                    placeholder="987654321"
                    value={formCliente.telefono}
                    onChange={(e) => setFormCliente({ ...formCliente, telefono: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="cliUsuario">Usuario de Portal (opcional)</label>
                <input
                  id="cliUsuario"
                  type="text"
                  placeholder="Se genera automáticamente si lo dejas vacío"
                  value={formCliente.usuarioPortal}
                  onChange={(e) =>
                    setFormCliente({ ...formCliente, usuarioPortal: e.target.value })
                  }
                />
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                Registrar Cliente y Habilitar Acceso
              </button>
            </form>
          </div>

          <div className="quote-form-box">
            <h3>Cartera de Clientes y Accesos</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>
              Mostrando {clientesFiltrados.length} de {clientes.length} clientes registrados.
            </p>

            <div className="form-row" style={{ marginBottom: '16px' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="buscarCliente">Buscar Cliente</label>
                <input
                  id="buscarCliente"
                  type="text"
                  placeholder="Nombre, distrito, correo o usuario..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="filtroEstadoCliente">Estado de Acceso</label>
                <select
                  id="filtroEstadoCliente"
                  value={filtroEstado}
                  onChange={(e) => setFiltroEstado(e.target.value)}
                >
                  <option value="todos">Todos</option>
                  <option value="activo">Activo</option>
                  <option value="suspendido">Suspendido</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '12px' }}>
              {clientesFiltrados.map((cli) => (
                <div key={cli.id} className="stat-item">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '6px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <strong>
                      {cli.id} • {cli.nombre}
                    </strong>
                    <span className="tag-safe" style={{ marginLeft: 0 }}>
                      {cli.estadoAcceso}
                    </span>
                  </div>
                  <small style={{ display: 'block', marginBottom: '4px' }}>
                    {cli.tipo} • {cli.distrito} | Tel: {cli.telefono} | {cli.correo}
                  </small>
                  <small style={{ display: 'block', color: 'var(--primary)' }}>
                    Usuario portal: @{cli.usuarioPortal}
                  </small>

                  <div
                    style={{
                      display: 'flex',
                      gap: '8px',
                      marginTop: '10px',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                    }}
                  >
                    <select
                      aria-label={`Estado de acceso de ${cli.nombre}`}
                      value={cli.estadoAcceso}
                      onChange={(e) => cambiarEstadoAcceso(cli.id, e.target.value)}
                      style={{ width: 'auto', flex: '1 1 140px' }}
                    >
                      <option value="Activo">Activo</option>
                      <option value="Suspendido">Suspendido</option>
                    </select>

                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ padding: '8px 12px', fontSize: '0.82rem' }}
                      onClick={() => restablecerCredencial(cli)}
                    >
                      Restablecer Clave
                    </button>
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

export default ComunidadUsuarios;