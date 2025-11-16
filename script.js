function mostrarPantalla(id) {
  document.querySelectorAll(".pantalla").forEach(p => p.classList.remove("activa"));
  document.getElementById(id).classList.add("activa");
}

// Simulación de usuarios
let usuarios = [];

function registrarse() {
  const nombre = document.getElementById("nombreRegistro").value;
  const correo = document.getElementById("correoRegistro").value;
  const usuario = document.getElementById("usuarioRegistro").value;
  const password = document.getElementById("passwordRegistro").value;

  if (!nombre || !correo || !usuario || !password) {
    alert("Por favor, completa todos los campos.");
    return;
  }

  usuarios.push({ nombre, correo, usuario, password });
  alert("Registro exitoso. Ahora puedes iniciar sesión.");
  mostrarPantalla("login");
}

function iniciarSesion() {
  const usuario = document.getElementById("usuarioLogin").value;
  const password = document.getElementById("passwordLogin").value;

  const encontrado = usuarios.find(u => (u.usuario === usuario || u.correo === usuario) && u.password === password);

  if (encontrado) {
    mostrarPantalla("principal");
    cargarPlantas();
  } else {
    alert("Usuario o contraseña incorrectos.");
  }
}

// --- CATÁLOGO DE PLANTAS ---
const plantas = [
  {
    id: 1,
    nombre: "Cenizo",
    nombreCientifico: "Leucophyllum frutescens",
    imagen: "imagenes/cenizo.jpg",
    descripcion: "Arbusto nativo resistente a la sequía, muy común en el norte de México.",
    cuidados: {
      riego: "Bajo - Solo en época de sequía extrema",
      sol: "Pleno sol",
      suelo: "Bien drenado, tolera suelos pobres",
      temperatura: "Resistente a altas temperaturas"
    },
    beneficios: "Atrae mariposas y abejas. Excelente para xeropaisajismo. Ayuda a prevenir la erosión del suelo.",
    ubicacion: "Se encuentra en toda la región norte de Tamaulipas, especialmente en zonas áridas."
  },
  {
    id: 2,
    nombre: "Mezquite",
    nombreCientifico: "Prosopis glandulosa",
    imagen: "imagenes/mezquite.jpg",
    descripcion: "Árbol leguminoso nativo, muy resistente y de gran valor ecológico.",
    cuidados: {
      riego: "Muy bajo - Extremadamente resistente a la sequía",
      sol: "Pleno sol",
      suelo: "Se adapta a cualquier tipo de suelo",
      temperatura: "Tolera temperaturas extremas"
    },
    beneficios: "Fija nitrógeno en el suelo. Proporciona sombra. Sus vainas sirven de alimento para fauna. Madera valiosa.",
    ubicacion: "Abundante en todo Tamaulipas, desde zonas urbanas hasta rurales."
  },
  {
    id: 3,
    nombre: "Huizache",
    nombreCientifico: "Vachellia farnesiana",
    imagen: "imagenes/huizache.jpg",
    descripcion: "Árbol pequeño con flores amarillas aromáticas, muy adaptable.",
    cuidados: {
      riego: "Bajo - Resistente a sequía una vez establecido",
      sol: "Pleno sol a sombra parcial",
      suelo: "Prefiere suelos bien drenados",
      temperatura: "Tolera heladas ligeras"
    },
    beneficios: "Flores melíferas excelentes. Fija nitrógeno. Proporciona refugio para aves. Uso medicinal tradicional.",
    ubicacion: "Común en Reynosa, Matamoros y zonas rurales del norte de Tamaulipas."
  },
  {
    id: 4,
    nombre: "Nopal",
    nombreCientifico: "Opuntia spp.",
    imagen: "imagenes/nopal.jpg",
    descripcion: "Cactácea emblemática de México, comestible y ornamental.",
    cuidados: {
      riego: "Muy bajo - Solo ocasionalmente",
      sol: "Pleno sol",
      suelo: "Muy bien drenado, arenoso o rocoso",
      temperatura: "Extremadamente resistente al calor"
    },
    beneficios: "Alimento para humanos y fauna. Previene erosión. Retiene agua. Bajo mantenimiento.",
    ubicacion: "Se encuentra en todo Tamaulipas, especialmente en zonas áridas y semiáridas."
  },
  {
    id: 5,
    nombre: "Ébano",
    nombreCientifico: "Ebenopsis ebano",
    imagen: "imagenes/ebano.jpg",
    descripcion: "Árbol nativo de gran tamaño, madera preciosa y muy resistente.",
    cuidados: {
      riego: "Bajo a moderado",
      sol: "Pleno sol",
      suelo: "Bien drenado, tolera diferentes tipos",
      temperatura: "Resistente a sequía y calor"
    },
    beneficios: "Madera muy valiosa. Proporciona sombra densa. Hábitat para fauna. Fija nitrógeno.",
    ubicacion: "Común en Nuevo Laredo y zonas boscosas del norte de Tamaulipas."
  },
  {
    id: 6,
    nombre: "Anacua",
    nombreCientifico: "Ehretia anacua",
    imagen: "imagenes/anacua.jpg",
    descripcion: "Árbol nativo con frutos comestibles, muy apreciado por las aves.",
    cuidados: {
      riego: "Moderado",
      sol: "Pleno sol a sombra parcial",
      suelo: "Bien drenado, fértil",
      temperatura: "Tolera heladas ligeras"
    },
    beneficios: "Frutos para fauna silvestre. Sombra abundante. Flores melíferas. Madera resistente.",
    ubicacion: "Presente en toda la región, especialmente cerca de cuerpos de agua."
  },
  {
    id: 7,
    nombre: "Palo Verde",
    nombreCientifico: "Parkinsonia aculeata",
    imagen: "imagenes/palo verde.jpg",
    descripcion: "Árbol con corteza verde que realiza fotosíntesis, muy ornamental.",
    cuidados: {
      riego: "Bajo - Resistente a sequía",
      sol: "Pleno sol",
      suelo: "Bien drenado, tolera suelos pobres",
      temperatura: "Muy resistente al calor"
    },
    beneficios: "Flores amarillas vistosas. Sombra ligera. Fija nitrógeno. Atrae polinizadores.",
    ubicacion: "Común en zonas urbanas y rurales de Reynosa y Matamoros."
  },
  {
    id: 8,
    nombre: "Anacahuita",
    nombreCientifico: "Cordia boissieri",
    imagen: "imagenes/anacahuita.jpg",
    descripcion: "Arbusto o árbol pequeño con flores blancas fragantes.",
    cuidados: {
      riego: "Bajo a moderado",
      sol: "Pleno sol a sombra parcial",
      suelo: "Bien drenado",
      temperatura: "Tolera heladas ligeras y calor extremo"
    },
    beneficios: "Flores hermosas y aromáticas. Frutos comestibles. Uso medicinal tradicional. Atrae mariposas.",
    ubicacion: "Se encuentra en todo el norte de Tamaulipas, especialmente en matorrales."
  },
  {
    id: 9,
    nombre: "Duraznillo",
    nombreCientifico: "Solanum rostratum",
    imagen: "imagenes/duraznillo.jpg",
    descripcion: "Hierba anual, espinosa, con hojas lobuladas y fores grandes de color amarillo brillante.",
    cuidados: {
      riego: "Bajo - Resistente a sequía",
      sol: "Pleno sol",
      suelo: "Poco exigente, tolera diferentes tipos",
      temperatura: "Cálida o templada"
    },
    beneficios: "Uso medicinal tradicional. Atrae abejas. Controla plagas.",
    ubicacion: "Se encuentra en todo el norte de Tamaulipas, especialmente en terrenos baldíos y matorrales xerófilos."
  },
  {
    id: 10,
    nombre: "Salvia Azul",
    nombreCientifico: "Salvia farinacea",
    imagen: "imagenes/salvia azul.jpg",
    descripcion: "Planta herbácea con espigas florales de color azul o púrpura intenso y hojas verdes.",
    cuidados: {
      riego: "Moderado",
      sol: "Pleno sol",
      suelo: "Bien drenado",
      temperatura: "Cálida"
    },
    beneficios: "Ornamental. Planta malífera.",
    ubicacion: "Se encuentra en todo el norte de Tamaulipas, principalmente en jardines y parques de ciudades como Reynosa y Matamoros"
  },
  {
    id: 11,
    nombre: "Brasil",
    nombreCientifico: "Condalia hookeri",
    imagen: "imagenes/brasil.jpg",
    descripcion: "Árbol espinoso, hojas pequeñas, ovales y de color verde brillante con pequeñas bayas negras comestibles.",
    cuidados: {
      riego: "Muy bajo",
      sol: "Pleno sol",
      suelo: "Poco exigente, tolera diferentes tipos",
      temperatura: "Muy resistente, soporta todo tipo de temperaturas"
    },
    beneficios: "Genera frutos comestibles. Madera resistente.",
    ubicacion: "Se encuentra en todo el norte de Tamaulipas, especialmente en planicies y pastizales."
  },
  {
    id: 12,
    nombre: "Palo Blanco",
    nombreCientifico: "Celtis laevigata",
    imagen: "imagenes/palo blanco.jpg",
    descripcion: "Árbol mediano o grande con copa densa, hojas lisas y de forma lanceolada.",
    cuidados: {
      riego: "Moderado",
      sol: "Pleno sol",
      suelo: "Adaptable, tolera diferentes tipos",
      temperatura: "Muy resistente, soporta todo tipo de temperaturas"
    },
    beneficios: "Prové sombra. Genera frutos. Visualmente atractivo.",
    ubicacion: "Se encuentra en todo el norte de Tamaulipas, especialmente en orillas de ríos, llanuras inundables y zonas urbanas."
  }
];

