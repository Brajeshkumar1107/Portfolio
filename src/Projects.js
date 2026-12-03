import React, { useState } from 'react';

const FILTERS = [
  { id: 'all', label: 'All Projects', icon: 'fas fa-th-large' },
  { id: 'systems', label: 'Systems', icon: 'fas fa-microchip' },
  { id: 'applications', label: 'Applications', icon: 'fas fa-window-maximize' },
  { id: 'dsa', label: 'DSA & Algorithms', icon: 'fas fa-sitemap' },
];

const PROJECTS = [
  {
    id: 'task-scheduler',
    title: 'High-Performance Task Scheduler',
    tag: 'Systems Project',
    category: 'systems',
    accent: 'blue',
    icon: 'fas fa-list-check',
    description:
      'A multithreaded task scheduler that runs thousands of queued jobs using a fixed-size thread pool, priority-aware scheduling, and graceful shutdown.',
    highlights: [
      'Fixed-size thread pool with condition variables',
      'Priority-based job queue and scheduling',
      'Clean shutdown with no leaked or detached threads',
      'Throughput benchmarked under sustained load',
    ],
    tech: ['C++17', 'STL', 'Multithreading', 'CMake', 'Google Test'],
    codeUrl: 'https://github.com/Brajeshkumar1107',
    demoUrl: 'https://github.com/Brajeshkumar1107',
  },
  {
    id: 'memory-allocator',
    title: 'Custom Memory Allocator',
    tag: 'Systems Project',
    category: 'systems',
    accent: 'green',
    icon: 'fas fa-memory',
    description:
      'A pooled memory allocator designed to cut allocation overhead and reduce fragmentation for small, high-frequency allocations.',
    highlights: [
      'Pool and free-list based allocation strategy',
      'Lower overhead than the general-purpose allocator',
      'Valgrind-verified, leak-free operation',
      'Benchmarked against standard malloc/free',
    ],
    tech: ['C++17', 'Memory Management', 'Valgrind', 'CMake'],
    codeUrl: 'https://github.com/Brajeshkumar1107',
    demoUrl: 'https://github.com/Brajeshkumar1107',
  },
  {
    id: 'http-server',
    title: 'Multithreaded HTTP Server',
    tag: 'Systems Project',
    category: 'systems',
    accent: 'purple',
    icon: 'fas fa-server',
    description:
      'A lightweight HTTP/1.1 server built on POSIX sockets with a thread pool, request parsing, and static file serving.',
    highlights: [
      'POSIX sockets and HTTP request parsing',
      'Thread pool handling concurrent connections',
      'Static file serving with correct MIME types',
      'Load-tested with concurrent clients',
    ],
    tech: ['C++17', 'Sockets', 'Multithreading', 'Linux'],
    codeUrl: 'https://github.com/Brajeshkumar1107',
    demoUrl: 'https://github.com/Brajeshkumar1107',
  },
  {
    id: 'cp-toolkit',
    title: 'Competitive Programming Toolkit',
    tag: 'DSA Project',
    category: 'dsa',
    accent: 'blue',
    icon: 'fas fa-code',
    description:
      'A personal C++ library of reusable data structures and algorithms, built and refined while solving 500+ competitive programming problems.',
    highlights: [
      'Segment trees, DSU, and graph algorithms',
      'Fast I/O and reusable competitive templates',
      'Clean, well-tested C++ implementations',
      'Applied across 500+ DSA problems',
    ],
    tech: ['C++17', 'STL', 'Algorithms', 'Data Structures'],
    codeUrl: 'https://github.com/Brajeshkumar1107',
    demoUrl: 'https://github.com/Brajeshkumar1107',
  },
  {
    id: 'file-indexer',
    title: 'CLI File Indexer',
    tag: 'Application Project',
    category: 'applications',
    accent: 'green',
    icon: 'fas fa-folder-tree',
    description:
      'A command-line tool that recursively indexes files and supports fast keyword search across large directory trees.',
    highlights: [
      'Recursive traversal with std::filesystem',
      'Inverted index for fast keyword lookup',
      'Ranked search results',
      'CMake build with unit tests',
    ],
    tech: ['C++17', 'STL', 'std::filesystem', 'CMake'],
    codeUrl: 'https://github.com/Brajeshkumar1107',
    demoUrl: 'https://github.com/Brajeshkumar1107',
  },
  {
    id: 'design-patterns',
    title: 'Design Patterns in Modern C++',
    tag: 'Application Project',
    category: 'applications',
    accent: 'purple',
    icon: 'fas fa-cubes',
    description:
      'A reference implementation of classic design patterns written with idiomatic Modern C++, complete with examples and unit tests.',
    highlights: [
      'Creational, structural, and behavioral patterns',
      'Modern C++ idioms and smart pointers',
      'Unit-tested reference examples',
      'Clean, documented codebase',
    ],
    tech: ['C++17', 'OOP', 'Design Patterns', 'Google Test'],
    codeUrl: 'https://github.com/Brajeshkumar1107',
    demoUrl: 'https://github.com/Brajeshkumar1107',
  },
];

