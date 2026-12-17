import { useState } from 'react';
import '../styles/Project.css';

function Project() {
  // Tracks which popup is open: "", "brgy", or "petshop"
  const [openProject, setOpenProject] = useState('');

  // Tracks the big preview image inside the popup
  const [bigImage, setBigImage] = useState('/assets/brgy-1.png');

  function openBrgyPopup() {
    setBigImage('/assets/brgy-1.png');
    setOpenProject('brgy');
  }

  function openPetShopPopup() {
    setBigImage('/assets/petshop-1.png');
    setOpenProject('petshop');
  }

  function closePopup() {
    setOpenProject('');
  }

  return (
    <main className="projects-page">
      <div className="projects-container">
        <p className="projects-label">PROJECTS</p>
        <h1 className="projects-title">Featured Projects</h1>

        {/* Project Cards Row */}
        <div className="projects-grid">
          {/* Card 1: BrgyXpress */}
          <div className="project-card" onClick={openBrgyPopup}>
            <h2 className="project-card-title">BrgyXpress</h2>

            <img
              src="/assets/brgy-1.png"
              alt="BrgyXpress preview"
              className="project-card-image"
            />

            <div className="project-card-body">
              <h3 className="project-subtitle">
                Barangay Cararayan Online Document Request System
              </h3>
              <p className="project-description">
                Designed and developed a secure, user-friendly web application to
                modernize barangay services.
              </p>

              <div className="project-card-footer">
                <span className="view-details-link">View Details &rarr;</span>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="github-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Card 2: Pet Shop Management System */}
          <div className="project-card" onClick={openPetShopPopup}>
            <h2 className="project-card-title">Pet Shop Management System</h2>

            <div className="project-card-image empty-preview"></div>

            <div className="project-card-body">
              <div className="project-card-footer">
                <span className="view-details-link">View Details &rarr;</span>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="github-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Popup Overview for BrgyXpress (Second Photo) */}
      {openProject === 'brgy' && (
        <div className="modal-overlay" onClick={closePopup}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={closePopup}>
              ✕
            </button>

            {/* Big Preview Image */}
            <img
              src={bigImage}
              alt="Selected project screen"
              className="modal-big-image"
            />

            <h2 className="modal-title">
              Barangay Cararayan Online Document Request System
            </h2>
            <p className="modal-description">
              Designed and developed a secure, user-friendly web application to
              modernize barangay services.
            </p>

            {/* 10 Screenshot Thumbnails */}
            <div className="thumbnails-header">
              <span className="thumbnails-title">
                Screenshots and Views (10 Screens)
              </span>
              <span className="thumbnails-hint">
                Click any thumbnail to preview it above
              </span>
            </div>

            <div className="thumbnails-row">
              <img
                src="/assets/brgy-1.png"
                alt="Screen 1"
                className={bigImage === '/assets/brgy-1.png' ? 'thumb active-thumb' : 'thumb'}
                onClick={() => setBigImage('/assets/brgy-1.png')}
              />
              <img
                src="/assets/brgy-2.png"
                alt="Screen 2"
                className={bigImage === '/assets/brgy-2.png' ? 'thumb active-thumb' : 'thumb'}
                onClick={() => setBigImage('/assets/brgy-2.png')}
              />
              <img
                src="/assets/brgy-3.png"
                alt="Screen 3"
                className={bigImage === '/assets/brgy-3.png' ? 'thumb active-thumb' : 'thumb'}
                onClick={() => setBigImage('/assets/brgy-3.png')}
              />
              <img
                src="/assets/brgy-4.png"
                alt="Screen 4"
                className={bigImage === '/assets/brgy-4.png' ? 'thumb active-thumb' : 'thumb'}
                onClick={() => setBigImage('/assets/brgy-4.png')}
              />
              <img
                src="/assets/brgy-5.png"
                alt="Screen 5"
                className={bigImage === '/assets/brgy-5.png' ? 'thumb active-thumb' : 'thumb'}
                onClick={() => setBigImage('/assets/brgy-5.png')}
              />
              <img
                src="/assets/brgy-6.png"
                alt="Screen 6"
                className={bigImage === '/assets/brgy-6.png' ? 'thumb active-thumb' : 'thumb'}
                onClick={() => setBigImage('/assets/brgy-6.png')}
              />
              <img
                src="/assets/brgy-7.png"
                alt="Screen 7"
                className={bigImage === '/assets/brgy-7.png' ? 'thumb active-thumb' : 'thumb'}
                onClick={() => setBigImage('/assets/brgy-7.png')}
              />
              <img
                src="/assets/brgy-8.png"
                alt="Screen 8"
                className={bigImage === '/assets/brgy-8.png' ? 'thumb active-thumb' : 'thumb'}
                onClick={() => setBigImage('/assets/brgy-8.png')}
              />
              <img
                src="/assets/brgy-9.png"
                alt="Screen 9"
                className={bigImage === '/assets/brgy-9.png' ? 'thumb active-thumb' : 'thumb'}
                onClick={() => setBigImage('/assets/brgy-9.png')}
              />
              <img
                src="/assets/brgy-10.png"
                alt="Screen 10"
                className={bigImage === '/assets/brgy-10.png' ? 'thumb active-thumb' : 'thumb'}
                onClick={() => setBigImage('/assets/brgy-10.png')}
              />
            </div>

            {/* Key Highlights and Features */}
            <h3 className="highlights-title">Key Highlights and Features</h3>
            <div className="highlights-grid">
              <div className="highlight-item">
                <span className="highlight-check">✓</span>
                <span>Responsive dark and light mode corporate authentication portal</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-check">✓</span>
                <span>Responsive dark and light mode corporate authentication portal</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-check">✓</span>
                <span>Responsive dark and light mode corporate authentication portal</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-check">✓</span>
                <span>Responsive dark and light mode corporate authentication portal</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Popup Overview for Pet Shop */}
      {openProject === 'petshop' && (
        <div className="modal-overlay" onClick={closePopup}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={closePopup}>
              ✕
            </button>
            <h2 className="modal-title">Pet Shop Management System</h2>
            <p className="modal-description">
              Add your Pet Shop description, screenshots, and highlights here.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

export default Project;
