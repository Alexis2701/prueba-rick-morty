// Importamos nuestro nuevo componente interactivo
import ListaPersonajes from "./ListaPersonajes";

export default async function Inicio() {
  
  // El Servidor hace el trabajo pesado: Descarga los datos
  const respuesta = await fetch('https://rickandmortyapi.com/api/character');
  const datos = await respuesta.json();
  const personajes = datos.results;

  return (
    <main className="p-8 bg-gray-900 min-h-screen text-white">
      <h1 className="text-4xl font-bold text-center text-green-400 mb-8">
        Rick and Morty API
      </h1>
      
      {/* Le pasamos los datos descargados al componente interactivo */}
      <ListaPersonajes personajesOriginales={personajes} />
      
    </main>
  );
}