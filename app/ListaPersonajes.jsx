// 1. ESTO ES VITAL: Le dice a Next.js que este código corre en el navegador
"use client"; 

import { useState } from "react";

// Este componente recibe la lista de "personajes" que descargamos en page.js
export default function ListaPersonajes({ personajesOriginales }) {
  
  // 2. EL ESTADO: Aquí guardamos lo que el usuario escribe en el buscador
  const [busqueda, setBusqueda] = useState("");

  // 3. EL FILTRO: Creamos una nueva lista solo con los personajes que coincidan
  const personajesFiltrados = personajesOriginales.filter((personaje) =>
    personaje.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div>
      {/* 4. EL BUSCADOR: Un campo de texto normal de HTML */}
      <div className="mb-8 flex justify-center">
        <input
          type="text"
          placeholder="Buscar personaje..."
          className="p-3 w-full max-w-md rounded-lg bg-gray-800 text-white border border-gray-600 placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-colors"
          value={busqueda}
          // Cada vez que el usuario teclea, actualizamos el estado
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {/* 5. LA CUADRÍCULA: Usamos la lista filtrada, no la original */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {personajesFiltrados.map((personaje) => (
          <div key={personaje.id} className="bg-gray-800 p-4 rounded-lg text-center shadow-lg border border-gray-700">
            <img 
              src={personaje.image} 
              alt={personaje.name} 
              className="w-full rounded-md mb-4"
            />
            <h2 className="text-xl font-semibold text-white">{personaje.name}</h2>
            <p className={`text-sm font-bold mt-2 ${personaje.status === 'Alive' ? 'text-green-400' : 'text-red-400'}`}>
              Estado: {personaje.status}
            </p>
          </div>
        ))}
        
        {/* Un pequeño detalle UX: Si no hay resultados */}
        {personajesFiltrados.length === 0 && (
          <p className="col-span-full text-center text-gray-400">
            No se encontraron personajes con "{busqueda}"
          </p>
        )}
      </div>
    </div>
  );
}