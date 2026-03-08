import {
  type Project,
  type Experience,
  type Skill,
  type TerminalCommand,
} from "./types";

export const PERSONAL = {
  name: "노정운",
  nameEn: "Jeongwoon Noh",
  title: "프론트엔드 리드 & AI 서비스 기획자",
  titleEn: "Frontend Lead & AI Service Planner",
  slogan: "호기심으로 설계하고, 기술로 증명합니다.",
  sloganEn: "Curiosity Coded, Integrity Proven.",
  bio: "인공지능 오케스트레이션과 로우레벨 엔지니어링 사이의 간극을 메우는 빌더.",
  bioEn:
    "A builder bridging the gap between AI orchestration and low-level engineering.",
  email: "jwoon2004@gmail.com",
  github: "https://github.com/wjddns0122",
  linkedin: "https://linkedin.com/in/jeongwoon",
};

export const ABOUT = {
  description: [
    "A&I 앱 개발 동아리 회장으로서 안드로이드, iOS, 백엔드, 디자인 파트를 아우르는 다학제적 팀을 리딩하고 있습니다.",
    "Kanana 429 대학생 앰버서더로서 기술적 가치를 전파하는 에반젤리스트로 활동하고 있습니다.",
  ],
  strengths: [
    {
      icon: "Users",
      title: "팀 리더십",
      description: "A&I 앱 개발 동아리 회장 — 다학제적 팀 운영",
    },
    {
      icon: "Megaphone",
      title: "에반젤리스트",
      description: "Kanana 429 대학생 앰버서더 — 기술적 가치 전파",
    },
    {
      icon: "Brain",
      title: "AI 오케스트레이션",
      description: "LangChain, STT 등 AI 파이프라인 설계 및 구현",
    },
    {
      icon: "Shield",
      title: "시스템 이해",
      description: "Assembly, 리버스 엔지니어링으로 근본 이해 추구",
    },
  ],
};

