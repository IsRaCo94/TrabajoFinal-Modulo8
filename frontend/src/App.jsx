import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [cvData, setCvData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCvData = async () => {
    setLoading(true);
    setError(null);
    try {

      const hostname = window.location.hostname || 'localhost';
      const response = await fetch(`http://${hostname}:4000/cv`);
      if (!response.ok) {
        throw new Error('No se pudo obtener la respuesta del servidor API');
      }
      const data = await response.json();
      setCvData(data);
    } catch (err) {
      console.error('Error fetching CV:', err);
      setError('No se pudo establecer conexión con el backend. Por favor, asegúrate de que el backend y la base de datos están iniciados.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCvData();
  }, []);

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner"></div>
        <p className="loading-text">Cargando currículum de Israel Bilbao...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-state">
        <svg className="error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <h3 className="error-title">Error de Conexión</h3>
        <p className="error-desc">{error}</p>
        <button className="retry-button" onClick={fetchCvData}>Reintentar Conexión</button>
      </div>
    );
  }

  const { persona, formacion } = cvData;

  return (
    <main className="cv-container">

      <header className="cv-header">
        <div className="foto-container">
          <img 
            className="foto-perfil" 
            src={persona.foto} 
            alt={`Fotografía de ${persona.nombre} ${persona.apellido}`} 
          />
        </div>
        <div className="personal-info">
          <span className="badge-desarrollador">Desarrollador Full Stack</span>
          <h1 className="nombre-completo">{persona.nombre} {persona.apellido}</h1>
          <div className="ciudad-tag">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span>{persona.ciudad}</span>
          </div>
        </div>
      </header>


      <section className="cv-section">
        <h2 className="section-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
            <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path>
          </svg>
          Formación Académica
        </h2>
        
        <div className="formacion-grid">
          {formacion && formacion.length > 0 ? (
            formacion.map((item) => (
              <article className="formacion-card" key={item.id}>
                <div className="card-main-info">
                  <h3 className="formacion-titulo">{item.titulo}</h3>
                  <p className="formacion-institucion">{item.institucion}</p>
                </div>
                <span className="formacion-anio">{item.anio}</span>
              </article>
            ))
          ) : (
            <p className="loading-text">No hay registros de formación académica registrados.</p>
          )}
        </div>
      </section>


      <footer className="cv-footer">
        <p className="footer-text">Orquestado exitosamente con Docker Compose, React, Node.js y MySQL</p>
        <div className="tech-stack-badges">
          <span className="tech-badge">Docker</span>
          <span className="tech-badge">Nginx</span>
          <span className="tech-badge">React 18</span>
          <span className="tech-badge">Vite</span>
          <span className="tech-badge">Node.js</span>
          <span className="tech-badge">Express</span>
          <span className="tech-badge">MySQL 8.0</span>
        </div>
      </footer>
    </main>
  );
}

export default App;
