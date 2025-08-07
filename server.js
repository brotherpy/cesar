// API REST de Distribuciones de Linux - Node.js + Express
// Desplegar en Vercel, Netlify, Railway o cualquier hosting de Node.js

const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Límite de peticiones
const limiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hora
  max: 1000, // limita cada IP a 1000 peticiones por ventana de tiempo
  message: {
    success: false,
    error: 'Demasiadas peticiones, por favor intente más tarde.'
  }
});
app.use('/api/', limiter);

// Base de datos de distribuciones de Linux
const distributions = [
  {
    id: 1,
    name: "Ubuntu",
    slug: "ubuntu",
    category: "principiante",
    description: "Distribución fácil de usar basada en Debian, perfecta para recién llegados a Linux con excelente soporte de hardware y una gran comunidad.",
    long_description: "Ubuntu es un sistema operativo de escritorio Linux completo, disponible gratuitamente con soporte tanto de la comunidad como profesional. La comunidad de Ubuntu se basa en las ideas consagradas en la Filosofía de Ubuntu: que el software debe estar disponible de forma gratuita, que las herramientas de software deben ser utilizables por las personas en su idioma local ya pesar de cualquier discapacidad, y que las personas deben tener la libertad de personalizar y alterar su software de la forma que consideren conveniente.",
    package_manager: "apt",
    package_format: "deb",
    release_model: "fija",
    release_cycle: "6 meses",
    lts_support: true,
    desktop_environment: "GNOME",
    founded: 2004,
    founder: "Mark Shuttleworth",
    based_on: "Debian",
    architecture: ["x86_64", "arm64", "armhf"],
    website: "https://ubuntu.com",
    download_url: "https://ubuntu.com/download",
    documentation_url: "https://help.ubuntu.com",
    repository_url: "https://launchpad.net/ubuntu",
    logo_url: "https://assets.ubuntu.com/v1/29985a98-ubuntu-logo32.png",
    screenshots: [
      "https://assets.ubuntu.com/v1/f954c34c-desktop-screenshot.jpg"
    ],
    tags: ["escritorio", "servidor", "nube", "lts"],
    popularity_rank: 1,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 2,
    name: "Fedora",
    slug: "fedora",
    category: "avanzado",
    description: "Distribución de vanguardia patrocinada por Red Hat, que presenta las últimas tecnologías y sirve como banco de pruebas para RHEL.",
    long_description: "El Proyecto Fedora es un proyecto impulsado por la comunidad para desarrollar un sistema operativo de propósito general a partir de software libre y de código abierto. El proyecto produce Fedora Linux, una distribución que sirve como plataforma para hardware, nubes y contenedores que permite a los desarrolladores de software y a los miembros de la comunidad crear soluciones a medida para sus usuarios.",
    package_manager: "dnf",
    package_format: "rpm",
    release_model: "fija",
    release_cycle: "6 meses",
    lts_support: false,
    desktop_environment: "GNOME",
    founded: 2003,
    founder: "Red Hat",
    based_on: "Independiente",
    architecture: ["x86_64", "aarch64"],
    website: "https://fedoraproject.org",
    download_url: "https://fedoraproject.org/workstation/download/",
    documentation_url: "https://docs.fedoraproject.org",
    repository_url: "https://pagure.io/fedora-websites",
    logo_url: "https://fedoraproject.org/static/images/fedora_infinity_64x64.png",
    tags: ["escritorio", "vanguardia", "desarrollador"],
    popularity_rank: 3,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 3,
    name: "Debian",
    slug: "debian",
    category: "servidor",
    description: "Distribución sólida que enfatiza la estabilidad y el software libre, sirviendo como base para muchas otras distribuciones.",
    long_description: "Debian es un sistema operativo libre para su computadora. Un sistema operativo es el conjunto de programas y utilidades básicos que hacen que su computadora funcione. Debian proporciona más que un sistema operativo puro: viene con más de 59000 paquetes, software precompilado empaquetado en un formato agradable para una fácil instalación en su máquina.",
    package_manager: "apt",
    package_format: "deb",
    release_model: "fija",
    release_cycle: "2 años",
    lts_support: true,
    desktop_environment: "GNOME",
    founded: 1993,
    founder: "Ian Murdock",
    based_on: "Independiente",
    architecture: ["x86_64", "i386", "arm64", "armhf", "mips", "s390x"],
    website: "https://debian.org",
    download_url: "https://debian.org/distrib/",
    documentation_url: "https://debian.org/doc/",
    repository_url: "https://salsa.debian.org",
    logo_url: "https://debian.org/Pics/debian-logo-1024x576.png",
    tags: ["servidor", "estable", "universal"],
    popularity_rank: 4,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 4,
    name: "Arch Linux",
    slug: "arch",
    category: "avanzado",
    description: "Distribución minimalista de lanzamiento continuo que sigue el principio KISS, que ofrece software de vanguardia y personalización completa.",
    long_description: "Arch Linux es una distribución de Linux de propósito general x86-64 desarrollada de forma independiente que se esfuerza por proporcionar las últimas versiones estables de la mayoría del software siguiendo un modelo de lanzamiento continuo. La instalación predeterminada es un sistema base mínimo, configurado por el usuario para agregar solo lo que se requiere a propósito.",
    package_manager: "pacman",
    package_format: "pkg.tar.xz",
    release_model: "continua",
    release_cycle: "continuo",
    lts_support: false,
    desktop_environment: "DIY",
    founded: 2002,
    founder: "Judd Vinet",
    based_on: "Independiente",
    architecture: ["x86_64"],
    website: "https://archlinux.org",
    download_url: "https://archlinux.org/download/",
    documentation_url: "https://wiki.archlinux.org",
    repository_url: "https://gitlab.archlinux.org",
    logo_url: "https://archlinux.org/static/logos/archlinux-logo-dark-90dpi.ebdee92a15b3.png",
    tags: ["diy", "continua", "minimalista", "avanzado"],
    popularity_rank: 5,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 5,
    name: "Linux Mint",
    slug: "linux-mint",
    category: "principiante",
    description: "Distribución elegante y fácil de usar basada en Ubuntu, diseñada para ser cómoda para los usuarios de Windows y macOS.",
    long_description: "Linux Mint es una distribución de Linux impulsada por la comunidad basada en Ubuntu (que a su vez se basa en Debian), junto con una variedad de aplicaciones gratuitas y de código abierto. Puede proporcionar soporte multimedia completo listo para usar para aquellos que eligen incluir software propietario como códecs multimedia.",
    package_manager: "apt",
    package_format: "deb",
    release_model: "fija",
    release_cycle: "Basado en Ubuntu",
    lts_support: true,
    desktop_environment: "Cinnamon",
    founded: 2006,
    founder: "Clement Lefebvre",
    based_on: "Ubuntu",
    architecture: ["x86_64"],
    website: "https://linuxmint.com",
    download_url: "https://linuxmint.com/download.php",
    documentation_url: "https://linuxmint-user-guide.readthedocs.io",
    repository_url: "https://github.com/linuxmint",
    logo_url: "https://linuxmint.com/img/logo.png",
    tags: ["principiante", "escritorio", "fácil de usar"],
    popularity_rank: 2,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 6,
    name: "openSUSE",
    slug: "opensuse",
    category: "avanzado",
    description: "Distribución de nivel profesional disponible en versiones estables (Leap) y continuas (Tumbleweed) con excelentes herramientas de administración.",
    package_manager: "zypper",
    package_format: "rpm",
    release_model: "híbrida",
    desktop_environment: "KDE Plasma",
    founded: 2005,
    based_on: "Independiente",
    website: "https://opensuse.org",
    tags: ["profesional", "yast", "kde"],
    popularity_rank: 8,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 7,
    name: "Kali Linux",
    slug: "kali",
    category: "seguridad",
    description: "Distribución especializada para pruebas de penetración y análisis forense digital, repleta de cientos de herramientas de seguridad.",
    package_manager: "apt",
    release_model: "continua",
    desktop_environment: "Xfce",
    founded: 2013,
    based_on: "Debian",
    website: "https://kali.org",
    tags: ["seguridad", "pentesting", "forense"],
    popularity_rank: 12,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 8,
    name: "Alpine Linux",
    slug: "alpine",
    category: "ligero",
    description: "Distribución ligera y orientada a la seguridad, ideal para contenedores y sistemas embebidos.",
    package_manager: "apk",
    release_model: "fija",
    desktop_environment: "Mínimo",
    founded: 2010,
    based_on: "Independiente",
    website: "https://alpinelinux.org",
    tags: ["ligero", "contenedores", "seguridad"],
    popularity_rank: 15,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 9,
    name: "Manjaro",
    slug: "manjaro",
    category: "principiante",
    description: "Basada en Arch Linux, Manjaro se enfoca en la facilidad de uso y la accesibilidad, manteniendo la potencia de Arch.",
    package_manager: "pacman",
    package_format: "pkg.tar.xz",
    release_model: "continua",
    desktop_environment: "XFCE, KDE, GNOME",
    founded: 2011,
    based_on: "Arch Linux",
    website: "https://manjaro.org/",
    tags: ["principiante", "continua", "amigable"],
    popularity_rank: 6,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 10,
    name: "Pop!_OS",
    slug: "pop-os",
    category: "principiante",
    description: "Desarrollada por System76, Pop!_OS es una distribución basada en Ubuntu diseñada para un flujo de trabajo rápido y amigable para el desarrollador.",
    package_manager: "apt",
    package_format: "deb",
    release_model: "fija",
    desktop_environment: "GNOME",
    founded: 2017,
    based_on: "Ubuntu",
    website: "https://pop.system76.com/",
    tags: ["desarrollador", "gaming", "automático"],
    popularity_rank: 7,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 11,
    name: "Zorin OS",
    slug: "zorin-os",
    category: "principiante",
    description: "Una alternativa a Windows y macOS, diseñada para ser fácil, potente y segura. Ideal para quienes migran a Linux.",
    package_manager: "apt",
    package_format: "deb",
    release_model: "fija",
    desktop_environment: "GNOME",
    founded: 2009,
    based_on: "Ubuntu",
    website: "https://zorinos.com/",
    tags: ["principiante", "windows", "macos", "fácil"],
    popularity_rank: 9,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 12,
    name: "Elementary OS",
    slug: "elementary-os",
    category: "principiante",
    description: "Con un fuerte enfoque en el diseño y la experiencia de usuario, Elementary OS ofrece un entorno de escritorio pulido y coherente.",
    package_manager: "apt",
    package_format: "deb",
    release_model: "fija",
    desktop_environment: "Pantheon",
    founded: 2011,
    based_on: "Ubuntu",
    website: "https://elementary.io/",
    tags: ["diseño", "ux", "macos", "bonito"],
    popularity_rank: 11,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 13,
    name: "CentOS Stream",
    slug: "centos-stream",
    category: "servidor",
    description: "Una plataforma de desarrollo upstream para Red Hat Enterprise Linux (RHEL), ideal para desarrolladores y administradores de sistemas.",
    package_manager: "dnf",
    package_format: "rpm",
    release_model: "continua",
    desktop_environment: "GNOME",
    founded: 2019,
    based_on: "Fedora",
    website: "https://www.centos.org/centos-stream/",
    tags: ["servidor", "rhel", "desarrollo", "enterprise"],
    popularity_rank: 10,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 14,
    name: "Rocky Linux",
    slug: "rocky-linux",
    category: "servidor",
    description: "Un sistema operativo empresarial comunitario, diseñado para ser 100% compatible con Red Hat Enterprise Linux.",
    package_manager: "dnf",
    package_format: "rpm",
    release_model: "fija",
    desktop_environment: "GNOME",
    founded: 2020,
    based_on: "RHEL",
    website: "https://rockylinux.org/",
    tags: ["servidor", "enterprise", "centos", "estable"],
    popularity_rank: 13,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 15,
    name: "AlmaLinux",
    slug: "almalinux",
    category: "servidor",
    description: "Una alternativa gratuita y de código abierto a RHEL, gobernada y mantenida por la comunidad.",
    package_manager: "dnf",
    package_format: "rpm",
    release_model: "fija",
    desktop_environment: "GNOME",
    founded: 2021,
    based_on: "RHEL",
    website: "https://almalinux.org/",
    tags: ["servidor", "enterprise", "comunidad", "estable"],
    popularity_rank: 14,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 16,
    name: "Tails",
    slug: "tails",
    category: "seguridad",
    description: "Un sistema operativo portátil que protege contra la vigilancia y la censura. Se inicia desde una memoria USB.",
    package_manager: "apt",
    package_format: "deb",
    release_model: "fija",
    desktop_environment: "GNOME",
    founded: 2009,
    based_on: "Debian",
    website: "https://tails.boum.org/",
    tags: ["seguridad", "privacidad", "amnesic", "tor"],
    popularity_rank: 18,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 17,
    name: "Qubes OS",
    slug: "qubes-os",
    category: "seguridad",
    description: "Un sistema operativo de escritorio centrado en la seguridad que utiliza la virtualización para aislar compartimentos.",
    package_manager: "dnf",
    package_format: "rpm",
    release_model: "fija",
    desktop_environment: "XFCE",
    founded: 2012,
    based_on: "Fedora",
    website: "https://www.qubes-os.org/",
    tags: ["seguridad", "virtualización", "aislamiento", "avanzado"],
    popularity_rank: 20,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 18,
    name: "Gentoo",
    slug: "gentoo",
    category: "avanzado",
    description: "Una distribución altamente personalizable y orientada al rendimiento, compilada desde el código fuente.",
    package_manager: "portage",
    package_format: "source",
    release_model: "continua",
    desktop_environment: "DIY",
    founded: 2002,
    based_on: "Independiente",
    website: "https://www.gentoo.org/",
    tags: ["avanzado", "código fuente", "personalizable", "rendimiento"],
    popularity_rank: 16,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 19,
    name: "Slackware",
    slug: "slackware",
    category: "avanzado",
    description: "La distribución de Linux más antigua que todavía se mantiene. Se enfoca en la simplicidad y la estabilidad.",
    package_manager: "pkgtool",
    package_format: "tgz",
    release_model: "fija",
    desktop_environment: "KDE, XFCE",
    founded: 1993,
    based_on: "Independiente",
    website: "http://www.slackware.com/",
    tags: ["avanzado", "clásico", "unix-like", "estable"],
    popularity_rank: 19,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 20,
    name: "Puppy Linux",
    slug: "puppy-linux",
    category: "ligero",
    description: "Una colección de distribuciones de Linux extremadamente ligeras que se pueden ejecutar completamente desde la RAM.",
    package_manager: "PPM",
    package_format: "pet",
    release_model: "fija",
    desktop_environment: "JWM",
    founded: 2003,
    based_on: "Independiente",
    website: "http://puppylinux.com/",
    tags: ["ligero", "portátil", "ram", "rápido"],
    popularity_rank: 17,
    last_updated: "2024-08-06T10:00:00Z"
  }
];

