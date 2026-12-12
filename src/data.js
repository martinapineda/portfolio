// Editá este archivo para personalizar el portfolio. Los textos entre corchetes son placeholders.
// No agregues niveles, resultados o responsabilidades que no puedas respaldar.
export default {
  profile: {
    name: "[Tu nombre]",
    institution: "[Nombre de la institución]",
    educationStart: "[Año de inicio]",
    email: "", // Ejemplo de formato: nombre@dominio.com
    linkedin: "", // URL completa de tu perfil real.
    github: "", // URL completa de tu perfil real.
    cvUrl: "./assets/cv.pdf", // Reemplazá el PDF de ejemplo por tu CV real.
    cvIsTemplate: true,
  },
  traits: ["Pensamiento analítico", "Resolución de problemas", "Comunicación", "Trabajo en equipo", "Organización", "Adaptabilidad", "Atención al detalle"],
  roles: ["Analista Funcional", "Analista de Sistemas", "QA Tester Manual", "Business Analyst", "Project Assistant / Project Coordinator"],
  skills: [
    { number: "01", icon: "workflow", title: "Análisis y diseño", description: "Entender qué se necesita y darle estructura.", items: ["Relevamiento de requerimientos", "Historias de usuario", "Casos de uso", "Diagramas UML", "Modelado de procesos", "Documentación funcional"] },
    { number: "02", icon: "layers", title: "Metodologías y gestión", description: "Ordenar el trabajo y avanzar en equipo.", items: ["Scrum", "Metodologías ágiles", "Gestión de tareas", "Trabajo colaborativo", "Planificación de proyectos"] },
    { number: "03", icon: "shield", title: "Calidad de software", description: "Mirar los detalles que hacen la diferencia.", items: ["Testing manual", "Diseño de casos de prueba", "Validación de requerimientos", "Detección y documentación de errores"] },
    { number: "04", icon: "terminal", title: "Tecnologías y herramientas", description: "Herramientas para pasar del análisis a la acción.", items: ["SQL y bases de datos", "MySQL", "Git y GitHub", "Visual Studio Code", "Herramientas de gestión de proyectos"] },
  ],
  // Botones de filtro de proyectos. Cada proyecto debe usar una de estas claves en `category`.
  categories: [
    { id: "gestion", label: "Gestión" },
    { id: "analisis", label: "Análisis y diseño" },
    { id: "procesos", label: "Procesos" },
  ],
  projects: [
    {
      id: "gestion-empresarial", number: "01", category: "gestion", categoryLabel: "Gestión de sistemas", type: "Proyecto universitario", visual: "enterprise", featured: true,
      title: "Sistema de gestión empresarial",
      description: "Productos, clientes, proveedores, stock y movimientos en un mismo sistema.",
      tags: ["Gestión", "Sistemas", "Proyecto académico"],
      pending: true,
      problem: "Centralizar la gestión de productos, clientes, proveedores, stock y movimientos de una empresa.",
      context: "Proyecto universitario. [Completar con materia, contexto, fecha y alcance real del sistema].",
      responsibilities: ["[Completar tu rol en el equipo]", "[Describir los requerimientos, documentación o tareas que realizaste]", "[Detallar cómo colaboraste con el equipo]"],
      tools: ["[Agregar únicamente herramientas y tecnologías utilizadas]"],
      features: ["Gestión de productos", "Gestión de clientes y proveedores", "Gestión de stock y movimientos", "[Confirmar el alcance y agregar funcionalidades reales]"],
      process: "[Describir cómo se organizó el proyecto: relevamiento, análisis, diseño, implementación y validación, según corresponda].",
      learnings: "[Completar con aprendizajes propios y resultados comprobables. No agregar métricas estimadas].",
      github: "", documentation: "",
    },
    {
      id: "analisis-diseno", number: "02", category: "analisis", categoryLabel: "Análisis y diseño", type: "Espacio para proyecto", visual: "analysis", featured: false,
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
    {
      id: "simulacion-procesos", number: "03", category: "procesos", categoryLabel: "Simulación y procesos", type: "Espacio para proyecto", visual: "simulation", featured: false,
      title: "Entender un proceso para mejorarlo",
      description: "Espacio para documentar trabajos de simulación, análisis de procesos y evaluación de escenarios.",
      tags: ["Simulación", "Procesos"],
      pending: true,
      problem: "[Describir el proceso analizado y la pregunta que se buscó responder].",
      context: "[Reemplazar el título por el nombre real del trabajo. Completar materia, fecha, contexto y alcance].",
      responsibilities: ["[Completar tu rol y tareas]", "[Explicar qué parte del modelo o del análisis realizaste]"],
      tools: ["[Agregar las herramientas utilizadas para modelar, simular o analizar]"],
      features: ["[Describir el modelo y sus variables]", "[Completar los escenarios que se evaluaron]"],
      process: "[Explicar los supuestos, la construcción del modelo y el análisis de los escenarios].",
      learnings: "[Incluir conclusiones respaldadas por el trabajo; no inventar mejoras ni porcentajes].",
      github: "", documentation: "",
    },
  ],
};
