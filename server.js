// Linux Distributions REST API - Node.js + Express
// Deploy this to Vercel, Netlify, Railway, or any Node.js hosting

const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 1000, // limit each IP to 1000 requests per windowMs
  message: {
    success: false,
    error: 'Too many requests, please try again later.'
  }
});
app.use('/api/', limiter);

// Linux distributions database
const distributions = [
  {
    id: 1,
    name: "Ubuntu",
    slug: "ubuntu",
    category: "beginner",
    description: "User-friendly distribution based on Debian, perfect for newcomers to Linux with excellent hardware support and a large community.",
    long_description: "Ubuntu is a complete desktop Linux operating system, freely available with both community and professional support. The Ubuntu community is built on the ideas enshrined in the Ubuntu Philosophy: that software should be available free of charge, that software tools should be usable by people in their local language and despite any disabilities, and that people should have the freedom to customize and alter their software in whatever way they see fit.",
    package_manager: "apt",
    package_format: "deb",
    release_model: "fixed",
    release_cycle: "6 months",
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
    tags: ["desktop", "server", "cloud", "lts"],
    popularity_rank: 1,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 2,
    name: "Fedora",
    slug: "fedora",
    category: "advanced",
    description: "Cutting-edge distribution sponsored by Red Hat, featuring the latest technologies and serving as a testbed for RHEL.",
    long_description: "The Fedora Project is a community-driven project to develop a general-purpose operating system from free and open source software. The project produces Fedora Linux, a distribution that serves as a platform for hardware, clouds, and containers that enables software developers and community members to build tailored solutions for their users.",
    package_manager: "dnf",
    package_format: "rpm",
    release_model: "fixed",
    release_cycle: "6 months",
    lts_support: false,
    desktop_environment: "GNOME",
    founded: 2003,
    founder: "Red Hat",
    based_on: "Independent",
    architecture: ["x86_64", "aarch64"],
    website: "https://fedoraproject.org",
    download_url: "https://fedoraproject.org/workstation/download/",
    documentation_url: "https://docs.fedoraproject.org",
    repository_url: "https://pagure.io/fedora-websites",
    logo_url: "https://fedoraproject.org/static/images/fedora_infinity_64x64.png",
    tags: ["desktop", "cutting-edge", "developer"],
    popularity_rank: 3,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 3,
    name: "Debian",
    slug: "debian",
    category: "server",
    description: "Rock-solid distribution emphasizing stability and free software, serving as the foundation for many other distributions.",
    long_description: "Debian is a free operating system for your computer. An operating system is the set of basic programs and utilities that make your computer run. Debian provides more than a pure OS: it comes with over 59000 packages, precompiled software bundled up in a nice format for easy installation on your machine.",
    package_manager: "apt",
    package_format: "deb",
    release_model: "fixed",
    release_cycle: "2 years",
    lts_support: true,
    desktop_environment: "GNOME",
    founded: 1993,
    founder: "Ian Murdock",
    based_on: "Independent",
    architecture: ["x86_64", "i386", "arm64", "armhf", "mips", "s390x"],
    website: "https://debian.org",
    download_url: "https://debian.org/distrib/",
    documentation_url: "https://debian.org/doc/",
    repository_url: "https://salsa.debian.org",
    logo_url: "https://debian.org/Pics/debian-logo-1024x576.png",
    tags: ["server", "stable", "universal"],
    popularity_rank: 4,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 4,
    name: "Arch Linux",
    slug: "arch",
    category: "advanced",
    description: "Minimalist rolling-release distribution following the KISS principle, offering bleeding-edge software and complete customization.",
    long_description: "Arch Linux is an independently developed, x86-64 general-purpose Linux distribution that strives to provide the latest stable versions of most software by following a rolling-release model. The default installation is a minimal base system, configured by the user to only add what is purposely required.",
    package_manager: "pacman",
    package_format: "pkg.tar.xz",
    release_model: "rolling",
    release_cycle: "continuous",
    lts_support: false,
    desktop_environment: "DIY",
    founded: 2002,
    founder: "Judd Vinet",
    based_on: "Independent",
    architecture: ["x86_64"],
    website: "https://archlinux.org",
    download_url: "https://archlinux.org/download/",
    documentation_url: "https://wiki.archlinux.org",
    repository_url: "https://gitlab.archlinux.org",
    logo_url: "https://archlinux.org/static/logos/archlinux-logo-dark-90dpi.ebdee92a15b3.png",
    tags: ["diy", "rolling", "minimalist", "advanced"],
    popularity_rank: 5,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 5,
    name: "Linux Mint",
    slug: "linux-mint",
    category: "beginner",
    description: "Elegant and user-friendly distribution based on Ubuntu, designed to be comfortable for Windows and macOS users.",
    long_description: "Linux Mint is a community-driven Linux distribution based on Ubuntu (which in turn is based on Debian), bundled with a variety of free and open-source applications. It can provide full out-of-the-box multimedia support for those who choose to include proprietary software such as multimedia codecs.",
    package_manager: "apt",
    package_format: "deb",
    release_model: "fixed",
    release_cycle: "Ubuntu-based",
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
    tags: ["beginner", "desktop", "user-friendly"],
    popularity_rank: 2,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 6,
    name: "openSUSE",
    slug: "opensuse",
    category: "advanced",
    description: "Professional-grade distribution available in both stable (Leap) and rolling (Tumbleweed) versions with excellent admin tools.",
    package_manager: "zypper",
    package_format: "rpm",
    release_model: "hybrid",
    desktop_environment: "KDE Plasma",
    founded: 2005,
    based_on: "Independent",
    website: "https://opensuse.org",
    tags: ["professional", "yast", "kde"],
    popularity_rank: 8,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 7,
    name: "Kali Linux",
    slug: "kali",
    category: "security",
    description: "Specialized distribution for penetration testing and digital forensics, packed with hundreds of security tools.",
    package_manager: "apt",
    release_model: "rolling",
    desktop_environment: "Xfce",
    founded: 2013,
    based_on: "Debian",
    website: "https://kali.org",
    tags: ["security", "pentesting", "forensics"],
    popularity_rank: 12,
    last_updated: "2024-08-06T10:00:00Z"
  },
  {
    id: 8,
    name: "Alpine Linux",
    slug: "alpine",
    category: "lightweight",
    description: "Security-oriented, lightweight distribution ideal for containers and embedded systems.",
    package_manager: "apk",
    release_model: "fixed",
    desktop_environment: "Minimal",
    founded: 2010,
    based_on: "Independent",
    website: "https://alpinelinux.org",
    tags: ["lightweight", "containers", "security"],
    popularity_rank: 15,
    last_updated: "2024-08-06T10:00:00Z"
  }
];

