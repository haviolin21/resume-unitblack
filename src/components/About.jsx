import React from 'react';
import './About.css';

export default function About() {
  const competencies = [
    {
      title: '운영 구조 개선 및 자동화',
      items: [
        '운영 병목 분석 및 프로세스 개선 경험',
        '자동화를 통한 운영 효율 및 비용 절감 경험',
        '운영 지표 및 대시보드 구축 경험',
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
        </svg>
      )
    },
    {
      title: '데이터 기반 문제 해결',
      items: [
        'SQL 기반 운영 데이터 분석 역량',
        '퍼널·코호트·LTV 분석 기반 서비스 개선 경험',
        'GA4·AppsFlyer·QuickSight·Looker Studio 활용 경험',
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10"/>
          <line x1="12" y1="20" x2="12" y2="4"/>
          <line x1="6" y1="20" x2="6" y2="14"/>
        </svg>
      )
    },
    {
      title: '플랫폼 운영 및 정책 기획',
      items: [
        '예약·정산·CS·결제·운영 정책 등 서비스 운영 경험',
        '운영 관점의 정책 수립 및 기능 개선 경험',
        'B2C·C2C·O2O 플랫폼 운영 경험',
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
          <polyline points="10 9 9 9 8 9"/>
        </svg>
      )
    },
    {
      title: '협업 및 커뮤니케이션',
      items: [
        '운영·개발·기획·CS 조직 간 협업 경험',
        '데이터 기반 커뮤니케이션 및 문제 해결 경험',
        '다양한 이해관계자 조율 및 실행 경험',
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      )
    }
  ];

  return (
    <section id="about" className="about section-padding">
      <div className="container">
        <div className="about-header reveal">
          <h2 className="h2 about-title">핵심 역량</h2>
          <p className="about-subtitle">7년간 축적된 비즈니스 운영 및 분석 역량입니다.</p>
        </div>

        <div className="competency-grid">
          {competencies.map((comp, idx) => (
            <div 
              key={idx} 
              className="glass-panel competency-card reveal"
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <div className="competency-icon-wrapper">
                {comp.icon}
              </div>
              <h3 className="competency-card-title">{comp.title}</h3>
              <ul className="competency-list">
                {comp.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="competency-item">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Motivation Letter Section */}
        <div className="motivation-section">
          <div className="about-header reveal">
            <h2 className="h2 about-title">지원 동기</h2>
          </div>
          
          <div className="glass-panel motivation-card reveal" style={{ transitionDelay: '0.1s' }}>
            <h3 className="motivation-title text-gradient">
              [복잡한 전문가 서비스를 IT로 혁신하는 방향에 공감했습니다]
            </h3>
            
            <div className="motivation-content">
              <p className="motivation-text">
                유닛블랙은 세무·회계·법무처럼 복잡한 전문가 서비스를 IT를 통해 더 쉽고 편리한 사용자 경험으로 바꾸고 있다는 점이 인상 깊었습니다. 특히 <span className="motivation-highlight">8년간 외부 투자 없이 실제 수익과 서비스 경쟁력을 기반으로 성장</span>해왔다는 점에서, 단순한 성장보다 지속 가능한 구조와 실행력을 중요하게 생각하는 회사라고 느꼈습니다.
              </p>
              <p className="motivation-text">
                김캐디에서 정산, 지급대행, 세금계산서 등 운영 업무를 경험하며 세무·회계 영역이 사업 운영 과정에서 얼마나 중요하면서도 복잡한 영역인지 직접 체감했습니다. 운영 실무를 수행할수록 이러한 영역을 더 구조적이고 효율적으로 개선하는 서비스에 관심이 커졌고, 유닛블랙의 방향성과도 잘 맞는다고 느꼈습니다.
              </p>
              <p className="motivation-text">
                그동안 다양한 플랫폼 환경에서 예약, 결제, 정산, CS, 운영 정책 등 서비스 운영 전반을 경험하며 운영 효율화와 자동화 프로젝트를 수행해왔습니다. <span className="motivation-highlight">유닛블랙에서도 데이터와 실행력을 기반으로 운영의 비효율을 구조적으로 해결</span>하고, 사용자 경험과 운영 효율을 함께 개선하는 데 기여하고 싶습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