const categories = ["principiante", "avanzado", "servidor", "seguridad", "ligero"];

// Funciones de ayuda
function filterDistributions(distributions, filters) {
  return distributions.filter(dist => {
    if (filters.category && dist.category !== filters.category) return false;
    if (filters.package_manager && dist.package_manager !== filters.package_manager) return false;
    if (filters.release_model) {
      if (filters.release_model === 'continua' && dist.release_model !== 'continua') return false;
      if (filters.release_model === 'fija' && !['fija', 'híbrida'].includes(dist.release_model)) return false;
    }
    return true;
  });
}

function searchDistributions(distributions, query) {
  const searchTerm = query.toLowerCase();
  return distributions.filter(dist => 
    dist.name.toLowerCase().includes(searchTerm) ||
    dist.description.toLowerCase().includes(searchTerm) ||
    dist.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
    dist.package_manager.toLowerCase().includes(searchTerm)
  );
}

function paginateResults(results, limit = 10, offset = 0) {
  const start = offset;
  const end = start + limit;
  return {
    data: results.slice(start, end),
    pagination: {
      total: results.length,
      limit: parseInt(limit),
      offset: parseInt(offset),
      has_more: end < results.length
    }
  };
}

// Rutas

// Comprobación de estado
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: "La API de Distribuciones de Linux está funcionando",
    timestamp: new Date().toISOString(),
    version: "1.0.0"
  });
});