// Cargar plantas en el catálogo
function cargarPlantas() {
  const catalogo = document.getElementById("catalogoPlantas");
  catalogo.innerHTML = "";

  plantas.forEach(planta => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta-planta";
    tarjeta.onclick = () => mostrarDetallesPlanta(planta.id);
    
    tarjeta.innerHTML = `
      <img src="${planta.imagen}" alt="${planta.nombre}">
      <div class="tarjeta-planta-info">
        <h4>${planta.nombre}</h4>
        <p>${planta.nombreCientifico}</p>
      </div>
    `;
    
    catalogo.appendChild(tarjeta);
  });
}

// Filtrar plantas por búsqueda
function filtrarPlantas() {
  const busqueda = document.getElementById("buscarPlanta").value.toLowerCase();
  const catalogo = document.getElementById("catalogoPlantas");
  catalogo.innerHTML = "";

  const plantasFiltradas = plantas.filter(planta => 
    planta.nombre.toLowerCase().includes(busqueda) || 
    planta.nombreCientifico.toLowerCase().includes(busqueda)
  );

  plantasFiltradas.forEach(planta => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta-planta";
    tarjeta.onclick = () => mostrarDetallesPlanta(planta.id);
    
    tarjeta.innerHTML = `
      <img src="${planta.imagen}" alt="${planta.nombre}">
      <div class="tarjeta-planta-info">
        <h4>${planta.nombre}</h4>
        <p>${planta.nombreCientifico}</p>
      </div>
    `;
    
    catalogo.appendChild(tarjeta);
  });
}

