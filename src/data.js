// Editá este archivo para personalizar el portfolio. Los textos entre corchetes son placeholders.
// No agregues niveles, resultados o responsabilidades que no puedas respaldar.
export default {
  profile: {
    name: "Martina Pineda",
    institution: "Universidad Tecnológica Nacional — Villa María",
    educationStart: "2023",
    email: "martii.pineda@gmail.com",
    linkedin: "", // URL completa de tu perfil real.
    github: "", // URL completa de tu perfil real.
    cvUrl: "./assets/cv.pdf", // Reemplazá el PDF de ejemplo por tu CV real.
    cvIsTemplate: true,
  },
  traits: ["Pensamiento analítico", "Resolución de problemas", "Comunicación", "Trabajo en equipo", "Organización", "Adaptabilidad", "Atención al detalle"],
  roles: ["Analista Funcional", "Analista de Sistemas", "QA Tester Manual", "Business Analyst", "Project Assistant"],
  skills: [
    { number: "01", icon: "workflow", title: "Análisis y diseño", description: "Entender qué se necesita y darle estructura.", items: ["Relevamiento de requerimientos", "Historias de usuario", "Casos de uso", "Diagramas UML", "Modelado de procesos", "Documentación funcional"] },
    { number: "02", icon: "layers", title: "Metodologías y gestión", description: "Ordenar el trabajo y avanzar en equipo.", items: ["Scrum", "Metodologías ágiles", "Gestión de tareas", "Trabajo colaborativo", "Planificación de proyectos"] },
    { number: "03", icon: "shield", title: "Calidad de software", description: "Mirar los detalles que hacen la diferencia.", items: ["Testing manual", "Diseño de casos de prueba", "Validación de requerimientos", "Detección y documentación de errores"] },
    { number: "04", icon: "terminal", title: "Tecnologías y herramientas", description: "Herramientas para pasar del análisis a la acción.", items: ["SQL y bases de datos", "MySQL", "Git y GitHub", "Visual Studio Code", "Herramientas de gestión de proyectos"] },
  ],
  // Botones de filtro de proyectos. Cada proyecto debe usar una de estas claves en `category`.
  categories: [
    { id: "prototipos", label: "Prototipos" },
    { id: "facultad", label: "Proyectos facultativos" },
    { id: "analisis", label: "Análisis y diseño" },
  ],
  projects: [
    // Tarjetas con `links`: sin vista previa ni ficha; cada link abre su página en otra pestaña.
    // Con `links: []` la tarjeta muestra «Link pendiente».
    { id: "bleu-bijouterie", number: "01", category: "prototipos", categoryLabel: "Prototipo", featured: false,
      title: "Catálogo de accesorios",
      description: "Tienda online de bijouterie y accesorios con catálogo, carrito y pedido por WhatsApp, más un panel para administrarla.",
      tags: ["E-commerce", "Node.js", "SQLite", "Panel de administración"], links: [] },
    { id: "catalogo-base", number: "02", category: "prototipos", categoryLabel: "Prototipo", featured: false,
      title: "Catálogo de muebles",
      description: "Catálogo con panel de administración, pensado para adaptarlo a distintos rubros: mueblería, inmobiliaria, corralón.",
      tags: ["Catálogo", "Node.js", "Roles"], links: [] },
    { id: "boutique-coquette", number: "03", category: "prototipos", categoryLabel: "Prototipo", featured: false,
      title: "Catálogo de accesorios",
      description: "Prototipo navegable de un catálogo de bijouterie en estilo coquette, con varias propuestas de identidad visual.",
      tags: ["UI", "HTML, CSS y JS"], links: [] },
    { id: "agroview", number: "04", category: "facultad", categoryLabel: "Proyecto facultativo", featured: false,
      title: "AgroView · Gestión de campos agrícolas",
      description: "Plataforma para administrar campos, lotes, proyectos de cultivo y labores, con mapas interactivos, reportes en PDF y gráficos. Proyecto integrador de Seminario Integrador (UTN FRVM), en equipo de cuatro.",
      tags: ["Microservicios", "Angular", "NestJS", "PostgreSQL/PostGIS", "Docker", "Leaflet"],
      links: [{ label: "Ver repositorio", url: "https://github.com/martinapineda/GestionCampo" }] },
    { id: "cw-gym", number: "05", category: "facultad", categoryLabel: "Proyecto facultativo", featured: false,
      title: "CW-GYM · Entrenamiento de gimnasio",
      description: "Sistema donde el profesor arma planes de 28 días y el alumno registra sus entrenamientos; calcula volumen, grupos musculares y récords. Ingeniería y Calidad del Software y Programación Avanzada, grupo de siete.",
      tags: ["DDD", "NestJS", "React", "PostgreSQL", "Scrum"],
      links: [{ label: "Repositorio back", url: "https://github.com/lisandromedinautn/back-CW-GYM" }, { label: "Repositorio front", url: "https://github.com/lisandromedinautn/front-CW-GYM" }] },
    {
      id: "analisis-diseno", number: "06", category: "analisis", categoryLabel: "Análisis y diseño", type: "Espacio para proyecto", visual: "analysis", featured: false,
      title: "De la necesidad al requerimiento",
      description: "Espacio para presentar un trabajo de análisis y diseño de sistemas, su contexto y sus entregables.",
      tags: ["Análisis", "Diseño de sistemas"],
      pending: true,
      problem: "[Describir la necesidad que motivó el trabajo y a quién afecta].",
      context: "[Reemplazar el título de esta ficha por el nombre real. Agregar materia o contexto personal, fecha y alcance].",
      responsibilities: ["[Completar tu participación en el análisis]", "[Detallar los documentos o modelos que elaboraste]"],
      tools: ["[Completar herramientas realmente utilizadas]"],
      features: ["[Describir los requerimientos y funcionalidades analizadas]", "[Agregar los entregables reales: casos de uso, historias, diagramas u otros]"],
      process: "[Explicar cómo se relevó la información, se analizaron necesidades y se validaron los modelos].",
      learnings: "[Describir aprendizajes y resultados reales del trabajo].",
      github: "", documentation: "",
    },
  ],
};
