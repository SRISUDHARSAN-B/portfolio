import React, { useState, useEffect } from 'react';

// This is a self-contained React component with all styling included
// in a single <style> tag.
const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Data for different sections of the portfolio.
  const sections = [
    { id: 'home', name: 'Home' },
    { id: 'experience', name: 'Experience' },
    { id: 'projects', name: 'Projects' },
    { id: 'skills', name: 'Skills' },
    { id: 'contact', name: 'Contact' },
  ];

  const experience = [
    {
      role: 'Web Developer (Intern)',
      company: 'PRODIGY INFOTECH',
      duration: 'Aug 2024 - Sep 2024',
      description: [
        'Developed and deployed a MERN stack web application, streamlining workflows.',
        'Enhanced product performance with React.js, Flask, and OpenWeather API, increasing user engagement.'
      ]
    }
  ];

  const projects = [
    {
      title: 'AI Audio to Text Convertor',
      description: 'Built an AI-powered audio file convertor enabling automatic text file generation with 75% accuracy. Implemented NLP-based text summarization and formatting to enhance productivity.',
      technologies: ['Large Language Models', 'Whisper API', 'Kaldi', 'NLP']
    },
    {
      title: 'Medicheck App',
      description: 'Developed a human disease prediction app using symptoms and other parameters. Qualified for the final round of the OASYS Hackathon.',
      technologies: ['Flutter', 'Flask', 'BERT model', 'API']
    },
    {
      title: 'KEC IDEATHON Finalist',
      description: 'Secured a position in the Top 10 teams with an innovative Student portal using React.js. Developed a portal for accessing study materials and internet connectivity services.',
      technologies: ['React.js', 'Web Development']
    },
    {
      title: 'KEC HACKATHON Finalist',
      description: 'Created a Code Vulnerability Detecting website using deep learning models. Implemented a vulnerability detection tool to check security during software development.',
      technologies: ['Deep Learning', 'Vulnerability Detection']
    }
  ];

  const skills = {
    languages: ['Java', 'HTML', 'CSS', 'JavaScript', 'SQL', 'Python'],
    frameworks: ['React.js', 'Vite', 'Node.js', 'Express.js', 'Flask', 'Flutter'],
    databases: ['DBMS', 'MySQL', 'Oracle', 'MongoDB'],
    tools: ['Eclipse', 'Docker', 'VS Code', 'Azure Cloud'],
    concepts: ['Data Structures & Algorithms', 'OOPS Concept', 'CN (Computer Networks)', 'OS (Operating Systems)']
  };

  const certifications = [
    'Microsoft Azure AI Associate (AZ-102)',
    'Udemy Certificate - Flask Framework',
    'Getting Started with Deep Learning by Nvidia',
    'NPTEL Certificate - Data Analytics with Python'
  ];

  // Set initial theme based on system preference
  useEffect(() => {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDarkMode(prefersDark);
  }, []);

  // Apply dark mode class to body when theme state changes
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  // Smooth scroll function
  const scrollToSection = (id) => {
    const sectionElement = document.getElementById(id);
    if (sectionElement) {
      sectionElement.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800&display=swap');

          :root {
              --bg-color-light: #ffffff;
              --text-color-light: #1f2937;
              --primary-color-light: #4f46e5;
              --secondary-color-light: #e5e7eb;
              --shadow-color-light: rgba(0, 0, 0, 0.1);
              --card-bg-light: #f9fafb;
              --link-hover-light: #d1d5db;
          }

          body.dark-mode {
              --bg-color-light: #000000;
              --text-color-light: #e5e7eb;
              --primary-color-light: #818cf8;
              --secondary-color-light: #374151;
              --shadow-color-light: rgba(0, 0, 0, 0.3);
              --card-bg-light: #1f2937;
              --link-hover-light: #4b5563;
          }

          body {
              font-family: 'Inter', sans-serif;
              background-color: var(--bg-color-light);
              color: var(--text-color-light);
              transition: background-color 0.3s, color 0.3s;
              line-height: 1.6;
              margin: 0;
              padding: 0;
          }

          .container {
              max-width: 1200px;
              margin: 0 auto;
              padding: 0 1.5rem;
          }

          .navbar {
              position: fixed;
              top: 0;
              left: 0;
              width: 100%;
              background-color: var(--bg-color-light);
              box-shadow: 0 4px 6px var(--shadow-color-light);
              z-index: 1000;
              transition: background-color 0.3s, box-shadow 0.3s;
          }
          .nav-content {
              display: flex;
              justify-content: space-between;
              align-items: center;
              padding: 1rem 1.5rem;
          }
          .nav-logo {
              font-size: 1.5rem;
              font-weight: 700;
              text-decoration: none;
              color: var(--text-color-light);
              transition: color 0.3s;
          }
          .nav-links {
              display: none;
          }
          .nav-link {
              text-decoration: none;
              color: var(--text-color-light);
              font-weight: 500;
              padding: 0.5rem 1rem;
              border-radius: 9999px;
              transition: background-color 0.3s, color 0.3s;
          }
          .nav-link:hover {
              background-color: var(--secondary-color-light);
          }
          .menu-toggle {
              display: block;
              background: none;
              border: none;
              cursor: pointer;
          }
          .menu-toggle svg {
              width: 24px;
              height: 24px;
              color: var(--text-color-light);
          }
          .mobile-menu {
              display: none;
              flex-direction: column;
              align-items: center;
              padding: 1rem 0;
              border-top: 1px solid var(--secondary-color-light);
          }
          .mobile-menu a {
              padding: 0.75rem 0;
              width: 100%;
              text-align: center;
              text-decoration: none;
              color: var(--text-color-light);
              font-weight: 500;
              transition: background-color 0.3s, color 0.3s;
          }
          .mobile-menu a:hover {
              background-color: var(--secondary-color-light);
          }
          .mobile-menu.active {
              display: flex;
          }

          section {
              padding: 6rem 0;
              min-height: 100vh;
              display: flex;
              flex-direction: column;
              justify-content: center;
          }
          .section-title {
              font-size: 2.5rem;
              font-weight: 700;
              text-align: center;
              margin-bottom: 3rem;
          }
          .card-container {
              display: grid;
              gap: 2rem;
          }
          .card {
              background-color: var(--card-bg-light);
              padding: 2rem;
              border-radius: 1rem;
              box-shadow: 0 4px 8px var(--shadow-color-light);
              transition: box-shadow 0.3s, transform 0.3s, background-color 0.3s;
          }
          .card:hover {
              box-shadow: 0 8px 16px var(--shadow-color-light);
              transform: scale(1.01);
          }

          #home {
              text-align: center;
          }
          .profile-img {
              width: 150px;
              height: 150px;
              border-radius: 50%;
              margin-bottom: 1.5rem;
              box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
          }
          #home h1 {
              font-size: 3rem;
              font-weight: 800;
              margin-bottom: 1rem;
          }
          .highlight-text {
              color: var(--primary-color-light);
          }
          #home p {
              font-size: 1.25rem;
              max-width: 600px;
              margin: 0 auto 2rem;
          }
          .social-links {
              display: flex;
              justify-content: center;
              gap: 1.5rem;
          }
          .social-link {
              display: flex;
              align-items: center;
              gap: 0.5rem;
              padding: 0.75rem 1.5rem;
              border-radius: 9999px;
              text-decoration: none;
              font-weight: 500;
              transition: background-color 0.3s, color 0.3s;
          }
          .social-link svg {
              width: 20px;
              height: 20px;
          }
          .btn-primary {
              background-color: var(--primary-color-light);
              color: #fff;
          }
          .btn-primary:hover {
              background-color: #4338ca;
          }
          .btn-secondary {
              background-color: var(--secondary-color-light);
              color: var(--text-color-light);
          }
          .btn-secondary:hover {
              background-color: var(--link-hover-light);
          }

          .project-title {
              font-size: 1.25rem;
              font-weight: 600;
              color: var(--primary-color-light);
          }
          .tech-stack {
              display: flex;
              flex-wrap: wrap;
              gap: 0.5rem;
              margin-top: 1rem;
          }
          .tech-badge {
              padding: 0.25rem 0.75rem;
              background-color: var(--secondary-color-light);
              border-radius: 9999px;
              font-size: 0.75rem;
              font-weight: 500;
              transition: background-color 0.3s;
          }

          .skill-group {
              display: flex;
              flex-wrap: wrap;
              gap: 0.75rem;
          }
          .skill-badge {
              padding: 0.5rem 1rem;
              background-color: var(--secondary-color-light);
              border-radius: 9999px;
              font-weight: 500;
              transition: transform 0.2s, background-color 0.3s;
          }
          .skill-badge:hover {
              transform: scale(1.05);
          }

          .contact-info-container {
              display: flex;
              flex-direction: column;
              gap: 1rem;
          }
          .contact-item {
              display: flex;
              align-items: center;
              gap: 0.75rem; /* Reduced gap */
              text-decoration: none;
              color: inherit;
              transition: color 0.3s;
          }
          .contact-item:hover .contact-text {
              color: var(--primary-color-light);
          }
          .contact-icon-wrapper {
              background-color: var(--primary-color-light);
              color: white;
              padding: 0.5rem; /* Smaller padding */
              border-radius: 50%;
              transition: background-color 0.3s;
          }
          .contact-item:hover .contact-icon-wrapper {
              background-color: #4338ca;
          }
          .contact-icon {
              width: 20px; /* Reduced icon size */
              height: 20px; /* Reduced icon size */
          }
          .contact-text {
              font-weight: 500;
              font-size: 0.9rem; /* Reduced text size */
          }
          
          footer {
              text-align: center;
              padding: 1.5rem 0;
              border-top: 1px solid var(--secondary-color-light);
              font-size: 0.875rem;
              color: #6b7280;
          }

          @media (min-width: 768px) {
              .nav-links {
                  display: flex;
                  align-items: center;
                  gap: 1rem;
              }
              .menu-toggle {
                  display: none;
              }
              #home h1 {
                  font-size: 4rem;
              }
              #home p {
                  font-size: 1.5rem;
              }
              .card-container.grid-md-2 {
                  grid-template-columns: repeat(2, 1fr);
              }
              .contact-text {
                font-size: 1rem; /* Adjust text size for desktop */
              }
          }
        `}
      </style>

      {/* Main App Component */}
      <div className="portfolio-app">
        {/* Navbar */}
        <header className="navbar">
          <div className="nav-content container">
            <button onClick={() => scrollToSection('home')} className="nav-logo">
              Srisudharsan B
            </button>
            <nav className="nav-links">
              {sections.map(section => (
                <a key={section.id} href={`#${section.id}`} onClick={(e) => { e.preventDefault(); scrollToSection(section.id); }} className="nav-link">
                  {section.name}
                </a>
              ))}
            </nav>
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="menu-toggle">
              {isDarkMode ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364 1.818-.866-.866M18 12h-2.25m1.818 6.364-.866-.866M12 21v-2.25m-6.364-1.818.866.866M3 12H5.25m-.866-6.364.866.866M12 18a6 6 0 1 1 0-12 6 6 0 0 1 0 12Z" /></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A10.533 10.533 0 0 1 12 21a9.754 9.754 0 0 1-4.787-1.391a9.754 9.754 0 0 1-4.14-5.597A10.533 10.533 0 0 1 3 12c0-2.887.973-5.584 2.658-7.734a.75.75 0 0 1 .581-.223A2.25 2.25 0 0 1 8.25 5.25v.75a4.5 4.5 0 0 0 4.5 4.5h.75a4.5 4.5 0 0 0 4.5-4.5V4.5c0-.987.962-1.782 1.95-1.758a.75.75 0 0 1 .565.342 9.754 9.754 0 0 1 4.14 5.597A10.533 10.533 0 0 1 21.752 15.002Z" /></svg>
              )}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="menu-toggle md:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
            </button>
          </div>
          <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
            {sections.map(section => (
              <a key={section.id} href={`#${section.id}`} onClick={(e) => { e.preventDefault(); scrollToSection(section.id); }} className="nav-link">
                {section.name}
              </a>
            ))}
          </div>
        </header>

        <main className="container">
          {/* Home Section */}
          <section id="home">
            <img src="https://placehold.co/150x150/E5E7EB/1F2937?text=SB" alt="Srisudharsan B" className="profile-img" />
            <h1>Hi, I'm <span className="highlight-text">Srisudharsan B</span></h1>
            <p>A passionate student and aspiring MERN stack developer with a knack for creating user-centric solutions.</p>
            <div className="social-links">
              <a href="https://linkedin.com/in/srisudharsan-b-5baa45259/" target="_blank" rel="noopener noreferrer" className="social-link btn-primary">
                <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.769s.784-1.769 1.75-1.769 1.75.79 1.75 1.769-.783 1.769-1.75 1.769zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.742 7 2.45v6.785z"/></svg>
                LinkedIn
              </a>
              <a href="https://github.com/SRISUDHARSAN-B" target="_blank" rel="noopener noreferrer" className="social-link btn-secondary">
                <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.809 1.309 3.497.997.107-.775.418-1.309.762-1.605-2.665-.304-5.467-1.334-5.467-5.931 0-1.311.465-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.046.138 3.003.404 2.292-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.771.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.8.576 4.767-1.589 8.205-6.085 8.205-11.385 0-6.627-5.373-12-12-12z"/></svg>
                GitHub
              </a>
            </div>
          </section>

          {/* Experience Section */}
          <section id="experience">
            <h2 className="section-title">Experience</h2>
            <div className="card-container">
              {experience.map((job, index) => (
                <div key={index} className="card">
                  <h3 className="project-title">{job.role}</h3>
                  <p>{job.company}</p>
                  <p>{job.duration}</p>
                  <ul>
                    {job.description.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects Section */}
          <section id="projects">
            <h2 className="section-title">Projects</h2>
            <div className="card-container grid-md-2">
              {projects.map((project, index) => (
                <div key={index} className="card">
                  <h3 className="project-title">{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tech-stack">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="tech-badge">{tech}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills">
            <h2 className="section-title">Skills & Certifications</h2>
            <div className="card-container">
              {Object.keys(skills).map((category, index) => (
                <div key={index} className="card">
                  <h3 className="project-title">{category.charAt(0).toUpperCase() + category.slice(1)}</h3>
                  <div className="skill-group">
                    {skills[category].map((skill, i) => (
                      <span key={i} className="skill-badge">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
              <div className="card">
                <h3 className="project-title">Certifications</h3>
                <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem' }}>
                  {certifications.map((cert, i) => (
                    <li key={i}>{cert}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact">
            <h2 className="section-title">Contact</h2>
            <div className="card" style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
              <p style={{ fontSize: '1.125rem', marginBottom: '2rem' }}>Let's connect and build something great together!</p>
              <div className="contact-info-container">
                <a href="mailto:btsrisudharsan@gmail.com" className="contact-item">
                  <div className="contact-icon-wrapper">
                    <svg className="contact-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.687a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" /></svg>
                  </div>
                  <span className="contact-text">btsrisudharsan@gmail.com</span>
                </a>
                <a href="tel:+916374676399" className="contact-item">
                  <div className="contact-icon-wrapper">
                    <svg className="contact-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.18.448l-1.47 1.956c-.347.46-.94.67-1.503.541-1.77-.42-3.415-1.173-4.908-2.666-1.492-1.493-2.245-3.138-2.666-4.908-.129-.563.08-1.156.54-1.503l1.956-1.47c.393-.278.558-.739.448-1.18l-1.106-4.423a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" /></svg>
                  </div>
                  <span className="contact-text">+91 6374676399</span>
                </a>
                <a href="https://linkedin.com/in/srisudharsan-b-5baa45259/" target="_blank" rel="noopener noreferrer" className="contact-item">
                  <div className="contact-icon-wrapper">
                    <svg className="contact-icon" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.769s.784-1.769 1.75-1.769 1.75.79 1.75 1.769-.783 1.769-1.75 1.769zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.742 7 2.45v6.785z"/></svg>
                  </div>
                  <span className="contact-text">linkedin.com/in/srisudharsan-b-5baa45259/</span>
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer>
          <p>&copy; 2024 Srisudharsan B. All rights reserved.</p>
          <p>Built with React and CSS</p>
        </footer>
      </div>
    </>
  );
};

export default App;