// Mostrar detalles de planta en modal
function mostrarDetallesPlanta(id) {
  const planta = plantas.find(p => p.id === id);
  const modal = document.getElementById("modalPlanta");
  const detalles = document.getElementById("detallesPlanta");

  detalles.innerHTML = `
    <div class="detalle-planta">
      <img src="${planta.imagen}" alt="${planta.nombre}" class="detalle-planta-img">
      <h2>${planta.nombre}</h2>
      <h4>${planta.nombreCientifico}</h4>
      
      <div class="seccion-info">
        <h3>📖 Descripción</h3>
        <p>${planta.descripcion}</p>
        
        <h3>💧 Cuidados</h3>
        <ul>
          <li><strong>Riego:</strong> ${planta.cuidados.riego}</li>
          <li><strong>Sol:</strong> ${planta.cuidados.sol}</li>
          <li><strong>Suelo:</strong> ${planta.cuidados.suelo}</li>
          <li><strong>Temperatura:</strong> ${planta.cuidados.temperatura}</li>
        </ul>
        
        <h3>🌟 Beneficios</h3>
        <p>${planta.beneficios}</p>
        
        <h3>📍 Ubicación en Tamaulipas</h3>
        <p>${planta.ubicacion}</p>
      </div>
    </div>
  `;

  modal.style.display = "block";
}