const categories = ["beginner", "advanced", "server", "security", "lightweight"];

// Helper functions
function filterDistributions(distributions, filters) {
  return distributions.filter(dist => {
    if (filters.category && dist.category !== filters.category) return false;
    if (filters.package_manager && dist.package_manager !== filters.package_manager) return false;
    if (filters.release_model) {
      if (filters.release_model === 'rolling' && dist.release_model !== 'rolling') return false;
      if (filters.release_model === 'fixed' && !['fixed', 'hybrid'].includes(dist.release_model)) return false;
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

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: "Linux Distributions API is running",
    timestamp: new Date().toISOString(),
    version: "1.0.0"
  });
});

// Get all distributions
app.get('/api/v1/distributions', (req, res) => {
  try {
    const { category, package_manager, release_model, limit = 50, offset = 0 } = req.query;
    
    let results = distributions;

    // Apply filters
    const filters = { category, package_manager, release_model };
    results = filterDistributions(results, filters);

    // Sort by popularity rank
    results.sort((a, b) => a.popularity_rank - b.popularity_rank);

    // Paginate
    const paginated = paginateResults(results, parseInt(limit), parseInt(offset));

    res.json({
      success: true,
      ...paginated
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Internal server error"
    });
  }
});

// Get specific distribution
app.get('/api/v1/distributions/:slug', (req, res) => {
  try {
    const { slug } = req.params;
    const distribution = distributions.find(d => d.slug === slug);

    if (!distribution) {
      return res.status(404).json({
        success: false,
        error: "Distribution not found"
      });
    }

    res.json({
      success: true,
      data: distribution
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Internal server error"
    });
  }
});

// Search distributions
app.get('/api/v1/search', (req, res) => {
  try {
    const { q, limit = 10, offset = 0 } = req.query;

    if (!q || q.length < 2) {
      return res.status(400).json({
        success: false,
        error: "Search query must be at least 2 characters long"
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
      error: "Internal server error"
    });
  }
});

// Get categories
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
      error: "Internal server error"
    });
  }
});

// Get package managers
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
      error: "Internal server error"
    });
  }
});

// Get API statistics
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
      error: "Internal server error"
    });
  }
});

// Error handling
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Endpoint not found",
    message: `${req.method} ${req.path} is not a valid endpoint`,
    available_endpoints: {
      "GET /api/health": "API health check",
      "GET /api/v1/distributions": "Get all distributions",
      "GET /api/v1/distributions/:slug": "Get specific distribution",
      "GET /api/v1/search": "Search distributions",
      "GET /api/v1/categories": "Get categories",
      "GET /api/v1/package-managers": "Get package managers",
      "GET /api/v1/stats": "Get API statistics"
    }
  });
});

app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(500).json({
    success: false,
    error: "Internal server error"
  });
});

// Helper function for category descriptions
function getCategoryDescription(category) {
  const descriptions = {
    beginner: "User-friendly distributions perfect for Linux newcomers",
    advanced: "Distributions requiring technical knowledge and experience",
    server: "Distributions optimized for server and enterprise use",
    security: "Specialized distributions for security and penetration testing",
    lightweight: "Minimal distributions for older hardware or containers"
  };
  return descriptions[category] || "";
}

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Linux Distributions API running on port ${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/api/health`);
  console.log(`🔗 Base URL: http://localhost:${PORT}/api/v1`);
});

module.exports = app;