import React from 'react';
import './Hero.css';

export default function Hero() {
  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    window.dispatchEvent(new CustomEvent('show-toast', { 
      detail: { message: `${label} 클립보드에 복사되었습니다.` } 
    }));
  };

  const handleDownload = () => {
    window.dispatchEvent(new CustomEvent('show-toast', { 
      detail: { message: 'PDF 이력서 다운로드가 시작되었습니다.' } 
    }));
  };

  return (
    <section id="hero" className="hero">
      <div className="container hero-container animate-fade-in-up">
        <div className="hero-tagline">
          BizOps & Operations Expert
        </div>
        
        <h1 className="hero-title">
          안녕하세요, <br />
          <span>데이터와 실행력으로 <br />지속 가능한 운영 구조</span>를 만드는 <br />
          하윤택입니다.
        </h1>
        
        <p className="hero-description">
          위메프, 쿠팡, 중고나라, 김캐디 등 다양한 플랫폼 환경에서 예약·결제·정산·CS·운영 정책 전반을 경험하며, 운영 과정에서 발생하는 병목과 비효율을 데이터 기반으로 분석하고 운영 구조 개선으로 연결해왔습니다.
        </p>

        <div className="hero-info-grid">
          <div 
            className="hero-info-item" 
            onClick={() => handleCopy('010-4795-3330', '전화번호가')}
            title="클릭하여 전화번호 복사"
          >
            <span className="hero-info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </span>
            <span>010-4795-3330</span>
          </div>

          <div 
            className="hero-info-item" 
            onClick={() => handleCopy('yuntaek.ha@gmail.com', '이메일 주소가')}
            title="클릭하여 이메일 주소 복사"
          >
            <span className="hero-info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </span>
            <span>yuntaek.ha@gmail.com</span>
          </div>
        </div>

        <div className="hero-cta">
          <a 
            href="/resume_yuntaek.pdf" 
            download="이력서_하윤택.pdf" 
            className="glow-btn hero-cta-btn"
            onClick={handleDownload}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            PDF 이력서 다운로드
          </a>
          <a href="#about" className="hero-cta-secondary">
            핵심 역량 알아보기
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </a>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll Down</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>
      </div>
    </section>
  );
}

