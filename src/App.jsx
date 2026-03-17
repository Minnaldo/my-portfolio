import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [visibleSections, setVisibleSections] = useState(new Set())
  const sectionRefs = useRef({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]))
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    )

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  const setRef = (id) => (el) => {
    sectionRefs.current[id] = el
  }

  const isVisible = (id) => visibleSections.has(id)

  const skillCategories = [
    {
      category: 'Language',
      items: [
        { name: 'Java', icon: '☕', color: '#f89820' },
        { name: 'Classic ASP', icon: '📄', color: '#68217a' },
      ],
    },
    {
      category: 'Backend / Framework',
      items: [
        { name: 'Spring Framework', icon: '🍃', color: '#6db33f' },
        { name: 'MyBatis', icon: '🗃️', color: '#d42029' },
        { name: 'Tomcat', icon: '🐱', color: '#f8dc75' },
      ],
    },
    {
      category: 'Database',
      items: [
        { name: 'MSSQL', icon: '🗄️', color: '#cc2927' },
        { name: 'MySQL', icon: '🐬', color: '#00758f' },
      ],
    },
    {
      category: 'Infra / Platform',
      items: [
        { name: 'Windows Server', icon: '🖥️', color: '#0078d4' },
        { name: 'GPU Server (H100)', icon: '⚡', color: '#76b900' },
        { name: 'Ollama', icon: '🦙', color: '#ffffff' },
      ],
    },
    {
      category: 'AI / LLM',
      items: [
        { name: 'RAG Architecture', icon: '🧠', color: '#a78bfa' },
        { name: 'Embedding', icon: '📐', color: '#60a5fa' },
        { name: 'gpt-oss:120B', icon: '🤖', color: '#10b981' },
      ],
    },
    {
      category: 'Tools',
      items: [
        { name: 'Git', icon: '📦', color: '#f05032' },
        { name: 'SVN', icon: '🔀', color: '#809cc9' },
      ],
    },
  ]

  const projects = [
    {
      title: '사내 AI(ChatGPT) LLM 인프라 구축',
      description:
        '폐쇄망 환경에서 사내 AI 활용을 가능하게 하는 LLM 인프라 및 서비스 구축. On-Premise GPU Server(H100)에 Ollama + gpt-oss:120B를 배포하고, RAG Architecture 기반의 사내 ChatGPT UI를 개발 중.',
      techStack: ['Ollama', 'RAG', 'Embedding', 'H100', 'Spring'],
    },
    {
      title: '결제·정산 시스템 개발',
      description:
        '컬쳐랜드 결제 및 정산 시스템 개발·운영. 안정적인 트랜잭션 처리와 정산 로직 구현을 통해 실서비스 환경에서의 신뢰성 있는 결제 플로우를 구축.',
      techStack: ['Spring', 'MyBatis', 'MSSQL', 'Tomcat'],
    },
    {
      title: '실서비스 운영 및 관리자 시스템',
      description:
        '실서비스 운영과 관리자 시스템 개발·운영. 사용자 관리, 데이터 모니터링, 서비스 운영에 필요한 백오피스 기능을 설계 및 구현.',
      techStack: ['Spring', 'MyBatis', 'MSSQL', 'Java'],
    },
  ]

  const experiences = [
    {
      company: '㈜ 한국문화진흥 [컬쳐랜드]',
      companyDesc: '문화상품권 발행 및 유통 플랫폼',
      period: '2023.04 - 현재',
      duration: '2년 9개월',
      type: '정규직',
      role: 'Backend Developer',
      projects: [
        {
          title: '사내 AI 환경 구축 (폐쇄망)',
          period: '2025.12 - 2026.01',
          description: [
            '폐쇄망 환경에서 사내 AI(ChatGPT) 활용을 가능하게 하는 LLM 인프라 설계 및 구축',
            'On-Premise GPU Server(H100)에 Ollama 기반 gpt-oss:120B 모델 배포 및 운영',
            'RAG(Retrieval-Augmented Generation) Architecture 설계로 사내 문서 기반 질의응답 시스템 구현',
            'Embedding 파이프라인 구축 및 사내 ChatGPT UI 개발',
          ],
          skills: ['Ollama', 'H100', 'RAG', 'Embedding', 'Spring Framework'],
        },
        {
          title: '결제·정산 시스템 개발·운영',
          period: '2024.01 - 2025.11',
          description: [
            '문화상품권 결제 및 정산 시스템의 백엔드 설계, 개발, 운영',
            '안정적인 트랜잭션 처리를 위한 결제 플로우 설계 및 예외 처리 로직 구현',
            '정산 배치 프로세스 개발 및 가맹점 정산 데이터 관리',
            '결제 관련 외부 연동 API 개발 및 유지보수',
          ],
          skills: ['Spring Framework', 'MyBatis', 'MSSQL', 'Tomcat'],
        },
        {
          title: '실서비스 운영 및 관리자 시스템 개발',
          period: '2023.04 - 2025.12',
          description: [
            '컬쳐랜드 실서비스 백엔드 시스템 운영 및 장애 대응',
            '관리자(백오피스) 시스템 설계 및 개발 — 사용자 관리, 데이터 모니터링, 통계 기능',
            '레거시 Classic ASP 코드 분석 및 Spring Framework 기반으로 점진적 전환',
            '서비스 안정성 향상을 위한 모니터링 및 로그 관리 체계 구축',
          ],
          skills: ['Spring Framework', 'MyBatis', 'MSSQL', 'Classic ASP', 'Windows Server'],
        },
      ],
    },
    {
      company: '㈜ 티로보틱스',
      companyDesc: '로봇 자동화 솔루션 기업',
      period: '2021.09 - 2022.09',
      duration: '1년',
      type: '정규직',
      role: 'Backend Developer',
      projects: [
        {
          title: '로봇 관제 시스템 백엔드 개발',
          period: '2021.09 - 2022.09',
          description: [
            '로봇 장비 상태 모니터링 및 관제 시스템의 백엔드 API 설계·개발',
            '장비 데이터 수집 및 실시간 상태 관리 로직 구현',
            '관리자용 웹 대시보드 백엔드 API 개발',
            'MySQL 기반 데이터 모델링 및 쿼리 최적화',
          ],
          skills: ['Java', 'Spring Framework', 'MyBatis', 'MySQL'],
        },
      ],
    },
    {
      company: '삼성 청년 SW 아카데미 (SSAFY) 2기',
      companyDesc: '삼성전자 주관 소프트웨어 역량 강화 프로그램',
      period: '2019.07 - 2020.06',
      duration: '1년',
      type: '교육',
      role: 'Software Trainee',
      projects: [
        {
          title: '프로젝트 광주',
          period: '2020.01 - 2020.05',
          description: [
            '4차 산업기술을 활용한 팀 프로젝트 수행',
            '삼성전자 주관 프로젝트 우수상 수상',
            'Java/Spring 기반 백엔드 시스템 설계 및 개발 담당',
          ],
          skills: ['Java', 'Spring', 'MySQL'],
        },
        {
          title: '앱 개발 챌린지',
          period: '2019.10 - 2020.05',
          description: [
            '삼성전자 주관 앱 개발 챌린지 참가 및 1등 수상',
            '기획부터 개발, 발표까지 전 과정 참여',
            '알고리즘 및 자료구조 역량 강화 교육 병행',
          ],
          skills: ['Java', 'Algorithm', 'Android'],
        },
      ],
    },
    {
      company: '경일게임아카데미',
      companyDesc: '게임 개발 교육 기관',
      period: '2016.12 - 2017.06',
      duration: '6개월',
      type: '교육',
      role: 'Trainee',
      projects: [
        {
          title: 'Unity 기반 게임 개발 교육',
          period: '2016.12 - 2017.06',
          description: [
            'Unity 엔진을 활용한 게임 개발 과정 수료',
            'C# 프로그래밍 및 게임 로직 설계 학습',
          ],
          skills: ['Unity', 'C#'],
        },
      ],
    },
    {
      company: '삼성 소프트웨어 멤버십',
      companyDesc: '삼성전자 주관 SW 인재 육성 프로그램',
      period: '2015.12 - 2016.12',
      duration: '1년',
      type: '활동',
      role: 'Member',
      projects: [
        {
          title: '스마트폰 무드등 — 특허 등록 & 해외 전시',
          period: '2016.01 - 2016.11',
          description: [
            '스마트폰 연동 IoT 무드등 하드웨어 및 소프트웨어 개발',
            '특허 등록 완료 (2016.11)',
            '상해 ICTS 2016 박람회 작품 전시 및 출품',
          ],
          skills: ['IoT', 'Embedded', 'Bluetooth'],
        },
        {
          title: 'IoT 스마트 스피커 — 인도네시아 국제 합작',
          period: '2016.06 - 2016.11',
          description: [
            '특허기술·창의아이템 해외 프로그램 참여',
            '인도네시아 대학생들과의 국제 합작 프로젝트 수행',
            'IoT 스마트 스피커 하드웨어 제작 및 소프트웨어 개발',
          ],
          skills: ['IoT', 'Embedded', 'C'],
        },
      ],
    },
  ]

  const certifications = [
    { name: 'OPIc (영어)', detail: 'IM2', date: '2019.03' },
    { name: 'GTQ 그래픽기술자격', detail: '1급', date: '2016.11' },
    { name: '스마트폰 무드등 특허', detail: '특허 등록', date: '2016.11' },
    { name: '정보처리기능사', detail: '자격증', date: '2016.01' },
  ]

  const awards = [
    { name: '프로젝트 광주 우수상', org: '삼성전자', date: '2020.05' },
    { name: '앱 개발 챌린지 1등', org: '삼성전자', date: '2020.05' },
    { name: '상해 ICTS 2016 박람회 전시', org: '상해 ICTS', date: '2016.11' },
    { name: '특허기술 해외 프로그램', org: '인도네시아 국제 합작', date: '2016.11' },
  ]

  const navItems = [
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'More', href: '#certifications' },
  ]

  const NOTION_LINK =
    'https://www.notion.so/Backend-Engineer-1-2edf94bb360380648eb9fbb21719d2e6'

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-inner">
          <a href="#hero" className="nav-logo">
            Cho Min<span className="dot">.</span>
          </a>
          <div className="nav-links">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" ref={setRef('hero')} className="hero-section">
        <div className="hero-bg-effects">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-grid" />
        </div>
        <div
          className={`hero-content ${isVisible('hero') ? 'fade-in-up' : ''}`}
        >
          <div className="hero-badge">Spring Framework Backend Developer</div>
          <h1 className="hero-title">
            안녕하세요,
            <br />
            <span className="gradient-text">조민</span>입니다.
          </h1>
          <p className="hero-subtitle">
            Spring Framework 기반의 4년차 백엔드 개발자입니다.
            <br />
            실서비스 운영과 결제·정산 시스템을 개발·운영해왔으며,
            <br />
            현재는 폐쇄망 환경의 LLM 인프라 구축에 집중하고 있습니다.
          </p>
          <div className="hero-corevalues">
            <span className="corevalue-item">불편함을 개선으로 연결</span>
            <span className="corevalue-divider">·</span>
            <span className="corevalue-item">사용자 입장에서 사고</span>
            <span className="corevalue-divider">·</span>
            <span className="corevalue-item">유지보수를 고려한 코드</span>
          </div>
          <div className="hero-buttons">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
            <a
              href={NOTION_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 4h16v16H4z" />
                <path d="M9 4v16" />
                <path d="M14 8l-5 8" />
              </svg>
              Notion 이력서
            </a>
          </div>
          <div className="hero-contact">
            <span>minnaldo6602@gmail.com</span>
            <span className="contact-divider">|</span>
            <span>조선대학교 컴퓨터공학부</span>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-arrow" />
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" ref={setRef('skills')} className="section">
        <div className="container">
          <div
            className={`section-header ${isVisible('skills') ? 'fade-in-up' : ''}`}
          >
            <span className="section-label">Skills</span>
            <h2 className="section-title">기술 스택</h2>
            <p className="section-desc">
              실무에서 활용해온 기술들입니다.
            </p>
          </div>
          <div className="skills-categories">
            {skillCategories.map((cat, catIdx) => (
              <div
                key={cat.category}
                className={`skill-category ${isVisible('skills') ? 'fade-in-up' : ''}`}
                style={{ animationDelay: `${catIdx * 0.1}s` }}
              >
                <h3 className="skill-category-title">{cat.category}</h3>
                <div className="skill-items">
                  {cat.items.map((skill) => (
                    <div key={skill.name} className="skill-card">
                      <div
                        className="skill-icon"
                        style={{
                          background: `${skill.color}18`,
                          borderColor: `${skill.color}30`,
                        }}
                      >
                        <span>{skill.icon}</span>
                      </div>
                      <span className="skill-name">{skill.name}</span>
                      <div
                        className="skill-glow"
                        style={{ background: skill.color }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" ref={setRef('projects')} className="section">
        <div className="container">
          <div
            className={`section-header ${isVisible('projects') ? 'fade-in-up' : ''}`}
          >
            <span className="section-label">Projects</span>
            <h2 className="section-title">프로젝트</h2>
            <p className="section-desc">
              주요 프로젝트 경험입니다.
            </p>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <a
                key={project.title}
                href={NOTION_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={`project-card ${isVisible('projects') ? 'fade-in-up' : ''}`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="project-card-top">
                  <div className="project-icon">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                    </svg>
                  </div>
                  <div className="project-link-icon">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </div>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tags">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="project-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" ref={setRef('experience')} className="section">
        <div className="container">
          <div
            className={`section-header ${isVisible('experience') ? 'fade-in-up' : ''}`}
          >
            <span className="section-label">Experience</span>
            <h2 className="section-title">경력</h2>
            <p className="section-desc">
              백엔드 개발자로서의 성장 여정입니다.
            </p>
          </div>
          <div className="exp-list">
            {experiences.map((exp, expIdx) => (
              <div
                key={exp.company}
                className={`exp-company-block ${isVisible('experience') ? 'fade-in-up' : ''}`}
                style={{ animationDelay: `${expIdx * 0.15}s` }}
              >
                {/* Company Header */}
                <div className="exp-company-header">
                  <div className="exp-company-left">
                    <h3 className="exp-company-name">{exp.company}</h3>
                    <span className="exp-company-desc">{exp.companyDesc}</span>
                  </div>
                  <div className="exp-company-right">
                    <span className="exp-company-period">{exp.period}</span>
                    <div className="exp-company-meta">
                      <span className="exp-company-duration">{exp.duration}</span>
                      <span className="exp-company-type">{exp.type}</span>
                    </div>
                  </div>
                </div>

                {/* Projects under this company */}
                <div className="exp-projects">
                  {exp.projects.map((proj, projIdx) => (
                    <div key={proj.title} className="exp-project">
                      <div className="exp-project-dot" />
                      <div className="exp-project-content">
                        <div className="exp-project-top">
                          <h4 className="exp-project-title">{proj.title}</h4>
                          <span className="exp-project-period">{proj.period}</span>
                        </div>
                        <ul className="exp-project-desc">
                          {proj.description.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                        <div className="exp-project-skills">
                          {proj.skills.map((skill) => (
                            <span key={skill} className="exp-skill-tag">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Awards Section */}
      <section
        id="certifications"
        ref={setRef('certifications')}
        className="section"
      >
        <div className="container">
          <div
            className={`section-header ${isVisible('certifications') ? 'fade-in-up' : ''}`}
          >
            <span className="section-label">Certifications & Awards</span>
            <h2 className="section-title">자격·수상</h2>
          </div>
          <div className="cert-awards-grid">
            <div
              className={`cert-block ${isVisible('certifications') ? 'fade-in-up' : ''}`}
            >
              <h3 className="cert-block-title">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 15l-2 5l1.5-3h1l1.5 3l-2-5z" />
                  <circle cx="12" cy="9" r="6" />
                </svg>
                자격·특허
              </h3>
              <div className="cert-list">
                {certifications.map((cert) => (
                  <div key={cert.name} className="cert-item">
                    <div className="cert-info">
                      <span className="cert-name">{cert.name}</span>
                      <span className="cert-detail">{cert.detail}</span>
                    </div>
                    <span className="cert-date">{cert.date}</span>
                  </div>
                ))}
              </div>
            </div>
            <div
              className={`cert-block ${isVisible('certifications') ? 'fade-in-up' : ''}`}
              style={{ animationDelay: '0.15s' }}
            >
              <h3 className="cert-block-title">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                수상
              </h3>
              <div className="cert-list">
                {awards.map((award) => (
                  <div key={award.name} className="cert-item">
                    <div className="cert-info">
                      <span className="cert-name">{award.name}</span>
                      <span className="cert-detail">{award.org}</span>
                    </div>
                    <span className="cert-date">{award.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div
            className={`education-block ${isVisible('certifications') ? 'fade-in-up' : ''}`}
            style={{ animationDelay: '0.3s' }}
          >
            <h3 className="cert-block-title">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5" />
              </svg>
              학력
            </h3>
            <div className="education-content">
              <span className="education-name">조선대학교 컴퓨터공학부</span>
              <span className="education-detail">
                2011.03 - 2017.08 | GPA 3.58 / 4.5
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <p className="footer-text">
              &copy; 2024 Cho Min. Built with React.
            </p>
            <div className="footer-links">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a href={NOTION_LINK} target="_blank" rel="noopener noreferrer">
                Notion
              </a>
              <a href="mailto:minnaldo6602@gmail.com">Email</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
