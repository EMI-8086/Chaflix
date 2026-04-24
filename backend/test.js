require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');


const supabase = createClient(process.env.SPB_URL, process.env.SPB_KEY);

async function probarConexion() {
  // Intentamos simplemente leer la tabla, sin conectarnos a OMDb
  const { data, error } = await supabase.from('movies').select('*').limit(1);

  if (error) {
    console.error("❌ Fallo en la conexión a Supabase:");
    console.error(error);
  } else {
    console.log("✅ ¡Conexión exitosa! Supabase te dio acceso.");
    console.log("Datos obtenidos:", data);
  }
}

probarConexion();