import type { Locale } from "@/content/i18n";

// The Work section's copy, en + es: one entry per job, in the owner's own
// words. Two numbers were still open when this was written and the smaller,
// already-published one was used: "2,000+" alerts (the story says the
// same) and a fire-risk map "updated daily" (the story says "Daily").
export type Job = {
  org: string;
  role: string;
  about: string;
  points: string[];
  stack: string[];
};

export const workContent: Record<Locale, { heading: string; stackLabel: string; jobs: Job[] }> = {
  en: {
    heading: "Work",
    stackLabel: "Stack",
    jobs: [
      {
        org: "Fuego.Earth",
        role: "Co-founder, Full-Stack Engineer",
        about: "Wildfire simulation platform that runs FARSITE and Cell2Fire in the browser, with no installation or GIS setup.",
        points: [
          "Built the full stack: a FastAPI backend with a job queue and a React/TypeScript frontend",
          "Integrated 6 public data sources onto a single simulation grid",
          "Shipped with 500+ automated tests, CI/CD and containerized deployment",
        ],
        stack: ["Python", "FastAPI", "React", "TypeScript", "Docker"],
      },
      {
        org: "Pano AI",
        role: "Geospatial Software Engineer",
        about: "AI cameras for wildfire detection.",
        points: [
          "Designed and owned the risk-scoring system used in 150+ customer camera-siting proposals",
          "Moved computation to a containerized GCP pipeline, making it 10x faster",
          "Set up the team's first CI and code review standards",
        ],
        stack: ["Python", "GeoPandas", "GCP", "Docker"],
      },
      {
        org: "GridWare",
        role: "Data Analyst",
        about: "Real-time sensors on electric distribution grids.",
        points: [
          "Worked with a 24/7 operations team to confirm 300+ critical grid events",
          "Investigated 2,000+ real-time alerts, separating faults from sensor noise",
          "Built dashboards that turned high-volume sensor data into clear signals",
        ],
        stack: ["Python", "SQL", "Grafana"],
      },
      {
        org: "HyTiCoS",
        role: "Volunteer Engineer",
        about: "Tiger conservation nonprofit in Telangana, India.",
        points: [
          "Built a free fire-risk map with the reserve team, updated daily",
          "Combined Sentinel-2 imagery and weather data into one index, weighted with AHP",
        ],
        stack: ["Python", "Sentinel-2", "AHP"],
      },
    ],
  },
  es: {
    heading: "Trabajo",
    stackLabel: "Herramientas",
    jobs: [
      {
        org: "Fuego.Earth",
        role: "Cofundador, ingeniero full-stack",
        about: "Plataforma de simulación de incendios que corre FARSITE y Cell2Fire en el navegador, sin instalar nada ni configurar un SIG.",
        points: [
          "Construí todo el stack: un backend en FastAPI con cola de trabajos y un frontend en React/TypeScript",
          "Integré 6 fuentes de datos públicas en una sola malla de simulación",
          "Lo lancé con más de 500 pruebas automatizadas, CI/CD y despliegue en contenedores",
        ],
        stack: ["Python", "FastAPI", "React", "TypeScript", "Docker"],
      },
      {
        org: "Pano AI",
        role: "Ingeniero de software geoespacial",
        about: "Cámaras con IA para detectar incendios forestales.",
        points: [
          "Diseñé y estuve a cargo del sistema de puntuación de riesgo usado en más de 150 propuestas de ubicación de cámaras para clientes",
          "Pasé el cálculo a un pipeline en contenedores en GCP, 10 veces más rápido",
          "Establecí el primer CI y las primeras normas de revisión de código del equipo",
        ],
        stack: ["Python", "GeoPandas", "GCP", "Docker"],
      },
      {
        org: "GridWare",
        role: "Analista de datos",
        about: "Sensores en tiempo real en redes eléctricas de distribución.",
        points: [
          "Trabajé con un equipo de operaciones 24/7 para confirmar más de 300 eventos críticos en la red",
          "Investigué más de 2,000 alertas en tiempo real, separando fallas del ruido de los sensores",
          "Construí tableros que convertían grandes volúmenes de datos de sensores en señales claras",
        ],
        stack: ["Python", "SQL", "Grafana"],
      },
      {
        org: "HyTiCoS",
        role: "Ingeniero voluntario",
        about: "Organización sin fines de lucro para la conservación del tigre en Telangana, India.",
        points: [
          "Construí con el equipo de la reserva un mapa gratuito de riesgo de incendio, actualizado a diario",
          "Combiné imágenes de Sentinel-2 y datos meteorológicos en un solo índice, ponderado con AHP",
        ],
        stack: ["Python", "Sentinel-2", "AHP"],
      },
    ],
  },
};