const BUILD_STATS = [
  { number: '30+', label: 'Repositories on GitHub', icon: 'fas fa-folder-open', color: 'blue' },
  { number: '6', label: 'Featured Projects', icon: 'fas fa-star', color: 'green' },
  { number: '15+', label: 'Technologies Worked With', icon: 'fas fa-code', color: 'purple' },
  { number: '100%', label: 'Passion for Building', icon: 'fas fa-heart', color: 'orange' },
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);

  const INITIAL_SHOWN = 3;

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const visibleProjects =
    showAll || activeFilter !== 'all'
      ? filteredProjects
      : filteredProjects.slice(0, INITIAL_SHOWN);

  const hasMore = filteredProjects.length > INITIAL_SHOWN;

  const handleFilterChange = (id) => {
    setActiveFilter(id);
    setShowAll(false);
  };

  return (
    <section id="projects" className="py-5" data-aos="fade-up">
      <div className="container">
        <div className="section-header text-center mb-5">
          <div className="projects-eyebrow">
            <span className="projects-eyebrow-dot"></span>
            <span>MY PROJECTS</span>
          </div>
          <h2 className="section-title">
            Projects That <span className="text-accent">Solve Problems</span>
          </h2>
          <p className="section-subtitle">
            A selection of systems and application projects where I used Modern C++ to build fast, reliable software.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="project-filters">
          {FILTERS.map(({ id, label, icon }) => (
            <button
              key={id}
              type="button"
              className={`project-filter ${activeFilter === id ? 'active' : ''}`}
              onClick={() => handleFilterChange(id)}
            >
              <i className={icon}></i>
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div className="row g-4">
          {visibleProjects.length === 0 ? (
            <div className="col-12">
              <p className="projects-empty">No projects in this category yet — check back soon!</p>
            </div>
          ) : (
            visibleProjects.map((project) => (
              <div className="col-lg-4 col-md-6" key={project.id}>
                <div className={`project-card accent-${project.accent}`} data-aos="fade-up">
                  <div className="project-card-body">
                    <div className="project-card-head">
                      <div className="project-icon-box">
                        <i className={project.icon}></i>
                      </div>
                      <div>
                        <h3 className="project-title">{project.title}</h3>
                        <span className="project-tag">{project.tag}</span>
                      </div>
                    </div>

                    <p className="project-description">{project.description}</p>

                    <div className="project-highlights">
                      <h4 className="project-highlights-title">Key Highlights</h4>
                      <ul>
                        {project.highlights.map((h) => (
                          <li key={h}>
                            <i className="fas fa-circle-check"></i>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="project-tech">
                      {project.tech.map((t) => (
                        <span className="tech-tag" key={t}>{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="project-footer">
                    <a
                      href={project.codeUrl}
                      className="project-footer-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View source code for ${project.title}`}
                    >
                      <i className="fab fa-github"></i>
                      <span>View Code</span>
                    </a>
                    <a
                      href={project.demoUrl}
                      className="project-footer-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View live demo for ${project.title}`}
                    >
                      <i className="fas fa-arrow-up-right-from-square"></i>
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Show more / less */}
        {hasMore && (
          <div className="projects-show-more text-center mt-4">
            <button
              type="button"
              className="projects-toggle-btn"
              onClick={() => setShowAll((s) => !s)}
              aria-expanded={showAll}
            >
              <i className={`fas ${showAll ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
              {showAll ? 'Show Less' : `View All Projects (${filteredProjects.length})`}
            </button>
          </div>
        )}

        {/* Always Building banner */}
        <div className="build-banner mt-4">
          <div className="build-intro">
            <span className="build-icon"><i className="fas fa-rocket"></i></span>
            <div>
              <h5 className="build-title">Always Building, Always Learning</h5>
              <p className="build-text">
                I enjoy turning ideas into efficient software and continuously exploring deeper parts of C++ and systems programming.
              </p>
            </div>
          </div>
          <div className="build-stats">
            {BUILD_STATS.map(({ number, label, icon, color }) => (
              <div className="build-stat" key={label}>
                <span className={`build-stat-icon build-stat-icon--${color}`}>
                  <i className={icon}></i>
                </span>
                <div className="build-stat-text">
                  <span className="build-stat-number">{number}</span>
                  <span className="build-stat-label">{label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
