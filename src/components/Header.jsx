import React, { useState, useEffect } from 'react';
import './Header.css';

export default function Header({ theme, toggleTheme, activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const navLinks = [
    { id: 'hero', name: '소개' },
    { id: 'about', name: '핵심역량' },
    { id: 'experience', name: '경력사항' },
    { id: 'projects', name: '프로젝트' },
    { id: 'education', name: '교육/학력' },
  ];

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <a href="#hero" className="logo" onClick={closeMenu}>
          하윤택<span className="logo-dot"></span>
        </a>

        <button 
          className={`menu-toggle ${isMenuOpen ? 'open' : ''}`} 
          onClick={toggleMenu}
          aria-label="메뉴 열기/닫기"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
              onClick={closeMenu}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <div 
            className={`theme-switch ${theme === 'dark' ? 'dark' : 'light'}`} 
            onClick={toggleTheme}
            role="button"
            tabIndex={0}
            aria-label="화면 모드 변경"
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { toggleTheme(); } }}
          >
            <div className="theme-switch-track">
              <div className="theme-icon sun">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
              </div>
              <div className="theme-icon moon">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
              </div>
              <div className="theme-switch-thumb"></div>
            </div>
          </div>
          
          <a 
            href="/resume_yuntaek.pdf" 
            download="이력서_하윤택.pdf" 
            className="header-download-btn"
          >
            이력서 받기
          </a>
        </div>
      </div>
    </header>
  );
}
