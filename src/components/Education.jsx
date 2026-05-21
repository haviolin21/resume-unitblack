import React from 'react';
import './Education.css';

export default function Education() {
  const trainingPrograms = [
    {
      institution: '코드스테이츠 (Code States)',
      program: 'Software engineering / JavaScript Full-Stack 과정',
      period: '2020.12 ~ 2021.04',
      details: [
        'React, Node.js, MySQL 기반 웹 서비스 구조 및 개발 프로세스 학습',
        'DB Schema 설계 및 Git 기반 협업 경험',
        '프로젝트 기반 서비스 개발 및 개발 협업 방식 경험',
        '운영 자동화 및 서비스 구조에 대한 기술 이해도 확보'
      ]
    },
    {
      institution: 'Codeit;',
      program: '빅데이터 분석 / Python 데이터 분석 과정',
      period: '2025.02 ~ 2025.03',
      details: [
        'Python 및 Pandas 기반 데이터 전처리 및 데이터 분석 실습',
        '데이터 시각화 및 분석 리포트 작성 경험',
        '데이터 기반 가설 설정 및 문제 해결 방식 학습'
      ]
    }
  ];

  return (
    <section id="education" className="education section-padding">
      <div className="container">
        <div className="education-header reveal">
          <h2 className="h2 education-title">교육 및 학력</h2>
          <p className="about-subtitle">지속적인 성장을 위한 학습 여정입니다.</p>
        </div>

        <div className="education-grid">
          {/* Academic Background Card */}
          <div className="glass-panel edu-card school-details reveal">
            <div>
              <span className="edu-type-label edu-type-school">학력 (Academic)</span>
              <h3 className="edu-institution">상명대학교 (천안)</h3>
              <div className="edu-program">금융경영학과 학사</div>
              <div className="edu-period">2010.03 ~ 2016.08</div>
            </div>
            
            <div style={{ marginTop: '24px' }}>
              <div className="edu-curriculum-title">핵심 학습 내용</div>
              <ul className="edu-list">
                <li className="edu-item">재무분석, 금융 통계, 경영 전략 수립 학습</li>
                <li className="edu-item">비즈니스 데이터 흐름 및 효율적인 리소스 관리 기초 습득</li>
                <li className="edu-item">수치적 데이터 기반 의사결정 체계 이해</li>
              </ul>
            </div>
          </div>

          {/* Technical Training Card */}
          <div className="glass-panel edu-card reveal" style={{ transitionDelay: '0.15s' }}>
            <span className="edu-type-label edu-type-training">교육 (Training)</span>
            
            {trainingPrograms.map((prog, idx) => (
              <div key={idx} style={{ marginBottom: idx === 0 ? '32px' : '0' }}>
                <h3 className="edu-institution" style={{ fontSize: '1.3rem' }}>{prog.institution}</h3>
                <div className="edu-program" style={{ fontSize: '1rem', marginBottom: '4px' }}>{prog.program}</div>
                <div className="edu-period" style={{ marginBottom: '12px' }}>{prog.period}</div>
                
                <ul className="edu-list">
                  {prog.details.map((detail, dIdx) => (
                    <li key={dIdx} className="edu-item">{detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