export const SKILLS: Skill[] = [
  {
    category: "Core Backend",
    items: [
      { name: "Java", level: 90 },
      { name: "Spring Boot", level: 85 },
      { name: "JPA", level: 80 },
      { name: "AWS", level: 75 },
    ],
  },
  {
    category: "AI & Data",
    items: [
      { name: "Python", level: 85 },
      { name: "TensorFlow", level: 70 },
      { name: "LangChain", level: 80 },
      { name: "STT", level: 75 },
    ],
  },
  {
    category: "System / Security",
    items: [
      { name: "Assembly (x86-64)", level: 65 },
      { name: "Reverse Engineering", level: 60 },
    ],
  },
  {
    category: "Cross-Platform",
    items: [
      { name: "Flutter", level: 85 },
      { name: "React", level: 80 },
      { name: "TypeScript", level: 80 },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "daylog",
    name: "@Daylog",
    role: "AI / FE / Firebase / 기획",
    description:
      "AI 사진 분석을 통해 일기를 작성하고 음악을 추천하는 서비스. AI API 연동 무결성 주도.",
    problem:
      "매일의 감정을 쉽게 기록하고 의미 있는 피드백을 제공할 방법이 필요하다.",
    solution:
      "AI 사진 분석 기반으로 자동 일기 작성, 감정에 맞는 음악 추천 파이프라인 구축.",
    impact:
      "AI API 연동 무결성을 확보하며 사용자의 일기 작성 허들을 대폭 낮춤.",
    tags: ["AI", "Firebase", "Flutter", "LangChain"],
    gradient: "from-violet-500 to-purple-600",
  },
  {
    id: "proov",
    name: "PROOV",
    role: "백엔드 리드",
    description:
      "프로젝트 기여도와 증명을 관리하는 서비스. 데이터 무결성과 확장성 있는 API 설계 주도.",
    problem:
      "팀 프로젝트에서 개인의 기여도를 객관적으로 증명할 수단이 부재하다.",
    solution:
      "Spring Boot + JPA 기반의 확장성 있는 API 설계, 기여도 데이터 무결성 확보.",
    impact: "체계적인 기여 추적 시스템으로 공정한 평가 문화 조성.",
    tags: ["Spring Boot", "JPA", "AWS", "Java"],
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: "kanana429",
    name: "Kanana 429",
    role: "앰버서더",
    description: "대학생 기술 커뮤니티 활성화 및 기술 에반젤리스트 활동.",
    problem:
      "대학생 사이에서 최신 기술의 실질적 가치를 전달할 창구가 부족하다.",
    solution: "앰버서더로서 기술 세미나, 워크숍 기획 및 진행.",
    impact: "기술 커뮤니티 활성화와 대학생 개발자 네트워크 확장.",
    tags: ["Community", "Evangelism", "Leadership"],
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    id: "fittim",
    name: "FITTIM",
    role: "기획 / 개발",
    description: "20대 타겟 쇼핑몰 서비스 기획 및 브랜딩 전략 수립.",
    problem: "20대 소비 패턴에 최적화된 쇼핑 경험이 부재하다.",
    solution: "타겟 분석 기반의 서비스 기획 및 차별화된 브랜딩 전략 수립.",
    impact: "MZ세대 맞춤형 쇼핑 플랫폼의 초기 비전과 전략 확립.",
    tags: ["Planning", "Branding", "UX"],
    gradient: "from-orange-500 to-rose-500",
  },
];

export const EXPERIENCES: Experience[] = [
  {
    title: "A&I 앱 개발 동아리 회장",
    organization: "A&I",
    period: "현재",
    description:
      "안드로이드, iOS, 백엔드, 디자인 파트를 아우르는 다학제적 팀 리딩. Flutter를 핵심 스택으로 채택, 동아리 프로젝트 전반 주도.",
    type: "leadership",
  },
  {
    title: "Kanana 429 대학생 앰버서더",
    organization: "Kanana 429",
    period: "현재",
    description:
      "기술적 가치를 전파하는 에반젤리스트 활동. 대학생 기술 커뮤니티 활성화 및 네트워크 확장.",
    type: "community",
  },
  {
    title: "PROOV 백엔드 리드",
    organization: "PROOV",
    period: "진행중",
    description:
      "Spring Boot + JPA 기반의 프로젝트 기여도 관리 서비스. 확장성 있는 API 설계와 데이터 무결성 확보 주도.",
    type: "project",
  },
  {
    title: "@Daylog AI/FE 개발",
    organization: "@Daylog",
    period: "진행중",
    description:
      "AI 사진 분석 기반 일기 작성 서비스. LangChain을 활용한 AI 오케스트레이션 및 Firebase 연동.",
    type: "project",
  },
];

export const TERMINAL_COMMANDS: TerminalCommand[] = [
  {
    command: "ssh jeongwoon@myapplication.dev",
    output: [
      "Connecting to myapplication.dev...",
      "Authentication successful.",
      "",
      "Welcome to Jeongwoon's Server",
      "============================",
      "System: Ubuntu 22.04 LTS | Last login: today",
      "",
      "Available commands:",
      "  ls --ai-orchestration    List AI agents in @Daylog",
      "  cat assembly_note.asm    View x86-64 assembly notes",
      "  whoami                   About the developer",
      "",
      "jeongwoon@myapplication:~$",
    ],
    delay: 50,
  },
  {
    command: "ls --ai-orchestration",
    output: [
      "📁 @Daylog AI Agent List",
      "========================",
      "",
      "drwxr-xr-x  photo_analyzer/      # AI 사진 분석 에이전트",
      "drwxr-xr-x  emotion_classifier/   # 감정 분류 모델",
      "drwxr-xr-x  music_recommender/    # 음악 추천 엔진",
      "drwxr-xr-x  diary_generator/      # 자동 일기 생성기",
      "-rw-r--r--  langchain_pipeline.py # LangChain 오케스트레이션",
      "-rw-r--r--  stt_processor.py      # Speech-to-Text 프로세서",
      "",
      "Total: 4 directories, 2 files",
      "",
      "jeongwoon@myapplication:~$",
    ],
    delay: 30,
  },
  {
    command: "cat assembly_note.asm",
    output: [
      "; x86-64 Assembly Note - Stack Frame Analysis",
      "; Author: Jeongwoon Noh",
      "; Purpose: Understanding function call conventions",
      "",
      "section .text",
      "global _start",
      "",
      "_start:",
      "    push    rbp                 ; Save base pointer",
      "    mov     rbp, rsp            ; Set new base pointer",
      "    sub     rsp, 32             ; Allocate local variables",
      "",
      "    ; Function prologue complete",
      "    ; Local vars: [rbp-8], [rbp-16], [rbp-24]",
      "",
      "    mov     rdi, msg            ; First argument",
      "    call    analyze_binary      ; Call analysis function",
      "",
      "    ; Understanding the stack helps me",
      "    ; build more secure applications.",
      "    ; -- Jeongwoon",
      "",
      "section .data",
      '    msg db "Reverse engineering is understanding.", 0',
      "",
      "jeongwoon@myapplication:~$",
    ],
    delay: 20,
  },
];

export const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Terminal", href: "#terminal" },
  { label: "Contact", href: "#contact" },
];