// Obtener todas las distribuciones
app.get('/api/v1/distributions', (req, res) => {
  try {
    const { category, package_manager, release_model, limit = 50, offset = 0 } = req.query;
    
    let results = distributions;

    // Aplicar filtros
    const filters = { category, package_manager, release_model };
    results = filterDistributions(results, filters);

    // Ordenar por ranking de popularidad
    results.sort((a, b) => a.popularity_rank - b.popularity_rank);

    // Paginar
    const paginated = paginateResults(results, parseInt(limit), parseInt(offset));

    res.json({
      success: true,
      ...paginated
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Error interno del servidor"
    });
  }
});

// Obtener una distribución específica
app.get('/api/v1/distributions/:slug', (req, res) => {
  try {
    const { slug } = req.params;
    const distribution = distributions.find(d => d.slug === slug);

    if (!distribution) {
      return res.status(404).json({
        success: false,
        error: "Distribución no encontrada"
      });
    }

    res.json({
      success: true,
      data: distribution
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Error interno del servidor"
    });
  }
});

// Buscar distribuciones
app.get('/api/v1/search', (req, res) => {
  try {
    const { q, limit = 10, offset = 0 } = req.query;

    if (!q || q.length < 2) {
      return res.status(400).json({
        success: false,
        error: "La consulta de búsqueda debe tener al menos 2 caracteres"
      });
    }

    let results = searchDistributions(distributions, q);
    results.sort((a, b) => a.popularity_rank - b.popularity_rank);

    const paginated = paginateResults(results, parseInt(limit), parseInt(offset));

    res.json({
      success: true,
      query: q,
      ...paginated
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Error interno del servidor"
    });
  }
});

