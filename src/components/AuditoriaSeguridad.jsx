function AuditoriaSeguridad({ logs, onRegistrarLog }) {
  const handleExportarBackup = () => {
    const payload = {
      sistema: 'Kustodia IA – Módulo Cliente',
      normativa: 'Ley N.° 29733 (Protección de Datos Personales - Perú)',
      exportadoEn: new Date().toISOString(),
      totalLogs: logs.length,
      logs,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement('a');
    enlace.href = url;
    enlace.download = `backup-kustodia-ia-${new Date().toISOString().slice(0, 10)}.json`;
    enlace.click();
    URL.revokeObjectURL(url);

    onRegistrarLog?.(
      'Seguridad - Exportar Backup',
      `Exportó respaldo JSON con ${logs.length} registros de auditoría`
    );
  };

  return (
    <section id="auditoria" className="pillars">
      <div className="container">
        <div className="section-header">
          <span className="badge">Módulo 4 • Seguridad, Auditoría y Continuidad</span>
          <h2>Logs de Operaciones y Respaldo (Backup)</h2>
          <p>
            Trazabilidad cronológica de acciones y exportación de copias de seguridad bajo
            lineamientos de privacidad (Ley N.° 29733).
          </p>
          <div style={{ marginTop: '14px' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleExportarBackup}
            >
              Exportar Backup JSON
            </button>
          </div>
        </div>

        <div className="quote-grid">
          <div className="quote-form-box">
            <h3>Historial Cronológico de Logs ({logs.length})</h3>
            <div style={{ display: 'grid', gap: '10px', marginTop: '14px' }}>
              {logs.map((log) => (
                <div key={log.id} className="stat-item">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '8px',
                      marginBottom: '4px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <strong>{log.accion}</strong>
                    <small>{log.fechaHora}</small>
                  </div>
                  <p style={{ fontSize: '0.88rem', marginBottom: '4px' }}>{log.detalle}</p>
                  <small style={{ color: 'var(--accent)' }}>Usuario: {log.usuario}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="faq-box">
            <h3>Controles de Seguridad y Privacidad</h3>
            <div className="faq-item">
              <strong>Cifrado y Respaldo</strong>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>
                Exportación periódica de respaldos estructurados en JSON con registro de fecha y
                hora para continuidad operativa.
              </p>
            </div>
            <div className="faq-item">
              <strong>Ley N.° 29733 (Datos Personales)</strong>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>
                Tratamiento de datos de contacto y cuentas con finalidad declarada, control de
                accesos y atención de derechos ARCO.
              </p>
            </div>
            <div className="faq-item" style={{ borderBottom: 'none' }}>
              <strong>Trazabilidad Operativa</strong>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>
                Cada cambio en catálogo, soporte técnico, clientes o cotizaciones queda registrado
                en la bitácora de sesión.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AuditoriaSeguridad;