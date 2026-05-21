import React, { useState } from 'react';
import './Projects.css';

export default function Projects() {
  const [activeTab, setActiveTab] = useState(0);

  const projects = [
    {
      title: '예약 담당자 IVR 자동화 프로젝트',
      company: '김캐디',
      period: '2025.07 ~ 2025.09',
      problem: '예약 담당자 미운영 시간대에는 전화 예약 대응이 불가능해 새벽 시간대 예약 누락, 운영 리스크, 인건비 비효율 문제가 발생하고 있었습니다.',
      executions: [
        '시간대별 예약 성공률 및 결제 데이터 분석',
        '예약 담당자 운영 구조를 IVR 기반 자동화 방식으로 전환 기획',
        '수락/거절 자동 응답 시나리오 설계 및 예외 케이스 개선',
        '파일럿 테스트 및 사용자 인터뷰를 통한 IVR 수용성 검증',
        '개발 협업 및 운영 반영, 성과 대시보드 구축'
      ],
      results: [
        '미운영 시간대 예약 성공률 50% → 70% 개선',
        '연간 약 2억 원 인건비를 월 200만 원 수준 IVR 비용으로 절감',
        '24시간 예약 대응 체계 구축',
        '전체 예약 증가 약 +5% 기여'
      ],
      contribution: '운영 리스크가 높은 예약 구조를 데이터 기반으로 분석하고, 사람 중심 운영을 시스템 중심 운영 구조로 전환하여 비용 절감과 운영 효율 개선을 동시에 달성했습니다.'
    },
    {
      title: '중고나라 페이 결제액 2.4배 성장 프로젝트',
      company: '중고나라',
      period: '2023.04 ~ 2023.12',
      problem: '결제액 성장 정체 문제 해결을 위해 사용자 행동 데이터를 분석한 결과, 결제 퍼널 내 높은 이탈률과 핵심 사용자 관리 부재가 주요 원인임을 확인했습니다.',
      executions: [
        'SQL 기반 결제 퍼널 및 사용자 행동 데이터 분석',
        '채팅 단계 이탈 원인 분석 및 개선 기능 기획',
        '‘카페 채팅 앱 유도’ 기능 도입으로 판매자 앱 유입 개선',
        '거래액·거래횟수·응답률 기반 상위 판/구매자 세그먼트 관리',
        '수수료 감면 기반 이벤트(중요일) 기획 및 효율 분석',
        '운영 지표 및 결제 성과 대시보드 구축'
      ],
      results: [
        '결제액 2.4배 상승',
        '2023년 최고 결제액 달성',
        '상위 판/구매자 거래액 약 20% 상승',
        '신규 회원 유입 및 이탈 회원 복귀 증가',
        '결제제휴사업팀 KPI 목표 달성'
      ],
      contribution: '결제 퍼널 분석을 기반으로 이탈 구간을 개선하고, 핵심 사용자 세그먼트 관리 및 데이터 기반 이벤트 운영을 통해 결제 성과 성장에 기여했습니다.'
    },
    {
      title: '중고나라 카페–앱 연동 프로젝트',
      company: '중고나라',
      period: '2022.03 ~ 2022.12',
      problem: '중고나라 앱 활성화 및 MAU 성장을 위해 회원 수와 상품 등록 수 확대가 필요한 상황이었습니다. 특히 1,900만 회원 규모의 네이버 카페 사용자를 앱으로 유입시키는 전략이 중요하다고 판단했습니다.',
      executions: [
        '카페 ↔ 앱 연동 구조 및 운영 프로세스 기획',
        'SQL 기반 회원 활동 및 LTV 분석',
        '연동 신청 프로세스 자동화 및 신청 페이지 기획',
        '스타벅스 리워드 기반 연동 이벤트 기획 및 실행',
        '상품 등록 단계별 리워드 이벤트 및 게임형 참여 구조 설계',
        '연동 회원·상품 등록·결제 전환 지표 모니터링 및 분석'
      ],
      results: [
        '회원 수 1.6배 증가',
        '상품 등록 수 2배 증가',
        '연동 회원 활동 지표 일반 회원 대비 약 20% 높게 발생',
        '연동 회원 상품 수가 전체 앱 상품의 약 60% 차지',
        '연동 회원 일평균 상품 등록 수 5,500건 → 10,400건 증가'
      ],
      contribution: '카페 사용자의 앱 유입 구조를 설계하고, 데이터 기반 이벤트 및 운영 자동화를 통해 회원 성장과 상품 활성화를 동시에 이끌며 플랫폼 성장에 기여했습니다.'
    }
  ];

  return (
    <section id="projects" className="projects section-padding">
      <div className="container">
        <div className="projects-header animate-fade-in-up">
          <h2 className="h2 title-main">핵심 프로젝트</h2>
          <p className="about-subtitle">가장 성과를 낸 대표적인 프로젝트들입니다.</p>
        </div>

        {/* Tab Buttons */}
        <div className="project-tabs">
          {projects.map((proj, idx) => (
            <button
              key={idx}
              className={`project-tab-btn ${activeTab === idx ? 'active' : ''}`}
              onClick={() => setActiveTab(idx)}
            >
              {proj.title.split(' 프로젝트')[0]}
            </button>
          ))}
        </div>

        {/* Active Project Details */}
        <div className="glass-panel project-detail-container">
          <div className="project-meta">
            <div className="project-title-area">
              <span className="project-company-badge">{projects[activeTab].company}</span>
              <h3 className="project-title">{projects[activeTab].title}</h3>
            </div>
            <div className="project-period">{projects[activeTab].period}</div>
          </div>

          <div className="project-structure">
            {/* Problem Definition */}
            <div className="structure-section">
              <div className="structure-label-container">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="#ff5252" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                <span className="structure-label label-problem">Problem</span>
              </div>
              <div className="structure-body">
                <div className="problem-box">
                  {projects[activeTab].problem}
                </div>
              </div>
            </div>

            {/* Executions */}
            <div className="structure-section">
              <div className="structure-label-container">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="#2196f3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 11.08 22 12 12 12 12 2 22 2 22 9"/><polyline points="22 4 12 12 2 4"/><path d="M2 17h20"/></svg>
                <span className="structure-label label-execution">Execution</span>
              </div>
              <div className="structure-body">
                <ul className="execution-list">
                  {projects[activeTab].executions.map((exe, exeIdx) => (
                    <li key={exeIdx}>{exe}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Results */}
            <div className="structure-section">
              <div className="structure-label-container">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
                <span className="structure-label label-result">Result</span>
              </div>
              <div className="structure-body">
                <div className="result-box">
                  <ul className="result-list">
                    {projects[activeTab].results.map((res, resIdx) => (
                      <li key={resIdx}>{res}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Key Contribution Callout */}
          <div className="contribution-callout">
            <div className="contribution-label">Key Contribution</div>
            <p className="contribution-text">
              {projects[activeTab].contribution}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