// Obtener categorías
app.get('/api/v1/categories', (req, res) => {
  try {
    const categoryStats = categories.map(category => {
      const count = distributions.filter(d => d.category === category).length;
      return {
        name: category,
        count: count,
        description: getCategoryDescription(category)
      };
    });

    res.json({
      success: true,
      data: categoryStats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Error interno del servidor"
    });
  }
});

// Obtener gestores de paquetes
app.get('/api/v1/package-managers', (req, res) => {
  try {
    const packageManagers = [...new Set(distributions.map(d => d.package_manager))];
    const pmStats = packageManagers.map(pm => ({
      name: pm,
      count: distributions.filter(d => d.package_manager === pm).length
    }));

    res.json({
      success: true,
      data: pmStats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Error interno del servidor"
    });
  }
});

// Obtener estadísticas de la API
app.get('/api/v1/stats', (req, res) => {
  try {
    const packageManagers = [...new Set(distributions.map(d => d.package_manager))];
    
    res.json({
      success: true,
      data: {
        total_distributions: distributions.length,
        categories: categories.length,
        package_managers: packageManagers.length,
        last_updated: "2024-08-06T12:00:00Z",
        api_version: "1.0.0",
        endpoints: [
          "GET /api/v1/distributions",
          "GET /api/v1/distributions/:slug", 
          "GET /api/v1/search",
          "GET /api/v1/categories",
          "GET /api/v1/package-managers",
          "GET /api/v1/stats"
        ]
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Error interno del servidor"
    });
  }
});

// Manejo de errores
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Endpoint no encontrado",
    message: `${req.method} ${req.path} no es un endpoint válido`,
    available_endpoints: {
      "GET /api/health": "Comprobación de estado de la API",
      "GET /api/v1/distributions": "Obtener todas las distribuciones",
      "GET /api/v1/distributions/:slug": "Obtener una distribución específica",
      "GET /api/v1/search": "Buscar distribuciones",
      "GET /api/v1/categories": "Obtener categorías",
      "GET /api/v1/package-managers": "Obtener gestores de paquetes",
      "GET /api/v1/stats": "Obtener estadísticas de la API"
    }
  });
});

app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(500).json({
    success: false,
    error: "Error interno del servidor"
  });
});

// Función de ayuda para descripciones de categorías
function getCategoryDescription(category) {
  const descriptions = {
    principiante: "Distribuciones fáciles de usar, perfectas para recién llegados a Linux",
    avanzado: "Distribuciones que requieren conocimientos técnicos y experiencia",
    servidor: "Distribuciones optimizadas para uso en servidores y empresas",
    seguridad: "Distribuciones especializadas para seguridad y pruebas de penetración",
    ligero: "Distribuciones mínimas para hardware antiguo o contenedores"
  };
  return descriptions[category] || "";
}

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 API de Distribuciones de Linux funcionando en el puerto ${PORT}`);
  console.log(`📚 Documentación de la API: http://localhost:${PORT}/api/health`);
  console.log(`🔗 URL Base: http://localhost:${PORT}/api/v1`);
});

module.exports = app;