// Cerrar modal
function cerrarModal() {
  document.getElementById("modalPlanta").style.display = "none";
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
  const modal = document.getElementById("modalPlanta");
  if (event.target === modal) {
    modal.style.display = "none";
  }
}

// --- MAPA Y REGIONES ---
let mapa;

function buscarRegion() {
  const region = document.getElementById("regionInput").value.toLowerCase();
  const resultado = document.getElementById("resultadoRegion");
  if (!region) return;

  if (mapa) {
    mapa.remove();
  }

  // Inicializa el mapa centrado en Tamaulipas
  mapa = L.map('mapa').setView([25.5, -98.3], 8);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
  }).addTo(mapa);

  // Datos simulados de regiones y viveros
  const regiones = {
    reynosa: {
      coords: [26.05, -98.3],
      texto: `
        <h3>🌿 Región: Reynosa</h3>
        <p>Plantas nativas: Cenizo, Mezquite, Huizache, Nopal.</p>
        <p>Zonas con necesidad de reforestación: ITACE Reynosa, zona sur del río Bravo.</p>
        <p>Viveros cercanos: Vivero Municipal Reynosa, EcoVerde Plantas.</p>
      `,
      reforestacion: [[26.07, -98.32], [26.04, -98.28]],
      viveros: [[26.08, -98.30], [26.02, -98.35]]
    },
    matamoros: {
      coords: [25.87, -97.51],
      texto: `
        <h3>🌿 Región: Matamoros</h3>
        <p>Plantas nativas: Cenizo, Mezquite, Palma del desierto.</p>
        <p>Zonas de reforestación: Área del Canal de las Vacas.</p>
        <p>Viveros cercanos: Vivero Matamoros Verde.</p>
      `,
      reforestacion: [[25.88, -97.52]],
      viveros: [[25.86, -97.50]]
    },
    "nuevo laredo": {
      coords: [27.48, -99.51],
      texto: `
        <h3>🌿 Región: Nuevo Laredo</h3>
        <p>Plantas nativas: Mezquite, Ébano, Huizache.</p>
        <p>Zonas de reforestación: Orillas del Río Bravo.</p>
        <p>Viveros cercanos: Vivero Río Verde.</p>
      `,
      reforestacion: [[27.49, -99.50]],
      viveros: [[27.47, -99.52]]
    }
  };

  const datos = regiones[region];
  if (datos) {
    resultado.innerHTML = datos.texto;

    mapa.setView(datos.coords, 12);

    datos.reforestacion.forEach(coord => {
      L.marker(coord, { title: "Zona a reforestar" })
        .addTo(mapa)
        .bindPopup("Área con necesidad de reforestación");
    });

    datos.viveros.forEach(coord => {
      L.marker(coord, { title: "Vivero cercano" })
        .addTo(mapa)
        .bindPopup("Vivero disponible");
    });
  } else {
    resultado.innerHTML = "<p>No se encontró información para esa región.</p>";
  }
}