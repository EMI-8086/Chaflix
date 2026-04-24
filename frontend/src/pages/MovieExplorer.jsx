import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Search, Loader2 } from 'lucide-react';

export default function ExploradorPeliculas() {
  const [peliculas, setPeliculas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');

  const obtenerImagen = (peli) => {
    const ruta = peli.poster_url || peli.poster_path || peli.image || peli.poster || peli.url;
    if (!ruta) return 'https://placehold.co/500x750/1a1a1a/ffffff?text=Sin+Imagen';
    if (ruta.startsWith('http')) return ruta;
    return `https://image.tmdb.org/t/p/w500${ruta}`;
  };

  const consultarBaseDeDatos = async () => {
    setCargando(true);
    const { data, error } = await supabase.from('movies').select('*');
    if (!error && data) {
      const filtradas = data.filter(p => 
        p.title?.toLowerCase().includes(busqueda.toLowerCase())
      );
      setPeliculas(filtradas);
    }
    setCargando(false);
  };

  useEffect(() => { 
    consultarBaseDeDatos(); 
  }, [busqueda]);

  const verDetalles = (p) => {
    alert(`🎬 TÍTULO: ${p.title}\n\n📅 AÑO: ${p.release_year || 'No disponible'}\n\n📝 SINOPSIS: ${p.overview || 'No hay descripción disponible para esta película.'}`);
  };

  return (
    <div style={{backgroundColor: '#141414', minHeight: '100vh', color: 'white', padding: '0', margin: '0', fontFamily: 'Arial, sans-serif'}}>
      
      {/* Barra de Navegación */}
      <nav style={{padding: '20px 4%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'black', position: 'sticky', top: 0, zIndex: 10}}>
        <h1 style={{color: '#E50914', fontSize: '35px', fontWeight: 'bold', margin: 0, letterSpacing: '-1px'}}>CHAFLIX</h1>
        <div style={{display: 'flex', alignItems: 'center', backgroundColor: '#333', padding: '5px 15px', borderRadius: '4px'}}>
           <Search size={18} color="#888" style={{marginRight: '10px'}} />
           <input 
            placeholder="Buscar películas..." 
            onChange={(e) => setBusqueda(e.target.value)}
            style={{padding: '8px', border: 'none', backgroundColor: 'transparent', color: 'white', width: '250px', outline: 'none'}}
          />
        </div>
      </nav>

      {/* Contenido Principal */}
      <main style={{padding: '40px 4%'}}>
        <h2 style={{marginBottom: '20px', fontSize: '24px'}}>Mi Lista de Favoritos</h2>
        
        {cargando ? (
          <div style={{textAlign: 'center', marginTop: '100px'}}>
            <Loader2 className="animate-spin" size={40} color="#E50914" style={{margin: '0 auto'}} />
            <p style={{marginTop: '10px'}}>Cargando catálogo...</p>
          </div>
        ) : (
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '25px'}}>
            {peliculas.map((p, indice) => (
              <div 
                key={p.id || `peli-${indice}`} 
                onClick={() => verDetalles(p)}
                style={{cursor: 'pointer', transition: 'transform 0.3s'}}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <img 
                  src={obtenerImagen(p)} 
                  style={{width: '100%', borderRadius: '4px', aspectRatio: '2/3', objectFit: 'cover', boxShadow: '0 4px 10px rgba(0,0,0,0.5)'}} 
                  alt={p.title}
                  onError={(e) => { e.target.src = 'https://placehold.co/500x750/222/ffffff?text=Error+de+Imagen'; }}
                />
                <h3 style={{fontSize: '14px', marginTop: '10px', fontWeight: 'bold', textAlign: 'center'}}>{p.title}</h3>
                <p style={{fontSize: '12px', color: '#888', textAlign: 'center'}}>{p.release_year}</p>
              </div>
            ))}
          </div>
        )}
        
        {!cargando && peliculas.length === 0 && (
          <div style={{textAlign: 'center', marginTop: '50px', color: '#888'}}>
            No encontramos ninguna película con ese nombre.
          </div>
        )}
      </main>
    </div>
  );
}