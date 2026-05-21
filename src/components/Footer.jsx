import React from 'react';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleCopy = (e, text, label) => {
    e.preventDefault();
    navigator.clipboard.writeText(text);
    window.dispatchEvent(new CustomEvent('show-toast', { 
      detail: { message: `${label} 클립보드에 복사되었습니다.` } 
    }));
  };

  return (
    <footer id="contact" className="footer">
      <button 
        className="back-to-top" 
        onClick={scrollToTop}
        aria-label="맨 위로 가기"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
      </button>

      <div className="container footer-container">
        <div className="footer-logo">하윤택</div>
        
        <div className="footer-message">
          "데이터와 실행력으로 유닛블랙의 비즈니스 운영 혁신에 기여하겠습니다."
        </div>

        <div className="footer-contacts">
          <a 
            href="tel:010-4795-3330" 
            className="footer-contact-link"
            onClick={(e) => handleCopy(e, '010-4795-3330', '전화번호가')}
            title="클릭하여 전화번호 복사"
          >
            <span className="footer-contact-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </span>
            010-4795-3330
          </a>
          <a 
            href="mailto:yuntaek.ha@gmail.com" 
            className="footer-contact-link"
            onClick={(e) => handleCopy(e, 'yuntaek.ha@gmail.com', '이메일 주소가')}
            title="클릭하여 이메일 주소 복사"
          >
            <span className="footer-contact-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </span>
            yuntaek.ha@gmail.com
          </a>
          <a href="https://github.com/haviolin21/resume-unitblack" target="_blank" rel="noopener noreferrer" className="footer-contact-link">
            <span className="footer-contact-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
            </span>
            GitHub Repository
          </a>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-copyright">
          © {new Date().getFullYear()} Ha Yun Taek. All Rights Reserved. Built with React & Vanilla CSS.
        </div>
      </div>
    </footer>
  );
}
