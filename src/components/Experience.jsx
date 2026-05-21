import React from 'react';
import './Experience.css';

export default function Experience() {
  const experiences = [
    {
      company: '김캐디',
      role: '리드 (운영팀)',
      period: '2025.06 – 2026.02 (9개월)',
      duties: [
        '운영 데이터 및 VOC 분석 기반 서비스 개선 과제 정의',
        '예약·정산·CS 프로세스 병목 분석 및 자동화 과제 발굴',
        '개발 조직 협업 기반 운영 시스템 및 기능 개선 기획',
        '운영 지표 및 품질 기준 설계, 대시보드 기반 모니터링 체계 구축',
        '고객센터 정책 수립 및 상담 채널 구조 설계·운영',
        '정산·지급대행·세금계산서 등 백오피스 운영 업무 수행 및 프로세스 개선'
      ],
      achievements: [
        'IVR 기반 예약 자동화 프로젝트를 직접 기획 및 도입하여 연간 약 2억 원 수준의 비용 절감 및 24시간 예약 대응 체계 구축',
        '운영 정책·프로세스 개선 과제를 직접 정의하고 유관 부서와 협업하여 기획–개발–적용 전 과정 리드',
        '운영 데이터 및 VOC 분석 기반 서비스 개선 요청 정의 및 개발 반영 → 고객 불편 감소 및 대응 속도 개선',
        '반복 업무 자동화 및 프로세스 개선을 통해 콜 CS 응대율 평균 10% → 80% 수준으로 개선',
        '데이터 기반 모니터링 체계 구축을 통해 서비스 품질 관리 및 이슈 대응 효율 향상'
      ],
      tools: ['SuperSet', 'Redshift', '채널톡', '센터플로우', '스프레드시트']
    },
    {
      company: '중고나라',
      role: '매니저 (결제제휴사업팀)',
      period: '2022.03 – 2024.04 (2년 2개월)',
      duties: [
        'SQL 기반 결제·사용자 데이터 추출 및 주요 지표 분석 리포트 작성',
        '결제 지표 대시보드 구축 및 모니터링 체계 운영',
        '중고나라 페이 서비스 및 결제 프로세스 관리',
        '결제 이벤트 기획 및 성과 분석',
        '결제 퍼널 및 사용자 행동 분석 기반 전환 개선 과제 도출',
        '운영 정책 및 이상 거래 모니터링 프로세스 개선'
      ],
      achievements: [
        '결제 퍼널(탐색–채팅–결제 단계) 및 핵심 사용자 세그먼트 분석 기반 전환 개선 프로젝트 수행 → 중고나라 페이 결제액 2.4배 성장 및 23년 최고 결제액 달성',
        '카페–앱 채팅 유도 기능 개선을 통해 중고나라 페이 결제 규모 성장에 기여 (23년 4월 대비 11월 기준 약 22배 성장)',
        '카페–앱 연동 프로젝트를 통해 NRU 1.6배 증가 및 상품 등록 수 2배 증가 → 22년 상품 등록 KPI 140% 초과 달성',
        '사기 채팅 키워드 탐지 정책 적용을 통해 사기 피해 건 수 60% 감소',
        '결제 모니터링 프로세스 개선 및 자동화 기능 고도화를 통해 대응 효율 및 모니터링 안정성 향상'
      ],
      tools: ['Looker Studio', 'QuickSight', 'MySQL', 'PostgreSQL', 'Redshift', 'AppsFlyer', 'Airbridge', 'GA4']
    },
    {
      company: '브랜즈컴퍼니(주) (전.스카이랩(주))',
      role: '팀장 (마케팅기획)',
      period: '2021.05 – 2022.01 (9개월)',
      duties: [
        '쿠팡 로켓배송 채널 운영 총괄 및 판매 프로세스 관리',
        '판매 데이터 분석 기반 발주·재고 운영 전략 수립',
        '상품 기획 및 판매 상품 라인업 확대',
        '매출 및 판매 데이터 분석·리포트 작성',
        '재고 흐름 및 물류 운영 현황 모니터링'
      ],
      achievements: [
        '쿠팡 로켓배송 채널 운영 최적화를 통해 월 평균 10% 이상 매출 성장',
        '판매 데이터 기반 발주 전략 개선을 통해 재고 안정화 및 품절·과재고 리스크 감소',
        '판매 상품 라인업 확장을 통해 매출 볼륨 확대 및 상품 수 37% 증가',
        '데이터 기반 재고·판매 흐름 관리를 통해 안정적인 물류 대응 체계 유지',
        '판매 데이터 분석 기반 상품 운영 전략 고도화를 통해 채널 운영 효율 개선'
      ],
      tools: ['쿠팡 로켓배송', '발주/재고 관리 시스템', 'Excel']
    },
    {
      company: '쿠팡(주)',
      role: 'L4 (Pricing Operation)',
      period: '2020.04 – 2020.08 (5개월)',
      duties: [
        '리테일 프라이싱 채널 운영 및 가격 정책 관리',
        '카테고리별 가격 정책 설정·운영 및 예외 케이스 관리',
        '가격 이슈 분석 및 유관 부서 협업 기반 개선 과제 도출',
        'BM·Pricing Tech 조직과 협업하여 운영 정책 및 프로세스 개선',
        'SQL 기반 운영 데이터 추출 및 가격 정책 모니터링 지원'
      ],
      achievements: [
        'KF·덴탈 마스크 가격 운영 정책 및 예외 대응 프로세스를 구축하여 안정적인 가격 관리 체계 운영',
        '가격 비교 예외 케이스 대응 및 정책 개선을 통해 예외율 감소 및 가격 비교 로직 안정화',
        '블랙셀러·화이트셀러 대응 기준 정립 및 가격 비교 예외 프로세스 개선',
        'SQL 기반 데이터 추출 및 분석을 통해 RBI팀 업무 처리 효율 개선'
      ],
      tools: ['Pricing Tech Platform', 'SQL', '가격 모니터링 시스템']
    },
    {
      company: '위메프',
      role: '사원 (판촉운영팀)',
      period: '2017.12 – 2020.03 (2년 4개월)',
      duties: [
        '식품 카테고리 가격 비교 판촉 운영 및 거래액·마진 관리',
        '판매 데이터 분석 기반 판촉 상품 선정 및 노출 전략 운영',
        '식품 카테고리 매출 데이터 분석 및 리포트 작성',
        '매출 상위 SKU 중심 판매 전략 수립 및 판촉 ROI 분석',
        '가격 비교 및 경쟁사 모니터링 기반 운영 전략 지원'
      ],
      achievements: [
        '거래액 상위 20% TOP SKU 중심 판촉 전략 운영을 통해 판촉 효율 및 매출 성과 개선',
        '가격 비교 원부 프로젝트를 수행하여 사이트 내 가격 비교 기능 구축',
        '데이터 기반 가격 비교 판촉 운영을 통해 식품 카테고리 1위 및 GMV·CM 목표 달성',
        '판매 데이터 분석 기반 상품 운영 전략 최적화를 통해 판촉 효율 및 수익성 개선'
      ],
      tools: ['위메프 백오피스', '가격비교시스템', 'Excel']
    }
  ];

  return (
    <section id="experience" className="experience section-padding">
      <div className="container">
        <div className="experience-header reveal">
          <h2 className="h2 experience-title">경력 사항</h2>
          <div className="experience-total-badge">총 경력 7년</div>
        </div>

        <div className="timeline">
          {experiences.map((exp, idx) => (
            <div key={idx} className="timeline-item reveal" style={{ transitionDelay: `${idx * 0.1}s` }}>
              <div className="timeline-node"></div>
              <div className="glass-panel timeline-content">
                <div className="timeline-info">
                  <div>
                    <h3 className="company-name">{exp.company}</h3>
                    <div className="role-title">{exp.role}</div>
                  </div>
                  <div className="work-period">{exp.period}</div>
                </div>

                <div className="timeline-section-title">주요 업무</div>
                <ul className="work-list">
                  {exp.duties.map((duty, dutyIdx) => (
                    <li key={dutyIdx}>{duty}</li>
                  ))}
                </ul>

                <div className="timeline-section-title">주요 성과</div>
                <ul className="achievement-list">
                  {exp.achievements.map((ach, achIdx) => (
                    <li key={achIdx}>{ach}</li>
                  ))}
                </ul>

                <div className="tools-section">
                  <div className="tools-title">Used Tools & Tech</div>
                  <div className="tools-container">
                    {exp.tools.map((tool, toolIdx) => (
                      <span key={toolIdx} className="badge badge-primary">{tool}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
