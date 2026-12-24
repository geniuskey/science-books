/* 생성 파일 — course.json을 고치고 python3 tools/build.py 를 실행하세요. */
SB.registerCourse({
 "id": "general-physics",
 "title": "일반물리학",
 "en": "General Physics",
 "field": "physics",
 "level": "대학 1학년 · 일반물리학 I·II",
 "status": "published",
 "description": "운동과 힘, 에너지와 운동량, 회전, 진동과 파동, 열, 전기와 자기, 빛, 상대성까지 — 미적분 기반 대학 1학년 일반물리 전 과정을 끌고, 던지고, 부딪쳐 보며 익히는 인터랙티브 교과서.",
 "accent": {
  "light": "#2f6fe0",
  "dark": "#6b9bff",
  "light2": "#d9480f",
  "dark2": "#ff8a4c"
 },
 "mark": "<circle cx=\"16\" cy=\"16\" r=\"3\" fill=\"#fff\"/><ellipse cx=\"16\" cy=\"16\" rx=\"10\" ry=\"4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/><ellipse cx=\"16\" cy=\"16\" rx=\"10\" ry=\"4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" transform=\"rotate(60 16 16)\"/><ellipse cx=\"16\" cy=\"16\" rx=\"10\" ry=\"4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" transform=\"rotate(-60 16 16)\"/>",
 "parts": [
  {
   "title": "제1부 운동과 힘",
   "semester": 1,
   "chapters": [
    {
     "slug": "units-vectors",
     "num": "01",
     "title": "측정, 단위, 벡터",
     "en": "Units, Measurement, and Vectors",
     "desc": "SI 단위와 차원 분석, 어림, 유효숫자, 벡터의 성분·덧셈·스칼라곱·벡터곱.",
     "tags": [
      "기초",
      "벡터"
     ]
    },
    {
     "slug": "straight-line-motion",
     "num": "02",
     "title": "직선 운동",
     "en": "Motion Along a Straight Line",
     "desc": "변위·속도·가속도, x–t·v–t·a–t 그래프, 등가속도 운동, 자유 낙하, 미적분으로 본 운동.",
     "tags": [
      "운동학",
      "그래프"
     ]
    },
    {
     "slug": "motion-2d",
     "num": "03",
     "title": "평면 운동",
     "en": "Motion in Two and Three Dimensions",
     "desc": "위치·속도·가속도 벡터, 포물선 운동, 등속 원운동과 구심 가속도, 상대 속도.",
     "tags": [
      "포물선",
      "원운동"
     ]
    },
    {
     "slug": "newtons-laws",
     "num": "04",
     "title": "뉴턴의 운동 법칙",
     "en": "Newton's Laws of Motion",
     "desc": "힘과 상호작용, 관성, F = ma, 작용–반작용, 질량과 무게, 자유 물체도.",
     "tags": [
      "힘",
      "자유 물체도"
     ]
    },
    {
     "slug": "applying-newton",
     "num": "05",
     "title": "뉴턴 법칙의 응용",
     "en": "Applying Newton's Laws",
     "desc": "평형과 가속 운동, 경사면, 도르래·연결된 물체, 마찰력, 공기 저항과 종단 속도, 원운동의 동역학.",
     "tags": [
      "마찰",
      "경사면"
     ]
    }
   ]
  },
  {
   "title": "제2부 에너지와 운동량",
   "semester": 1,
   "chapters": [
    {
     "slug": "work-energy",
     "num": "06",
     "title": "일과 운동 에너지",
     "en": "Work and Kinetic Energy",
     "desc": "일의 정의, 일–에너지 정리, 변하는 힘이 하는 일, 용수철, 일률.",
     "tags": [
      "일",
      "에너지"
     ]
    },
    {
     "slug": "energy-conservation",
     "num": "07",
     "title": "퍼텐셜 에너지와 에너지 보존",
     "en": "Potential Energy and Energy Conservation",
     "desc": "중력·탄성 퍼텐셜 에너지, 보존력과 비보존력, 에너지 그래프와 평형, 역학적 에너지 보존.",
     "tags": [
      "보존",
      "퍼텐셜"
     ]
    },
    {
     "slug": "momentum",
     "num": "08",
     "title": "운동량, 충격량, 충돌",
     "en": "Momentum, Impulse, and Collisions",
     "desc": "운동량과 충격량, 운동량 보존, 탄성·비탄성 충돌, 2차원 충돌, 질량 중심, 로켓 추진.",
     "tags": [
      "충돌",
      "질량 중심"
     ]
    }
   ]
  },
  {
   "title": "제3부 회전과 중력",
   "semester": 1,
   "chapters": [
    {
     "slug": "rotation-kinematics",
     "num": "09",
     "title": "강체의 회전",
     "en": "Rotation of Rigid Bodies",
     "desc": "각변위·각속도·각가속도, 선속도와의 관계, 회전 운동 에너지, 관성 모멘트와 평행축 정리.",
     "tags": [
      "회전",
      "관성 모멘트"
     ]
    },
    {
     "slug": "rotation-dynamics",
     "num": "10",
     "title": "회전 동역학과 각운동량",
     "en": "Dynamics of Rotational Motion",
     "desc": "토크, τ = Iα, 구름 운동, 회전의 일과 일률, 각운동량과 그 보존, 자이로스코프와 세차 운동.",
     "tags": [
      "토크",
      "각운동량"
     ]
    },
    {
     "slug": "equilibrium-elasticity",
     "num": "11",
     "title": "평형과 탄성",
     "en": "Equilibrium and Elasticity",
     "desc": "강체 평형 조건, 무게 중심, 정적 평형 문제, 응력·변형률과 탄성률, 소성과 파괴.",
     "tags": [
      "평형",
      "탄성"
     ]
    },
    {
     "slug": "gravitation",
     "num": "12",
     "title": "중력",
     "en": "Gravitation",
     "desc": "만유인력 법칙, 중력장, 중력 퍼텐셜 에너지와 탈출 속도, 위성 궤도, 케플러 법칙, 구 껍질 정리.",
     "tags": [
      "중력",
      "궤도"
     ]
    }
   ]
  },
  {
   "title": "제4부 진동, 유체, 파동",
   "semester": 1,
   "chapters": [
    {
     "slug": "oscillations",
     "num": "13",
     "title": "진동",
     "en": "Periodic Motion",
     "desc": "단순 조화 운동, 에너지, 원운동과의 관계, 진자(단진자·물리 진자), 감쇠 진동, 강제 진동과 공명.",
     "tags": [
      "진동",
      "공명"
     ]
    },
    {
     "slug": "fluids",
     "num": "14",
     "title": "유체 역학",
     "en": "Fluid Mechanics",
     "desc": "밀도와 압력, 파스칼 원리, 부력과 아르키메데스 원리, 연속 방정식, 베르누이 방정식, 점성.",
     "tags": [
      "압력",
      "베르누이"
     ]
    },
    {
     "slug": "mechanical-waves",
     "num": "15",
     "title": "역학적 파동",
     "en": "Mechanical Waves",
     "desc": "횡파와 종파, 파동 함수, 줄의 파동 속력, 파동의 에너지, 중첩과 간섭, 정상파와 고유 진동.",
     "tags": [
      "파동",
      "정상파"
     ]
    },
    {
     "slug": "sound",
     "num": "16",
     "title": "소리와 청각",
     "en": "Sound and Hearing",
     "desc": "음파와 압력, 소리의 세기와 데시벨, 관의 정상파, 맥놀이, 도플러 효과, 충격파.",
     "tags": [
      "음파",
      "도플러"
     ]
    }
   ]
  },
  {
   "title": "제5부 열역학",
   "semester": 1,
   "chapters": [
    {
     "slug": "temperature-heat",
     "num": "17",
     "title": "온도와 열",
     "en": "Temperature and Heat",
     "desc": "온도와 열평형, 열팽창, 열용량과 비열, 상변화와 잠열, 전도·대류·복사.",
     "tags": [
      "열",
      "열전달"
     ]
    },
    {
     "slug": "kinetic-theory-first-law",
     "num": "18",
     "title": "기체 분자 운동론과 열역학 제1법칙",
     "en": "Kinetic Theory and the First Law",
     "desc": "이상 기체, 분자 운동론과 온도, 에너지 등분배, 열과 일, 내부 에너지, 등압·등적·등온·단열 과정.",
     "tags": [
      "기체",
      "제1법칙"
     ]
    },
    {
     "slug": "second-law",
     "num": "19",
     "title": "열역학 제2법칙",
     "en": "The Second Law of Thermodynamics",
     "desc": "가역·비가역 과정, 열기관과 효율, 냉동기, 카르노 순환, 엔트로피와 미시 상태.",
     "tags": [
      "열기관",
      "엔트로피"
     ]
    }
   ]
  },
  {
   "title": "제6부 전기",
   "semester": 2,
   "chapters": [
    {
     "slug": "electric-field",
     "num": "20",
     "title": "전하와 전기장",
     "en": "Electric Charge and Electric Field",
     "desc": "전하와 대전, 쿨롱 법칙, 전기장과 전기력선, 연속 전하 분포, 전기 쌍극자.",
     "tags": [
      "쿨롱",
      "전기장"
     ]
    },
    {
     "slug": "gauss-law",
     "num": "21",
     "title": "가우스 법칙",
     "en": "Gauss's Law",
     "desc": "전기 선속, 가우스 법칙, 대칭을 이용한 전기장 계산, 도체의 전하와 전기장.",
     "tags": [
      "선속",
      "대칭"
     ]
    },
    {
     "slug": "electric-potential",
     "num": "22",
     "title": "전위",
     "en": "Electric Potential",
     "desc": "전기 퍼텐셜 에너지, 전위와 등전위면, 전위 기울기와 전기장, 전하 분포의 전위.",
     "tags": [
      "전위",
      "등전위"
     ]
    },
    {
     "slug": "capacitance",
     "num": "23",
     "title": "축전기와 유전체",
     "en": "Capacitance and Dielectrics",
     "desc": "전기 용량, 평행판 축전기, 직렬·병렬 연결, 저장 에너지와 에너지 밀도, 유전체와 분극.",
     "tags": [
      "축전기",
      "유전체"
     ]
    },
    {
     "slug": "current-circuits",
     "num": "24",
     "title": "전류와 직류 회로",
     "en": "Current, Resistance, and DC Circuits",
     "desc": "전류와 전류 밀도, 저항과 옴의 법칙, 기전력과 내부 저항, 키르히호프 법칙, RC 회로.",
     "tags": [
      "회로",
      "키르히호프"
     ]
    }
   ]
  },
  {
   "title": "제7부 자기와 전자기 유도",
   "semester": 2,
   "chapters": [
    {
     "slug": "magnetic-force",
     "num": "25",
     "title": "자기장과 자기력",
     "en": "Magnetic Field and Magnetic Forces",
     "desc": "자기장과 자기력선, 운동하는 전하가 받는 힘, 사이클로트론과 질량 분석기, 도선과 고리에 작용하는 힘·토크, 직류 전동기, 홀 효과.",
     "tags": [
      "로런츠 힘",
      "전동기"
     ]
    },
    {
     "slug": "magnetic-sources",
     "num": "26",
     "title": "자기장의 원천",
     "en": "Sources of Magnetic Field",
     "desc": "비오–사바르 법칙, 직선 도선·원형 고리의 자기장, 평행 도선 사이의 힘, 앙페르 법칙, 솔레노이드, 자성체.",
     "tags": [
      "비오–사바르",
      "앙페르"
     ]
    },
    {
     "slug": "induction",
     "num": "27",
     "title": "전자기 유도와 인덕턴스",
     "en": "Electromagnetic Induction and Inductance",
     "desc": "패러데이 법칙, 렌츠 법칙, 운동 기전력, 유도 전기장과 맴돌이 전류, 자체·상호 인덕턴스, RL·LC 회로.",
     "tags": [
      "패러데이",
      "인덕턴스"
     ]
    },
    {
     "slug": "ac-circuits",
     "num": "28",
     "title": "교류 회로",
     "en": "Alternating Current",
     "desc": "페이저, 저항·인덕터·축전기의 리액턴스, RLC 직렬 회로와 임피던스, 공명, 교류 전력, 변압기.",
     "tags": [
      "교류",
      "공명"
     ]
    },
    {
     "slug": "em-waves",
     "num": "29",
     "title": "전자기파",
     "en": "Electromagnetic Waves",
     "desc": "맥스웰 방정식, 평면 전자기파, 빛의 속력, 에너지와 포인팅 벡터, 복사압, 전자기 스펙트럼, 편광.",
     "tags": [
      "맥스웰",
      "편광"
     ]
    }
   ]
  },
  {
   "title": "제8부 빛과 현대 물리",
   "semester": 2,
   "chapters": [
    {
     "slug": "geometric-optics",
     "num": "30",
     "title": "빛과 기하 광학",
     "en": "Light and Geometric Optics",
     "desc": "반사와 굴절, 전반사와 분산, 평면·구면 거울, 얇은 렌즈와 상, 광학 기기(눈·확대경·망원경).",
     "tags": [
      "굴절",
      "렌즈"
     ]
    },
    {
     "slug": "interference-diffraction",
     "num": "31",
     "title": "간섭과 회절",
     "en": "Interference and Diffraction",
     "desc": "결맞음, 이중 슬릿, 박막 간섭, 단일 슬릿 회절, 회절 격자, 분해능.",
     "tags": [
      "간섭",
      "회절"
     ]
    },
    {
     "slug": "relativity-quantum",
     "num": "32",
     "title": "상대성 이론과 양자 물리 입문",
     "en": "Relativity and an Introduction to Quantum Physics",
     "desc": "아인슈타인의 가정, 시간 팽창과 길이 수축, 로런츠 변환, 상대론적 운동량·에너지, 광자와 광전 효과, 물질파.",
     "tags": [
      "상대성",
      "양자"
     ]
    }
   ]
  },
  {
   "title": "부록",
   "appendix": true,
   "chapters": [
    {
     "slug": "math-tools",
     "num": "A",
     "title": "물리를 위한 수학 도구",
     "en": "Math Tools for Physics",
     "desc": "삼각함수, 벡터, 미분과 적분, 테일러 근사, 미분 방정식을 그림과 실험으로 복습한다.",
     "tags": [
      "부록",
      "수학"
     ]
    },
    {
     "slug": "constants-units",
     "num": "B",
     "title": "상수와 단위",
     "en": "Constants and Units",
     "desc": "기본 상수, SI 단위와 접두사, 단위 환산, 천문·지구 자료, 물질의 성질.",
     "tags": [
      "부록",
      "데이터"
     ]
    },
    {
     "slug": "glossary",
     "num": "C",
     "title": "용어집과 종합 문제",
     "en": "Glossary and Review",
     "desc": "핵심 용어를 검색하고 장별 종합 문제로 실력을 점검한다.",
     "tags": [
      "부록",
      "정리"
     ]
    }
   ]
  }
 ],
 "stats": {
  "units-vectors": {
   "problems": 15,
   "examples": 7,
   "sims": 5,
   "figures": 9,
   "drills": 2,
   "minis": 3,
   "tangles": 4,
   "steps": 3,
   "predicts": 3,
   "hero": 1
  },
  "straight-line-motion": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 10,
   "drills": 2,
   "minis": 5,
   "tangles": 3,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "motion-2d": {
   "problems": 13,
   "examples": 5,
   "sims": 4,
   "figures": 5,
   "drills": 2,
   "minis": 3,
   "tangles": 2,
   "steps": 2,
   "predicts": 2,
   "hero": 1
  },
  "newtons-laws": {
   "problems": 14,
   "examples": 6,
   "sims": 6,
   "figures": 9,
   "drills": 3,
   "minis": 4,
   "tangles": 2,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "applying-newton": {
   "problems": 15,
   "examples": 8,
   "sims": 7,
   "figures": 8,
   "drills": 2,
   "minis": 3,
   "tangles": 4,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "work-energy": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 8,
   "drills": 2,
   "minis": 3,
   "tangles": 4,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "energy-conservation": {
   "problems": 15,
   "examples": 7,
   "sims": 5,
   "figures": 9,
   "drills": 2,
   "minis": 4,
   "tangles": 3,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "momentum": {
   "problems": 18,
   "examples": 10,
   "sims": 6,
   "figures": 11,
   "drills": 2,
   "minis": 5,
   "tangles": 4,
   "steps": 3,
   "predicts": 4,
   "hero": 1
  },
  "rotation-kinematics": {
   "problems": 15,
   "examples": 8,
   "sims": 4,
   "figures": 9,
   "drills": 2,
   "minis": 4,
   "tangles": 3,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "rotation-dynamics": {
   "problems": 16,
   "examples": 9,
   "sims": 7,
   "figures": 10,
   "drills": 2,
   "minis": 3,
   "tangles": 5,
   "steps": 4,
   "predicts": 5,
   "hero": 1
  },
  "equilibrium-elasticity": {
   "problems": 15,
   "examples": 8,
   "sims": 6,
   "figures": 8,
   "drills": 2,
   "minis": 3,
   "tangles": 2,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "gravitation": {
   "problems": 15,
   "examples": 12,
   "sims": 6,
   "figures": 10,
   "drills": 2,
   "minis": 4,
   "tangles": 5,
   "steps": 3,
   "predicts": 3,
   "hero": 1
  },
  "oscillations": {
   "problems": 15,
   "examples": 8,
   "sims": 6,
   "figures": 10,
   "drills": 2,
   "minis": 5,
   "tangles": 4,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "fluids": {
   "problems": 15,
   "examples": 8,
   "sims": 6,
   "figures": 11,
   "drills": 2,
   "minis": 3,
   "tangles": 4,
   "steps": 4,
   "predicts": 4,
   "hero": 1
  },
  "mechanical-waves": {
   "problems": 15,
   "examples": 5,
   "sims": 6,
   "figures": 9,
   "drills": 2,
   "minis": 3,
   "tangles": 4,
   "steps": 3,
   "predicts": 3,
   "hero": 1
  },
  "sound": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 10,
   "drills": 2,
   "minis": 5,
   "tangles": 3,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "temperature-heat": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 10,
   "drills": 2,
   "minis": 5,
   "tangles": 4,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "kinetic-theory-first-law": {
   "problems": 14,
   "examples": 8,
   "sims": 4,
   "figures": 8,
   "drills": 2,
   "minis": 3,
   "tangles": 3,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "second-law": {
   "problems": 15,
   "examples": 8,
   "sims": 4,
   "figures": 8,
   "drills": 2,
   "minis": 3,
   "tangles": 3,
   "steps": 2,
   "predicts": 2,
   "hero": 1
  },
  "electric-field": {
   "problems": 15,
   "examples": 7,
   "sims": 4,
   "figures": 8,
   "drills": 2,
   "minis": 3,
   "tangles": 3,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "gauss-law": {
   "problems": 14,
   "examples": 6,
   "sims": 4,
   "figures": 8,
   "drills": 2,
   "minis": 3,
   "tangles": 3,
   "steps": 2,
   "predicts": 2,
   "hero": 1
  },
  "electric-potential": {
   "problems": 15,
   "examples": 7,
   "sims": 4,
   "figures": 8,
   "drills": 2,
   "minis": 3,
   "tangles": 3,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "capacitance": {
   "problems": 15,
   "examples": 7,
   "sims": 4,
   "figures": 7,
   "drills": 2,
   "minis": 3,
   "tangles": 3,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "current-circuits": {
   "problems": 15,
   "examples": 6,
   "sims": 4,
   "figures": 7,
   "drills": 2,
   "minis": 3,
   "tangles": 3,
   "steps": 2,
   "predicts": 2,
   "hero": 1
  },
  "magnetic-force": {
   "problems": 14,
   "examples": 6,
   "sims": 4,
   "figures": 7,
   "drills": 2,
   "minis": 3,
   "tangles": 3,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "magnetic-sources": {
   "problems": 14,
   "examples": 5,
   "sims": 4,
   "figures": 8,
   "drills": 2,
   "minis": 3,
   "tangles": 3,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "induction": {
   "problems": 15,
   "examples": 7,
   "sims": 4,
   "figures": 8,
   "drills": 2,
   "minis": 3,
   "tangles": 2,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "ac-circuits": {
   "problems": 15,
   "examples": 5,
   "sims": 4,
   "figures": 8,
   "drills": 2,
   "minis": 3,
   "tangles": 3,
   "steps": 2,
   "predicts": 2,
   "hero": 1
  },
  "em-waves": {
   "problems": 15,
   "examples": 6,
   "sims": 4,
   "figures": 8,
   "drills": 2,
   "minis": 3,
   "tangles": 3,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "geometric-optics": {
   "problems": 15,
   "examples": 7,
   "sims": 4,
   "figures": 8,
   "drills": 2,
   "minis": 3,
   "tangles": 3,
   "steps": 2,
   "predicts": 2,
   "hero": 1
  },
  "interference-diffraction": {
   "problems": 15,
   "examples": 7,
   "sims": 4,
   "figures": 8,
   "drills": 2,
   "minis": 3,
   "tangles": 3,
   "steps": 2,
   "predicts": 2,
   "hero": 1
  },
  "relativity-quantum": {
   "problems": 15,
   "examples": 7,
   "sims": 4,
   "figures": 8,
   "drills": 2,
   "minis": 3,
   "tangles": 3,
   "steps": 2,
   "predicts": 2,
   "hero": 1
  },
  "math-tools": {
   "problems": 10,
   "examples": 0,
   "sims": 4,
   "figures": 4,
   "drills": 2,
   "minis": 2,
   "tangles": 3,
   "steps": 1,
   "predicts": 2,
   "hero": 1
  },
  "constants-units": {
   "problems": 0,
   "examples": 0,
   "sims": 1,
   "figures": 0,
   "drills": 0,
   "minis": 0,
   "tangles": 1,
   "steps": 0,
   "predicts": 0,
   "hero": 0
  },
  "glossary": {
   "problems": 0,
   "examples": 0,
   "sims": 0,
   "figures": 0,
   "drills": 0,
   "minis": 0,
   "tangles": 0,
   "steps": 0,
   "predicts": 0,
   "hero": 0
  }
 },
 "published": 35,
 "total": 35,
 "url": "https://science.euiyun.com/general-physics/",
 "glossary": {
  "version": 1,
  "terms": [
   {
    "ko": "pV 도표",
    "en": "pV diagram",
    "abbr": "",
    "def": "상태를 나타낼 때는 가로축 \\(V\\), 세로축 \\(p\\)의 pV 도표(pV diagram)를 많이 쓴다.",
    "chapters": [
     "kinetic-theory-first-law#ideal-gas"
    ]
   },
   {
    "ko": "가속도",
    "en": "acceleration",
    "abbr": "",
    "def": "속도가 바뀌는 빠르기가 가속도(acceleration)다.",
    "chapters": [
     "straight-line-motion#acceleration"
    ]
   },
   {
    "ko": "가역 과정",
    "en": "reversible process",
    "abbr": "",
    "def": "반대로 계와 주위를 모두 처음 상태로 되돌릴 수 있는 과정은 가역 과정(reversible process)이다.",
    "chapters": [
     "second-law#irreversible"
    ]
   },
   {
    "ko": "가우스 면",
    "en": "Gaussian surface",
    "abbr": "",
    "def": "임의의 닫힌 면(가우스 면(Gaussian surface))을 지나 바깥으로 나가는 알짜 전기 선속은 그 면 안에 든 알짜 전하를 \\(\\epsilon_0\\)으로 나눈 것과 같다 — 가우스 법칙(Gauss's law).",
    "chapters": [
     "gauss-law#gauss"
    ]
   },
   {
    "ko": "가우스 법칙",
    "en": "Gauss's law",
    "abbr": "",
    "def": "임의의 닫힌 면(가우스 면(Gaussian surface))을 지나 바깥으로 나가는 알짜 전기 선속은 그 면 안에 든 알짜 전하를 \\(\\epsilon_0\\)으로 나눈 것과 같다 — 가우스 법칙(Gauss's law).",
    "chapters": [
     "gauss-law#gauss"
    ]
   },
   {
    "ko": "가청 문턱",
    "en": "threshold of hearing",
    "abbr": "",
    "def": "사람이 겨우 들을 수 있는 가장 작은 소리의 세기. 1000 Hz에서 약 \\(10^{-12}\\) W/m²이고, 이를 소리 세기 준위 0 dB의 기준으로 삼는다.",
    "chapters": [
     "sound#intensity"
    ]
   },
   {
    "ko": "가청 진동수",
    "en": "audible range",
    "abbr": "",
    "def": "사람이 들을 수 있는 진동수는 대략 20 Hz–20 kHz(가청 진동수(audible range))이고, 그보다 낮으면 초저주파(infrasound), 높으면 초음파(ultrasound)라 한다.",
    "chapters": [
     "sound#sound-waves"
    ]
   },
   {
    "ko": "각가속도",
    "en": "angular acceleration",
    "abbr": "",
    "def": "각속도(angular velocity) \\(\\omega_z = d\\theta/dt\\) (rad/s), 각가속도(angular acceleration) \\(\\alpha_z = d\\omega_z/dt\\) (rad/s²). 축에서 보아 반시계 방향을 +로 잡는다.",
    "chapters": [
     "rotation-kinematics#angular"
    ]
   },
   {
    "ko": "각속도",
    "en": "angular velocity",
    "abbr": "",
    "def": "각속도(angular velocity) \\(\\omega_z = d\\theta/dt\\) (rad/s), 각가속도(angular acceleration) \\(\\alpha_z = d\\omega_z/dt\\) (rad/s²). 축에서 보아 반시계 방향을 +로 잡는다.",
    "chapters": [
     "rotation-kinematics#angular"
    ]
   },
   {
    "ko": "각운동량",
    "en": "angular momentum",
    "abbr": "",
    "def": "선운동량 \\(\\vec p = m\\vec v\\)의 회전판이 각운동량(angular momentum)이다.",
    "chapters": [
     "rotation-dynamics#angmom"
    ]
   },
   {
    "ko": "각진동수",
    "en": "angular frequency",
    "abbr": "",
    "def": "단위 시간에 나아가는 위상각 \\(\\omega = 2\\pi f = 2\\pi/T\\). 단위는 rad/s이며, 용수철 진자에서는 \\(\\omega = \\sqrt{k/m}\\)이다.",
    "chapters": [
     "oscillations#describe"
    ]
   },
   {
    "ko": "감쇠 상수",
    "en": "damping constant",
    "abbr": "",
    "def": "속도에 비례하는 저항력 \\(F = -bv\\)의 비례 상수 \\(b\\). 단위는 kg/s이고, 클수록 진동이 빨리 잦아든다.",
    "chapters": [
     "oscillations#damped"
    ]
   },
   {
    "ko": "강자성",
    "en": "ferromagnetism",
    "abbr": "",
    "def": "강자성(ferromagnetism) 물질에서는 이웃 원자의 모멘트를 나란히 세우는 양자역학적 상호 작용이 있어, 수천억 개의 원자가 한 방향으로 정렬한 자기 구역(magnetic domain)을 이룬다.",
    "chapters": [
     "magnetic-sources#materials"
    ]
   },
   {
    "ko": "강제 진동",
    "en": "forced oscillation",
    "abbr": "",
    "def": "이것이 강제 진동(forced oscillation)이다.",
    "chapters": [
     "oscillations#resonance"
    ]
   },
   {
    "ko": "강체",
    "en": "rigid body",
    "abbr": "",
    "def": "강체(rigid body)는 모양과 크기가 변하지 않는 물체다.",
    "chapters": [
     "rotation-kinematics#angular"
    ]
   },
   {
    "ko": "겉보기 무게",
    "en": "apparent weight",
    "abbr": "",
    "def": "물체를 받치거나 매단 저울이 가리키는 힘. 가속하는 승강기나 유체 속에서는 실제 무게 \\(mg\\)와 다르며, 유체 속에서는 부력만큼 작다.",
    "chapters": [
     "fluids#buoyancy"
    ]
   },
   {
    "ko": "결맞음",
    "en": "coherence",
    "abbr": "",
    "def": "무늬가 보이려면 두 파동의 위상차가 시간에 따라 변하지 않아야 한다 — 결맞음(coherence). 전구 두 개는 원자들이 제멋대로 빛을 내 위상차가 10⁻⁸ s 남짓마다 바뀌므로 무늬가 평균되어 사라진다.",
    "chapters": [
     "interference-diffraction#superposition"
    ]
   },
   {
    "ko": "경로차",
    "en": "path difference",
    "abbr": "",
    "def": "두 파원에서 한 점까지 파동이 온 거리의 차. 같은 위상의 파원이면 경로차가 파장의 정수배일 때 보강 간섭, 반정수배일 때 상쇄 간섭이 일어난다.",
    "chapters": [
     "sound#interference"
    ]
   },
   {
    "ko": "경사진 커브",
    "en": "banked curve",
    "abbr": "",
    "def": "도로를 안쪽으로 기울이면(경사진 커브(banked curve)) 수직항력의 수평 성분이 중심을 향해 마찰 없이도 돌 수 있다.",
    "chapters": [
     "applying-newton#circular-dynamics"
    ]
   },
   {
    "ko": "계",
    "en": "system",
    "abbr": "",
    "def": "열역학에서는 관심 있는 물체(대개 기체)를 계(system), 나머지를 주위(surroundings)라 한다.",
    "chapters": [
     "kinetic-theory-first-law#first-law"
    ]
   },
   {
    "ko": "계기 압력",
    "en": "gauge pressure",
    "abbr": "",
    "def": "이것을 계기 압력(gauge pressure) \\(p - p_\\text{atm}\\)이라 하고, 진공을 기준으로 잰 \\(p\\)를 절대 압력(absolute pressure)이라 한다.",
    "chapters": [
     "fluids#pressure"
    ]
   },
   {
    "ko": "고리 법칙",
    "en": "loop rule",
    "abbr": "",
    "def": "닫힌 회로를 한 바퀴 돌며 더한 전위차의 합은 0이라는 키르히호프의 법칙. 정전기력이 보존력이라는 데서 나온다.",
    "chapters": [
     "current-circuits#kirchhoff"
    ]
   },
   {
    "ko": "고립계",
    "en": "isolated system",
    "abbr": "",
    "def": "바깥에서 알짜 외력이나 에너지·물질의 출입이 없는 계. 그 안에서는 총운동량과 총에너지가 보존된다.",
    "chapters": [
     "momentum#conservation"
    ]
   },
   {
    "ko": "고유 시간",
    "en": "proper time",
    "abbr": "",
    "def": "시계와 함께 움직이는 관찰자가 재는 시간 \\(\\Delta t_0\\)를 고유 시간(proper time)이라 한다.",
    "chapters": [
     "relativity-quantum#time-dilation"
    ]
   },
   {
    "ko": "고정단",
    "en": "fixed end",
    "abbr": "",
    "def": "끝이 벽에 묶인 고정단(fixed end)에서는 줄이 벽을 위로 당기고, 벽은 반작용으로 줄을 아래로 당긴다.",
    "chapters": [
     "mechanical-waves#superposition"
    ]
   },
   {
    "ko": "공명",
    "en": "resonance",
    "abbr": "",
    "def": "구동 진동수가 계의 고유 진동수에 가까울 때 진폭이 크게 커지는 현상. 감쇠가 작을수록 봉우리가 높고 좁다.",
    "chapters": [
     "oscillations#resonance"
    ]
   },
   {
    "ko": "과감쇠",
    "en": "overdamping",
    "abbr": "",
    "def": "과감쇠(overdamping) \\(b > 2\\sqrt{km}\\): 진동하지 않고 느리게 기어 들어간다.",
    "chapters": [
     "oscillations#damped"
    ]
   },
   {
    "ko": "관성",
    "en": "inertia",
    "abbr": "",
    "def": "물체가 운동 상태를 유지하려는 성질을 관성(inertia)이라 한다.",
    "chapters": [
     "newtons-laws#first-law"
    ]
   },
   {
    "ko": "관성 기준틀",
    "en": "inertial frame of reference",
    "abbr": "",
    "def": "뉴턴 제1법칙이 성립하는 기준틀을 관성 기준틀(inertial frame of reference)이라 한다.",
    "chapters": [
     "newtons-laws#first-law"
    ]
   },
   {
    "ko": "관성 모멘트",
    "en": "moment of inertia",
    "abbr": "",
    "def": "회전축에 대한 질량 분포로 정해지는 회전 관성 \\(I = \\sum m_i r_i^2\\). 회전 운동 에너지는 \\(K = \\tfrac12 I\\omega^2\\)이며, 단위는 kg·m²이다.",
    "chapters": [
     "rotation-kinematics#rot-energy"
    ]
   },
   {
    "ko": "광년",
    "en": "light-year, ly",
    "abbr": "",
    "def": "1 광년(light-year, ly)은 빛이 1 율리우스년(365.25일) 동안 가는 거리다.",
    "chapters": [
     "units-vectors#units"
    ]
   },
   {
    "ko": "광자",
    "en": "photon",
    "abbr": "",
    "def": "1905년 아인슈타인은 한 걸음 더 나아가, 빛 자체가 에너지 \\(hf\\)의 알갱이 — 광자(photon) — 로 이루어져 있다고 보았다.",
    "chapters": [
     "relativity-quantum#photons"
    ]
   },
   {
    "ko": "광전 효과",
    "en": "photoelectric effect",
    "abbr": "",
    "def": "증거는 광전 효과(photoelectric effect)였다: 금속에 빛을 비추면 전자가 튀어나온다.",
    "chapters": [
     "relativity-quantum#photons"
    ]
   },
   {
    "ko": "교류 발전기",
    "en": "alternator",
    "abbr": "",
    "def": "코일을 자기장 속에서 돌리면 선속 \\(\\Phi = BA\\cos\\omega t\\)가 주기적으로 변해 교류 기전력이 생긴다 — 교류 발전기(alternator). 발전소의 터빈, 자전거 발전기, 풍력 발전기가 모두 이것이다.",
    "chapters": [
     "induction#motional"
    ]
   },
   {
    "ko": "구 껍질 정리",
    "en": "shell theorem",
    "abbr": "",
    "def": "이를 구 껍질 정리(shell theorem)라 한다.",
    "chapters": [
     "gravitation#shell"
    ]
   },
   {
    "ko": "구심 가속도",
    "en": "centripetal acceleration",
    "abbr": "",
    "def": "원운동하는 물체가 원의 중심 쪽으로 갖는 가속도 \\(a_\\text{rad} = v^2/r = \\omega^2 r\\). 속력이 일정해도 속도의 방향이 바뀌므로 생긴다.",
    "chapters": [
     "motion-2d#circular"
    ]
   },
   {
    "ko": "국제단위계",
    "en": "International System of Units, SI",
    "abbr": "",
    "def": "과학과 공학은 국제단위계(International System of Units, SI)를 쓴다.",
    "chapters": [
     "units-vectors#units"
    ]
   },
   {
    "ko": "굴절률",
    "en": "index of refraction",
    "abbr": "",
    "def": "진공에서의 속력과 매질 속 속력의 비가 굴절률(index of refraction)이다.",
    "chapters": [
     "geometric-optics#refraction"
    ]
   },
   {
    "ko": "극한 강도",
    "en": "ultimate strength",
    "abbr": "",
    "def": "곡선의 최고점이 극한 강도(ultimate strength)이고, 그 뒤 시편은 가운데가 잘록해지며(넥킹) 결국 파괴(fracture)된다.",
    "chapters": [
     "equilibrium-elasticity#plastic"
    ]
   },
   {
    "ko": "기본 전하",
    "en": "elementary charge",
    "abbr": "",
    "def": "전하의 양자화(quantization of charge): 모든 물체의 전하는 기본 전하(elementary charge) \\(e = 1.602\\times10^{-19}\\) C의 정수배다.",
    "chapters": [
     "electric-field#charge"
    ]
   },
   {
    "ko": "기본 진동수",
    "en": "fundamental frequency",
    "abbr": "",
    "def": "정상파가 가질 수 있는 가장 낮은 진동수 \\(f_1\\). 양 끝이 고정된 길이 \\(L\\)의 줄에서는 \\(f_1 = v/2L\\)이다.",
    "chapters": [
     "mechanical-waves#standing"
    ]
   },
   {
    "ko": "기울기",
    "en": "gradient",
    "abbr": "",
    "def": "스칼라 함수가 가장 빠르게 커지는 방향과 그 변화율을 나타내는 벡터. 전기장은 전위의 기울기에 음의 부호를 붙인 \\(\\vec E = -\\nabla V\\)이다.",
    "chapters": [
     "electric-potential#gradient"
    ]
   },
   {
    "ko": "기전력",
    "en": "electromotive force, emf",
    "abbr": "",
    "def": "전지나 발전기가 전하를 낮은 전위에서 높은 전위로 옮기며 단위 전하당 해 주는 일 \\(\\mathcal E\\). 이름과 달리 힘이 아니며 단위는 볼트다.",
    "chapters": [
     "current-circuits#emf"
    ]
   },
   {
    "ko": "기준원",
    "en": "reference circle",
    "abbr": "",
    "def": "단순 조화 운동을 등속 원운동의 그림자로 나타낼 때 쓰는 반지름 \\(A\\)의 원. 원 위의 점을 지름에 투영하면 \\(x = A\\cos(\\omega t+\\phi)\\)가 된다.",
    "chapters": [
     "oscillations#shm"
    ]
   },
   {
    "ko": "기체 분자 운동론",
    "en": "kinetic theory of gases",
    "abbr": "",
    "def": "기체가 끊임없이 움직이는 분자들의 모임이라는 그림 — 기체 분자 운동론(kinetic theory of gases) — 으로 이 식을 설명할 수 있을까? 다음을 가정한다.",
    "chapters": [
     "kinetic-theory-first-law#kinetic"
    ]
   },
   {
    "ko": "기체 상수",
    "en": "gas constant",
    "abbr": "",
    "def": "이상 기체 방정식 \\(pV = nRT\\)의 비례 상수 \\(R = 8.314\\) J/(mol·K). 볼츠만 상수와 \\(R = N_A k\\)의 관계가 있다.",
    "chapters": [
     "kinetic-theory-first-law#ideal-gas"
    ]
   },
   {
    "ko": "기하 광학",
    "en": "geometric optics",
    "abbr": "",
    "def": "이것이 기하 광학(geometric optics)이다.",
    "chapters": [
     "geometric-optics"
    ]
   },
   {
    "ko": "기화열",
    "en": "heat of vaporization",
    "abbr": "",
    "def": "액체 1 kg을 같은 온도의 기체로 바꾸는 데 드는 열 \\(L_v\\). 물은 1 atm, 100 °C에서 \\(2.256\\times10^6\\) J/kg이다.",
    "chapters": [
     "temperature-heat#phase"
    ]
   },
   {
    "ko": "난류",
    "en": "turbulent flow",
    "abbr": "",
    "def": "흐름이 충분히 빨라지면 매끈한 층류가 깨져 불규칙하게 소용돌이치는 난류(turbulent flow)가 된다.",
    "chapters": [
     "fluids#viscosity"
    ]
   },
   {
    "ko": "내력",
    "en": "internal force",
    "abbr": "",
    "def": "계 안의 물체끼리 주고받는 힘을 내력(internal force), 계 밖에서 오는 힘을 외력(external force)이라 한다.",
    "chapters": [
     "momentum#conservation"
    ]
   },
   {
    "ko": "내부 에너지",
    "en": "internal energy",
    "abbr": "",
    "def": "물체를 이루는 입자들의 무질서한 운동 에너지와 상호작용 퍼텐셜 에너지의 합 \\(U\\). 이상 기체에서는 온도만으로 정해진다.",
    "chapters": [
     "energy-conservation#conservative"
    ]
   },
   {
    "ko": "내부 저항",
    "en": "internal resistance",
    "abbr": "",
    "def": "실제 전원에는 내부 저항(internal resistance) \\(r\\)이 있어 전류가 흐르면 단자 전압이 떨어진다.",
    "chapters": [
     "current-circuits#emf"
    ]
   },
   {
    "ko": "냉동기",
    "en": "refrigerator",
    "abbr": "",
    "def": "열기관을 거꾸로 돌리면 일을 받아 차가운 곳에서 열을 퍼내 뜨거운 곳으로 버리는 냉동기(refrigerator)가 된다.",
    "chapters": [
     "second-law#refrigerators"
    ]
   },
   {
    "ko": "넓이 벡터",
    "en": "area vector",
    "abbr": "",
    "def": "면에 수직하고 크기가 \\(A\\)인 넓이 벡터(area vector) \\(\\vec A\\)를 쓰면, 면을 지나는 선속은 장이 면을 수직으로 뚫는 성분 \\(E\\cos\\phi\\)에 넓이를 곱한 것이다.",
    "chapters": [
     "gauss-law#flux"
    ]
   },
   {
    "ko": "뉴턴",
    "en": "newton",
    "abbr": "",
    "def": "힘은 언제나 \"누가 누구에게\" 가하는 것이다 — 손이 상자에, 지구가 사과에, 줄이 양동이에. 힘의 SI 단위는 뉴턴(newton), \\(1\\ \\text{N} = 1\\ \\text{kg}\\cdot\\text{m/s}^2\\)이다.",
    "chapters": [
     "newtons-laws#forces"
    ]
   },
   {
    "ko": "단순 조화 운동",
    "en": "simple harmonic motion, SHM",
    "abbr": "",
    "def": "평형점에서 벗어난 거리에 비례하는 복원력 \\(F = -kx\\)를 받는 진동. \\(x = A\\cos(\\omega t+\\phi)\\)로 움직이고 주기가 진폭과 무관하다.",
    "chapters": [
     "oscillations#describe"
    ]
   },
   {
    "ko": "단열 과정",
    "en": "adiabatic process",
    "abbr": "",
    "def": "열의 출입이 없는(\\(Q = 0\\)) 과정. \\(\\Delta U = -W\\)이고, 이상 기체가 준정적으로 변하면 \\(pV^\\gamma\\)이 일정하다.",
    "chapters": [
     "kinetic-theory-first-law#processes"
    ]
   },
   {
    "ko": "단위 벡터",
    "en": "unit vector",
    "abbr": "",
    "def": "크기가 1이고 방향만 나타내는 벡터를 단위 벡터(unit vector)라 한다.",
    "chapters": [
     "units-vectors#vectors"
    ]
   },
   {
    "ko": "단진자",
    "en": "simple pendulum",
    "abbr": "",
    "def": "길이 \\(L\\)인 가벼운 줄 끝에 작은 추를 단 단진자(simple pendulum)를 생각하자. 복원력은 중력의 접선 성분 \\(-mg\\sin\\theta\\)이고, 호의 길이는 \\(s = L\\theta\\)이다.",
    "chapters": [
     "oscillations#pendulum"
    ]
   },
   {
    "ko": "대기압",
    "en": "atmospheric pressure",
    "abbr": "",
    "def": "해수면의 대기압(atmospheric pressure)은 평균 \\(p_\\text{atm} = 1.013\\times10^5\\) Pa = 1 atm이다 — 손바닥(약 0.01 m²) 위에 1000 N, 즉 100 kg짜리 물체가 얹힌 것과 같은 힘이다.",
    "chapters": [
     "fluids#pressure"
    ]
   },
   {
    "ko": "대류",
    "en": "convection",
    "abbr": "",
    "def": "전도(conduction)는 물질 자체는 움직이지 않고 이웃 원자·자유 전자의 충돌로 에너지가 전해지는 것, 대류(convection)는 데워진 유체가 직접 흘러가는 것, 복사(radiation)는 전자기파로 옮겨 가는 것이다.",
    "chapters": [
     "temperature-heat#conduction"
    ]
   },
   {
    "ko": "데시벨",
    "en": "decibel",
    "abbr": "",
    "def": "단위 dB는 데시벨(decibel)이다.",
    "chapters": [
     "sound#intensity"
    ]
   },
   {
    "ko": "도체",
    "en": "conductor",
    "abbr": "",
    "def": "금속처럼 전자 일부가 원자에 묶이지 않고 물질 속을 자유롭게 움직이는 물질이 도체(conductor), 유리·플라스틱·고무처럼 전자가 원자에 단단히 묶인 물질이 절연체(insulator)다.",
    "chapters": [
     "electric-field#charge"
    ]
   },
   {
    "ko": "도플러 효과",
    "en": "Doppler effect",
    "abbr": "",
    "def": "음원이나 관찰자가 매질에 대해 움직일 때 들리는 진동수가 달라지는 현상이 도플러 효과(Doppler effect)다.",
    "chapters": [
     "sound#doppler"
    ]
   },
   {
    "ko": "도함수",
    "en": "derivative",
    "abbr": "",
    "def": "두 점을 한없이 가깝게 하면 할선이 한 점의 접선이 되고, 그 기울기가 순간 속도 — 도함수(derivative)다(2장).",
    "chapters": [
     "math-tools#derivative"
    ]
   },
   {
    "ko": "뒬롱–프티 법칙",
    "en": "rule of Dulong and Petit",
    "abbr": "",
    "def": "17장에서 본 금속들의 몰 열용량이 약 25 J/(mol·K)로 같았던 뒬롱–프티 법칙(rule of Dulong and Petit)이 바로 이것이다.",
    "chapters": [
     "kinetic-theory-first-law#equipartition"
    ]
   },
   {
    "ko": "등가 용량",
    "en": "equivalent capacitance",
    "abbr": "",
    "def": "이어진 묶음 전체와 똑같이 행동하는 축전기 하나의 용량을 등가 용량(equivalent capacitance)이라 한다.",
    "chapters": [
     "capacitance#combinations"
    ]
   },
   {
    "ko": "등속 원운동",
    "en": "uniform circular motion",
    "abbr": "",
    "def": "반지름 \\(r\\)인 원을 일정한 속력 \\(v\\)로 도는 운동을 등속 원운동(uniform circular motion)이라 한다.",
    "chapters": [
     "motion-2d#circular"
    ]
   },
   {
    "ko": "등시성",
    "en": "isochronism",
    "abbr": "",
    "def": "작은 진폭에서 진자의 주기 \\(T = 2\\pi\\sqrt{L/g}\\)가 진폭과 무관한 성질. 진폭이 커지면 주기가 조금씩 길어진다.",
    "chapters": [
     "oscillations#pendulum"
    ]
   },
   {
    "ko": "등압 과정",
    "en": "isobaric process",
    "abbr": "",
    "def": "압력을 일정하게 유지하는 과정. 이상 기체에서 \\(W = p\\Delta V\\), \\(Q = nC_p\\Delta T\\)이다.",
    "chapters": [
     "kinetic-theory-first-law#processes"
    ]
   },
   {
    "ko": "등온 과정",
    "en": "isothermal process",
    "abbr": "",
    "def": "온도를 일정하게 유지하는 과정. 이상 기체는 \\(\\Delta U = 0\\)이고 \\(Q = W = nRT\\ln(V_2/V_1)\\)이다.",
    "chapters": [
     "kinetic-theory-first-law#processes"
    ]
   },
   {
    "ko": "등온선",
    "en": "isotherm",
    "abbr": "",
    "def": "기체의 상태 하나는 이 평면의 점 하나이고, 온도가 같은 점들을 이은 곡선 \\(p = nRT/V\\)가 등온선(isotherm)이다.",
    "chapters": [
     "kinetic-theory-first-law#ideal-gas"
    ]
   },
   {
    "ko": "등적 과정",
    "en": "isochoric process",
    "abbr": "",
    "def": "부피를 일정하게 유지하는 과정. 일이 0이므로 \\(Q = \\Delta U\\)이고, 이상 기체에서는 \\(nC_V\\Delta T\\)이다.",
    "chapters": [
     "kinetic-theory-first-law#processes"
    ]
   },
   {
    "ko": "등전위면",
    "en": "equipotential surface",
    "abbr": "",
    "def": "전위가 같은 점들을 이은 면이 등전위면(equipotential surface)이다(지도의 등고선과 같다). 등전위면을 따라 전하를 옮기면 \\(\\Delta V = 0\\)이므로 일이 0이고, 따라서 전기장은 언제나 등전위면에 수직이다.",
    "chapters": [
     "electric-potential#equipotential"
    ]
   },
   {
    "ko": "라디안",
    "en": "radian",
    "abbr": "",
    "def": "물리에서 각도는 라디안(radian)으로 잰다: 반지름 \\(r\\)인 원에서 호의 길이 \\(s\\)를 반지름으로 나눈 값이다.",
    "chapters": [
     "rotation-kinematics#angular"
    ]
   },
   {
    "ko": "레이놀즈 수",
    "en": "Reynolds number",
    "abbr": "",
    "def": "유체의 관성과 점성의 비를 나타내는 무차원 수 \\(\\text{Re} = \\rho vD/\\eta\\). 관 흐름은 대략 2000 아래에서 층류이고 그보다 크면 난류로 바뀐다.",
    "chapters": [
     "fluids#viscosity"
    ]
   },
   {
    "ko": "레일리 기준",
    "en": "Rayleigh criterion",
    "abbr": "",
    "def": "한쪽 원반의 중심이 다른 쪽의 첫째 어두운 고리에 오는 각을 구별의 한계로 삼는다 — 레일리 기준(Rayleigh criterion).",
    "chapters": [
     "interference-diffraction#grating"
    ]
   },
   {
    "ko": "렌츠 법칙",
    "en": "Lenz's law",
    "abbr": "",
    "def": "유도 전류는 그것을 만든 선속의 변화를 방해하는 방향으로 흐른다 — 렌츠 법칙(Lenz's law). 선속이 늘면 반대 방향의 장을, 줄면 같은 방향의 장을 만들어 원래대로 되돌리려 한다.",
    "chapters": [
     "induction#lenz"
    ]
   },
   {
    "ko": "로런츠 변환",
    "en": "Lorentz transformation",
    "abbr": "",
    "def": "사건의 좌표 \\((x, t)\\)를 속력 \\(v\\)로 움직이는 기준틀의 좌표 \\((x', t')\\)로 바꾸는 식이 로런츠 변환(Lorentz transformation)이다.",
    "chapters": [
     "relativity-quantum#lorentz"
    ]
   },
   {
    "ko": "로런츠 힘",
    "en": "Lorentz force",
    "abbr": "",
    "def": "전기장과 자기장 속에서 전하가 받는 전체 힘 \\(\\vec F = q(\\vec E + \\vec v\\times\\vec B)\\). 자기장 부분은 속도에 수직이라 일을 하지 않는다.",
    "chapters": [
     "magnetic-force#force"
    ]
   },
   {
    "ko": "리액턴스",
    "en": "reactance",
    "abbr": "",
    "def": "인덕터와 축전기가 교류 전류를 제한하는 정도. \\(X_L = \\omega L\\), \\(X_C = 1/\\omega C\\)이며 단위는 Ω이지만 에너지를 소모하지 않는다.",
    "chapters": [
     "ac-circuits#reactance"
    ]
   },
   {
    "ko": "마디",
    "en": "node",
    "abbr": "",
    "def": "늘 정지한 점이 마디(N), 가장 크게 진동하는 점이 배(A)다.",
    "chapters": [
     "mechanical-waves#standing"
    ]
   },
   {
    "ko": "마찰각",
    "en": "angle of repose",
    "abbr": "",
    "def": "빗면을 기울일 때 물체가 막 미끄러지기 시작하는 각 \\(\\theta_c\\). 정지 마찰 계수와 \\(\\tan\\theta_c = \\mu_s\\)의 관계가 있다.",
    "chapters": [
     "applying-newton#friction"
    ]
   },
   {
    "ko": "마찰력",
    "en": "friction force",
    "abbr": "",
    "def": "두 면이 맞닿아 있을 때 면을 따라 작용하는 접촉력이 마찰력(friction force)이다.",
    "chapters": [
     "applying-newton#friction"
    ]
   },
   {
    "ko": "마하수",
    "en": "Mach number",
    "abbr": "",
    "def": "물체의 속력과 음속의 비 \\(\\text{Ma} = v_S/v\\). 1보다 크면 초음속이고 원뿔 모양의 충격파가 생긴다.",
    "chapters": [
     "sound#doppler"
    ]
   },
   {
    "ko": "만유인력 법칙",
    "en": "law of universal gravitation",
    "abbr": "",
    "def": "이것이 뉴턴의 만유인력 법칙(law of universal gravitation)이다.",
    "chapters": [
     "gravitation#law"
    ]
   },
   {
    "ko": "말뤼스 법칙",
    "en": "Malus's law",
    "abbr": "",
    "def": "편광축과 각 \\(\\phi\\)를 이루는 선편광이 편광판을 지난 뒤의 세기는 \\(I = I_\\text{max}\\cos^2\\phi\\)라는 법칙.",
    "chapters": [
     "em-waves#polarization"
    ]
   },
   {
    "ko": "매질",
    "en": "medium",
    "abbr": "",
    "def": "역학적 파동이 지나가는 물질. 파동이 지나가도 매질 자체는 제자리 근처에서 진동할 뿐 파동과 함께 이동하지 않는다.",
    "chapters": [
     "mechanical-waves#types"
    ]
   },
   {
    "ko": "맥놀이",
    "en": "beats",
    "abbr": "",
    "def": "이것이 맥놀이(beats)다.",
    "chapters": [
     "sound#interference"
    ]
   },
   {
    "ko": "맥스웰 방정식",
    "en": "Maxwell's equations",
    "abbr": "",
    "def": "전기장과 자기장의 모든 고전적 성질을 담은 네 방정식(전기·자기 가우스 법칙, 패러데이 법칙, 앙페르–맥스웰 법칙). 빛이 전자기파라는 결론이 여기서 나온다.",
    "chapters": [
     "em-waves#maxwell"
    ]
   },
   {
    "ko": "맥스웰–볼츠만 분포",
    "en": "Maxwell–Boltzmann distribution",
    "abbr": "",
    "def": "충돌을 거듭하며 평형에 이른 기체의 속력 분포는 맥스웰과 볼츠만이 구한 맥스웰–볼츠만 분포(Maxwell–Boltzmann distribution)를 따른다.",
    "chapters": [
     "kinetic-theory-first-law#kinetic"
    ]
   },
   {
    "ko": "맴돌이 전류",
    "en": "eddy current",
    "abbr": "",
    "def": "변하는 자기장 속의 도체 덩어리에 소용돌이 모양으로 유도되는 전류. 제동과 가열에 쓰이며, 변압기에서는 얇은 판을 겹쳐 줄인다.",
    "chapters": [
     "induction#induced-e"
    ]
   },
   {
    "ko": "모형",
    "en": "model",
    "abbr": "",
    "def": "복잡한 현상에서 중요하지 않은 것을 빼고 다루기 쉽게 단순화한 그림. 질점, 강체, 이상 기체가 예이며 쓸 수 있는 범위가 정해져 있다.",
    "chapters": [
     "units-vectors#models"
    ]
   },
   {
    "ko": "몰 열용량",
    "en": "molar heat capacity",
    "abbr": "",
    "def": "물질 1 mol의 온도를 1 K 올리는 데 드는 열 \\(C = Mc\\). 단위는 J/(mol·K)이며 \\(Q = nC\\Delta T\\)로 쓴다.",
    "chapters": [
     "temperature-heat#heat-capacity"
    ]
   },
   {
    "ko": "무게",
    "en": "weight",
    "abbr": "",
    "def": "물체의 무게(weight)는 지구가 그 물체를 당기는 중력이다.",
    "chapters": [
     "newtons-laws#mass-weight"
    ]
   },
   {
    "ko": "무게 중심",
    "en": "center of gravity",
    "abbr": "",
    "def": "물체의 무게가 모두 모여 작용한다고 보아도 되는 점. 중력 가속도가 물체 전체에서 같으면 질량 중심과 일치한다.",
    "chapters": [
     "equilibrium-elasticity#cg"
    ]
   },
   {
    "ko": "물리 진자",
    "en": "physical pendulum",
    "abbr": "",
    "def": "크기가 있는 강체가 질량 중심이 아닌 회전축에 매달려 흔들리면 물리 진자(physical pendulum)다.",
    "chapters": [
     "oscillations#pendulum"
    ]
   },
   {
    "ko": "물리학",
    "en": "physics",
    "abbr": "",
    "def": "물리학(physics)은 자연 현상을 지배하는 가장 기본적인 규칙을 찾는 실험 과학이다.",
    "chapters": [
     "units-vectors#models"
    ]
   },
   {
    "ko": "미끄러짐 없이 구를",
    "en": "rolling without slipping",
    "abbr": "",
    "def": "반지름 \\(R\\)인 물체가 미끄러짐 없이 구를(rolling without slipping) 조건은 \\(v_\\text{cm} = R\\omega\\)(그리고 \\(a_\\text{cm} = R\\alpha\\))이다.",
    "chapters": [
     "rotation-dynamics#rolling"
    ]
   },
   {
    "ko": "미분 방정식",
    "en": "differential equation",
    "abbr": "",
    "def": "이런 식을 미분 방정식(differential equation)이라 하고, 처음 상태(초기 조건)가 주어지면 앞으로의 운동이 정해진다.",
    "chapters": [
     "math-tools#ode"
    ]
   },
   {
    "ko": "미시 상태",
    "en": "microscopic state",
    "abbr": "",
    "def": "거시 상태(압력, 온도, 왼쪽 칸의 분자 수 …)가 같아도 그것을 이루는 분자 배치, 곧 미시 상태(microscopic state)는 무수히 많다.",
    "chapters": [
     "second-law#entropy"
    ]
   },
   {
    "ko": "밀",
    "en": "compression",
    "abbr": "",
    "def": "종파에는 촘촘한 곳(밀(compression))과 성긴 곳(소(rarefaction))이 번갈아 생긴다.",
    "chapters": [
     "mechanical-waves#types"
    ]
   },
   {
    "ko": "밀도",
    "en": "density",
    "abbr": "",
    "def": "단위 부피당 질량 \\(\\rho = m/V\\). 단위는 kg/m³이고 물은 약 1000 kg/m³이다.",
    "chapters": [
     "fluids#pressure"
    ]
   },
   {
    "ko": "바이메탈",
    "en": "bimetallic strip",
    "abbr": "",
    "def": "팽창 계수가 다른 두 금속 띠를 붙인 바이메탈(bimetallic strip)은 가열하면 더 많이 늘어나는 금속이 바깥쪽이 되도록 휜다.",
    "chapters": [
     "temperature-heat#expansion"
    ]
   },
   {
    "ko": "반발 계수",
    "en": "coefficient of restitution",
    "abbr": "",
    "def": "충돌의 \"탄성 정도\"는 반발 계수(coefficient of restitution) \\(e\\)로 나타낸다.",
    "chapters": [
     "momentum#inelastic"
    ]
   },
   {
    "ko": "방출률",
    "en": "emissivity",
    "abbr": "",
    "def": "표면이 이상적인 흑체에 견주어 열복사를 내는 비율 \\(e\\)(0–1). 잘 흡수하는 표면일수록 잘 방출한다.",
    "chapters": [
     "temperature-heat#radiation"
    ]
   },
   {
    "ko": "배",
    "en": "antinode",
    "abbr": "",
    "def": "늘 정지한 점이 마디(N), 가장 크게 진동하는 점이 배(A)다.",
    "chapters": [
     "mechanical-waves#standing"
    ]
   },
   {
    "ko": "배기 속력",
    "en": "exhaust speed",
    "abbr": "",
    "def": "로켓에 대한 분사 기체의 속력 \\(v_\\text{ex}\\). 추력은 \\(v_\\text{ex}|dm/dt|\\), 속도 증가는 \\(v_\\text{ex}\\ln(m_0/m)\\)이다.",
    "chapters": [
     "momentum#rocket"
    ]
   },
   {
    "ko": "배음",
    "en": "harmonics",
    "abbr": "",
    "def": "기본 진동수의 정수배인 진동수 \\(f_n = nf_1\\). 배음의 상대적인 세기가 악기의 음색을 정한다.",
    "chapters": [
     "mechanical-waves#standing"
    ]
   },
   {
    "ko": "베르누이 방정식",
    "en": "Bernoulli's equation",
    "abbr": "",
    "def": "비압축성·비점성 유체의 정상 흐름에서 한 유선을 따라 \\(p + \\rho gy + \\tfrac12\\rho v^2\\)이 일정하다는 식. 유체에 적용한 에너지 보존이다.",
    "chapters": [
     "fluids#bernoulli"
    ]
   },
   {
    "ko": "벡터",
    "en": "vector",
    "abbr": "",
    "def": "크기와 방향을 함께 갖는 양. 변위, 속도, 힘이 예이며 성분끼리 더한다.",
    "chapters": [
     "units-vectors#vectors"
    ]
   },
   {
    "ko": "벡터곱",
    "en": "vector product, cross product",
    "abbr": "",
    "def": "결과가 스칼라인 스칼라곱(scalar product, dot product)과 결과가 벡터인 벡터곱(vector product, cross product)이다.",
    "chapters": [
     "units-vectors#products"
    ]
   },
   {
    "ko": "벤투리관",
    "en": "Venturi tube",
    "abbr": "",
    "def": "관의 넓은 곳과 좁은 목에 세운 관(피에조미터)의 물기둥 높이 차로 이 압력 차를 보이는 장치가 벤투리관(Venturi tube)이다.",
    "chapters": [
     "fluids#bernoulli"
    ]
   },
   {
    "ko": "변압기",
    "en": "transformer",
    "abbr": "",
    "def": "이상적인 변압기(transformer)는 에너지를 잃지 않으므로 전력도 같다.",
    "chapters": [
     "ac-circuits#transformer"
    ]
   },
   {
    "ko": "변위",
    "en": "displacement",
    "abbr": "",
    "def": "위치가 \\(x_1\\)에서 \\(x_2\\)로 바뀌었을 때 위치의 변화 \\(\\Delta x = x_2 - x_1\\)을 변위(displacement)라 한다.",
    "chapters": [
     "straight-line-motion#displacement"
    ]
   },
   {
    "ko": "변위 전류",
    "en": "displacement current",
    "abbr": "",
    "def": "이것을 변위 전류(displacement current)로 넣으면 두 면이 같은 답을 준다.",
    "chapters": [
     "em-waves#maxwell"
    ]
   },
   {
    "ko": "변형률",
    "en": "strain",
    "abbr": "",
    "def": "응력(stress)은 변형을 일으키는 단위 넓이당 힘(Pa = N/m²), 변형률(strain)은 그로 인한 변형의 비율(단위 없음)이다.",
    "chapters": [
     "equilibrium-elasticity#elastic"
    ]
   },
   {
    "ko": "보강 간섭",
    "en": "constructive interference",
    "abbr": "",
    "def": "두 파동이 같은 위상으로 겹쳐 진폭이 커지는 간섭. 같은 위상의 두 파원이면 경로차가 \\(m\\lambda\\)인 곳에서 일어난다.",
    "chapters": [
     "mechanical-waves#superposition"
    ]
   },
   {
    "ko": "보어 마그네톤",
    "en": "Bohr magneton",
    "abbr": "",
    "def": "원자 규모 자기 모멘트의 기본 단위 \\(\\mu_B = eh/4\\pi m = 9.274\\times10^{-24}\\) A·m².",
    "chapters": [
     "magnetic-sources#materials"
    ]
   },
   {
    "ko": "보존력",
    "en": "conservative force",
    "abbr": "",
    "def": "이런 힘을 보존력(conservative force)이라 한다.",
    "chapters": [
     "energy-conservation#conservative"
    ]
   },
   {
    "ko": "복사",
    "en": "radiation",
    "abbr": "",
    "def": "전도(conduction)는 물질 자체는 움직이지 않고 이웃 원자·자유 전자의 충돌로 에너지가 전해지는 것, 대류(convection)는 데워진 유체가 직접 흘러가는 것, 복사(radiation)는 전자기파로 옮겨 가는 것이다.",
    "chapters": [
     "temperature-heat#conduction"
    ]
   },
   {
    "ko": "복사압",
    "en": "radiation pressure",
    "abbr": "",
    "def": "빛이 면에 흡수되면 그 운동량을 넘겨주고, 반사되면 두 배를 넘겨준다 — 복사압(radiation pressure).",
    "chapters": [
     "em-waves#energy"
    ]
   },
   {
    "ko": "복원력",
    "en": "restoring force",
    "abbr": "",
    "def": "평형 위치에서 벗어난 물체를 다시 평형 쪽으로 되돌리는 힘을 복원력(restoring force)이라 한다.",
    "chapters": [
     "oscillations#describe"
    ]
   },
   {
    "ko": "볼츠만 상수",
    "en": "Boltzmann constant",
    "abbr": "",
    "def": "온도를 분자 하나의 에너지로 바꾸는 상수 \\(k = R/N_A = 1.381\\times10^{-23}\\) J/K.",
    "chapters": [
     "kinetic-theory-first-law#ideal-gas"
    ]
   },
   {
    "ko": "부력",
    "en": "buoyant force",
    "abbr": "",
    "def": "유체에 잠긴 물체를 유체가 위로 밀어 올리는 힘. 크기는 밀려난 유체의 무게 \\(\\rho_\\text{유체}V_\\text{잠김}g\\)와 같다.",
    "chapters": [
     "fluids#buoyancy"
    ]
   },
   {
    "ko": "부정정",
    "en": "statically indeterminate",
    "abbr": "",
    "def": "이런 구조를 부정정(statically indeterminate)이라 한다.",
    "chapters": [
     "equilibrium-elasticity#conditions"
    ]
   },
   {
    "ko": "부피 탄성률",
    "en": "bulk modulus",
    "abbr": "",
    "def": "압력을 고르게 받을 때 부피가 얼마나 줄기 어려운지 나타내는 값 \\(B = -\\Delta p/(\\Delta V/V_0)\\). 단위는 Pa이다.",
    "chapters": [
     "equilibrium-elasticity#elastic"
    ]
   },
   {
    "ko": "부피 팽창 계수",
    "en": "coefficient of volume expansion",
    "abbr": "",
    "def": "온도 1 K당 부피가 늘어나는 비율 \\(\\beta\\). \\(\\Delta V = \\beta V_0\\Delta T\\)이고 등방 고체에서는 \\(\\beta = 3\\alpha\\)이다.",
    "chapters": [
     "temperature-heat#expansion"
    ]
   },
   {
    "ko": "부피 흐름률",
    "en": "volume flow rate",
    "abbr": "",
    "def": "단위 시간에 단면을 지나는 유체의 부피 \\(Q = Av\\). 단위는 m³/s이며 비압축성 유체에서는 관을 따라 일정하다.",
    "chapters": [
     "fluids#continuity"
    ]
   },
   {
    "ko": "분극",
    "en": "polarization",
    "abbr": "",
    "def": "외부 전기장 때문에 유전체 속 양전하와 음전하의 중심이 어긋나거나 극성 분자가 정렬하는 현상. 표면에 생긴 속박 전하가 내부 전기장을 줄인다.",
    "chapters": [
     "electric-field#charge"
    ]
   },
   {
    "ko": "분기점 법칙",
    "en": "junction rule",
    "abbr": "",
    "def": "회로의 한 분기점으로 들어오는 전류의 합과 나가는 전류의 합이 같다는 키르히호프의 법칙. 전하 보존에서 나온다.",
    "chapters": [
     "current-circuits#kirchhoff"
    ]
   },
   {
    "ko": "분산",
    "en": "dispersion",
    "abbr": "",
    "def": "이렇게 색에 따라 굴절이 달라 빛이 갈라지는 것이 분산(dispersion)이다.",
    "chapters": [
     "geometric-optics#tir"
    ]
   },
   {
    "ko": "불안정 평형",
    "en": "unstable equilibrium",
    "abbr": "",
    "def": "안정 평형(stable equilibrium): \\(U\\)의 극소(\\(dU/dx = 0\\), \\(d^2U/dx^2 > 0\\)) — 조금 밀면 되돌아오는 힘. 불안정 평형(unstable equilibrium): \\(U\\)의 극대 — 조금만 밀어도 멀어진다.",
    "chapters": [
     "energy-conservation#diagram"
    ]
   },
   {
    "ko": "불확도",
    "en": "uncertainty",
    "abbr": "",
    "def": "모든 측정에는 불확도(uncertainty)가 있다.",
    "chapters": [
     "units-vectors#estimation"
    ]
   },
   {
    "ko": "블랙홀",
    "en": "black hole",
    "abbr": "",
    "def": "이것이 블랙홀(black hole)이다.",
    "chapters": [
     "gravitation#shell"
    ]
   },
   {
    "ko": "비가역 과정",
    "en": "irreversible process",
    "abbr": "",
    "def": "저절로는 거꾸로 일어나지 않는 과정. 열이 뜨거운 곳에서 차가운 곳으로 흐르는 것이 예이며, 전체 엔트로피가 늘어난다.",
    "chapters": [
     "second-law#irreversible"
    ]
   },
   {
    "ko": "비례 한계",
    "en": "proportional limit",
    "abbr": "",
    "def": "처음 직선 구간의 끝이 비례 한계(proportional limit), 하중을 없앴을 때 원래 모양으로 돌아오는 최대 응력이 탄성 한계(elastic limit)다.",
    "chapters": [
     "equilibrium-elasticity#plastic"
    ]
   },
   {
    "ko": "비보존력",
    "en": "nonconservative force",
    "abbr": "",
    "def": "한 일이 처음과 끝 위치만으로 정해지지 않고 경로에 따라 달라지는 힘. 운동 마찰력이 대표 예이며 퍼텐셜 에너지를 정할 수 없다.",
    "chapters": [
     "energy-conservation#conservative"
    ]
   },
   {
    "ko": "비압축성",
    "en": "incompressible",
    "abbr": "",
    "def": "이제 유체를 움직여 보자. 실제 흐름은 매우 복잡하므로 먼저 이상 유체(ideal fluid) — 압축되지 않고(비압축성(incompressible)) 내부 마찰(점성)이 없는 유체 — 를 생각한다.",
    "chapters": [
     "fluids#continuity"
    ]
   },
   {
    "ko": "비열",
    "en": "specific heat",
    "abbr": "",
    "def": "질량 \\(m\\)인 물체의 온도를 \\(\\Delta T\\)만큼 올리는 데 필요한 열은 질량과 온도 변화에 비례하고, 비례 상수가 물질마다 다른 비열(specific heat) \\(c\\)다.",
    "chapters": [
     "temperature-heat#heat-capacity"
    ]
   },
   {
    "ko": "비열비",
    "en": "ratio of heat capacities",
    "abbr": "",
    "def": "등압 몰 열용량과 등적 몰 열용량의 비 \\(\\gamma = C_p/C_V\\). 단원자 기체는 1.67, 공기 같은 이원자 기체는 1.40이다.",
    "chapters": [
     "kinetic-theory-first-law#processes"
    ]
   },
   {
    "ko": "비오–사바르 법칙",
    "en": "Biot–Savart law",
    "abbr": "",
    "def": "전류 조각이 만드는 자기장을 주는 법칙 \\(d\\vec B = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,d\\vec l\\times\\hat r}{r^2}\\). 도선 전체에 대해 적분해 자기장을 구한다.",
    "chapters": [
     "magnetic-sources#biot-savart"
    ]
   },
   {
    "ko": "비저항",
    "en": "resistivity",
    "abbr": "",
    "def": "많은 물질에서 전류 밀도는 전기장에 비례한다: \\(\\vec J = \\vec E/\\rho\\). 비례 상수 \\(\\rho\\)가 비저항(resistivity)(Ω·m)이고, 그 역수가 전도도 \\(\\sigma = 1/\\rho\\)다.",
    "chapters": [
     "current-circuits#resistance"
    ]
   },
   {
    "ko": "비탄성 충돌",
    "en": "inelastic collision",
    "abbr": "",
    "def": "운동 에너지가 보존되는 충돌을 탄성 충돌(elastic collision), 줄어드는 충돌을 비탄성 충돌(inelastic collision), 두 물체가 붙어서 함께 움직이는 경우를 완전 비탄성 충돌(completely inelastic collision)이라 한다.",
    "chapters": [
     "momentum#inelastic"
    ]
   },
   {
    "ko": "비틀림 저울",
    "en": "torsion balance",
    "abbr": "",
    "def": "\\(G\\)는 1798년 캐번디시가 비틀림 저울(torsion balance)로 처음 측정했다.",
    "chapters": [
     "gravitation#law"
    ]
   },
   {
    "ko": "빈 변위 법칙",
    "en": "Wien's displacement law",
    "abbr": "",
    "def": "흑체 스펙트럼이 가장 센 파장은 절대 온도에 반비례한다 — 빈 변위 법칙(Wien's displacement law)이다.",
    "chapters": [
     "temperature-heat#radiation"
    ]
   },
   {
    "ko": "사건의 지평선",
    "en": "event horizon",
    "abbr": "",
    "def": "블랙홀 중심에서 슈바르츠실트 반지름만큼 떨어진 구면. 이 안에서는 빛도 빠져나오지 못한다.",
    "chapters": [
     "gravitation#shell"
    ]
   },
   {
    "ko": "사이클로트론",
    "en": "cyclotron",
    "abbr": "",
    "def": "사이클로트론(cyclotron)은 사이클로트론 진동수가 속력과 무관하다는 성질을 이용한 입자 가속기다.",
    "chapters": [
     "magnetic-force#applications"
    ]
   },
   {
    "ko": "사이클로트론 진동수",
    "en": "cyclotron frequency",
    "abbr": "",
    "def": "균일한 자기장 속에서 전하가 원운동하는 진동수 \\(f = |q|B/2\\pi m\\). (비상대론에서) 속력이나 반지름과 무관하다.",
    "chapters": [
     "magnetic-force#force"
    ]
   },
   {
    "ko": "사인파",
    "en": "sinusoidal wave",
    "abbr": "",
    "def": "특히 사인 모양의 파동을 사인파(sinusoidal wave)라 한다.",
    "chapters": [
     "mechanical-waves#periodic"
    ]
   },
   {
    "ko": "상",
    "en": "image",
    "abbr": "",
    "def": "물체의 한 점에서 나온 광선들이 반사·굴절된 뒤 다시 한 점에 모이거나, 한 점에서 나온 것처럼 퍼지면 그 점이 상(image)이다.",
    "chapters": [
     "geometric-optics#mirrors"
    ]
   },
   {
    "ko": "상대성 원리",
    "en": "principle of relativity",
    "abbr": "",
    "def": "① 상대성 원리(principle of relativity): 물리 법칙은 모든 관성 기준틀에서 같다.",
    "chapters": [
     "relativity-quantum#postulates"
    ]
   },
   {
    "ko": "상쇄 간섭",
    "en": "destructive interference",
    "abbr": "",
    "def": "두 파동이 반대 위상으로 겹쳐 진폭이 줄어드는 간섭. 같은 위상의 두 파원이면 경로차가 \\((m+\\tfrac12)\\lambda\\)인 곳에서 일어난다.",
    "chapters": [
     "mechanical-waves#superposition"
    ]
   },
   {
    "ko": "상태 방정식",
    "en": "equation of state",
    "abbr": "",
    "def": "평형 상태에 있는 물질의 압력, 부피, 온도, 물질의 양 사이의 관계식. 이상 기체의 \\(pV = nRT\\)가 가장 간단한 예다.",
    "chapters": [
     "kinetic-theory-first-law#ideal-gas"
    ]
   },
   {
    "ko": "상태 함수",
    "en": "state function",
    "abbr": "",
    "def": "현재 상태만으로 정해지고 거쳐 온 경로와 무관한 양. 내부 에너지와 엔트로피는 상태 함수지만 열과 일은 아니다.",
    "chapters": [
     "kinetic-theory-first-law#first-law"
    ]
   },
   {
    "ko": "상호 인덕턴스",
    "en": "mutual inductance",
    "abbr": "",
    "def": "이것이 상호 인덕턴스(mutual inductance) \\(M\\)이다.",
    "chapters": [
     "induction#inductance"
    ]
   },
   {
    "ko": "선밀도",
    "en": "linear mass density",
    "abbr": "",
    "def": "줄을 원래 위치로 되돌리는 것은 장력 \\(F\\)이고, 그에 저항하는 관성은 단위 길이당 질량, 곧 선밀도(linear mass density) \\(\\mu = m/L\\)이다.",
    "chapters": [
     "mechanical-waves#speed"
    ]
   },
   {
    "ko": "선적분",
    "en": "line integral",
    "abbr": "",
    "def": "경로를 잘게 나누어 각 조각에서 벡터의 접선 성분과 길이를 곱해 더한 적분 \\(\\int\\vec F\\cdot d\\vec l\\). 일과 전위차의 계산에 쓴다.",
    "chapters": [
     "work-energy#variable"
    ]
   },
   {
    "ko": "선팽창 계수",
    "en": "coefficient of linear expansion",
    "abbr": "",
    "def": "온도 1 K당 길이가 늘어나는 비율 \\(\\alpha\\). \\(\\Delta L = \\alpha L_0\\Delta T\\)이다.",
    "chapters": [
     "temperature-heat#expansion"
    ]
   },
   {
    "ko": "선편광",
    "en": "linear polarization",
    "abbr": "",
    "def": "전기장이 한 방향으로만 진동하는 빛이 선편광(linear polarization)이다.",
    "chapters": [
     "em-waves#polarization"
    ]
   },
   {
    "ko": "성능 계수",
    "en": "coefficient of performance",
    "abbr": "",
    "def": "냉동기나 열펌프가 쓴 일에 견주어 옮긴 열의 비율. 냉동기는 \\(K = |Q_C|/|W|\\)이며, 열효율과 달리 1보다 클 수 있다.",
    "chapters": [
     "second-law#refrigerators"
    ]
   },
   {
    "ko": "성분",
    "en": "component",
    "abbr": "",
    "def": "그림으로 더하기는 직관적이지만 정확한 계산에는 성분(component)을 쓴다.",
    "chapters": [
     "units-vectors#vectors"
    ]
   },
   {
    "ko": "세기",
    "en": "intensity",
    "abbr": "",
    "def": "3차원으로 퍼지는 파동은 단위 넓이당 일률, 곧 세기(intensity) \\(I\\)(W/m²)로 기술한다.",
    "chapters": [
     "mechanical-waves#energy"
    ]
   },
   {
    "ko": "세차 운동",
    "en": "precession",
    "abbr": "",
    "def": "회전하는 물체의 회전축이 외부 토크 때문에 다른 축 둘레를 천천히 도는 운동. 빠르게 도는 팽이에서는 각속력이 \\(\\Omega = \\tau/L\\)이다.",
    "chapters": [
     "rotation-dynamics#gyro"
    ]
   },
   {
    "ko": "소",
    "en": "rarefaction",
    "abbr": "",
    "def": "종파에는 촘촘한 곳(밀(compression))과 성긴 곳(소(rarefaction))이 번갈아 생긴다.",
    "chapters": [
     "mechanical-waves#types"
    ]
   },
   {
    "ko": "소성 변형",
    "en": "plastic deformation",
    "abbr": "",
    "def": "힘을 없애도 원래 모양으로 돌아오지 않고 남는 변형. 탄성 한계를 넘는 변형력에서 생긴다.",
    "chapters": [
     "equilibrium-elasticity#plastic"
    ]
   },
   {
    "ko": "속도 선택기",
    "en": "velocity selector",
    "abbr": "",
    "def": "두 힘이 같아지는 속력의 입자만 휘지 않고 곧장 지나간다 — 속도 선택기(velocity selector)다.",
    "chapters": [
     "magnetic-force#applications"
    ]
   },
   {
    "ko": "솔레노이드",
    "en": "solenoid",
    "abbr": "",
    "def": "도선을 원통 모양으로 촘촘히 감은 것이 솔레노이드(solenoid)다.",
    "chapters": [
     "magnetic-sources#solenoid"
    ]
   },
   {
    "ko": "수직항력",
    "en": "normal force",
    "abbr": "",
    "def": "체중계가 재는 것은 사실 무게가 아니라 체중계가 우리를 떠받치는 수직항력(normal force) \\(n\\)이다.",
    "chapters": [
     "newtons-laws#mass-weight"
    ]
   },
   {
    "ko": "순간 속도",
    "en": "instantaneous velocity",
    "abbr": "",
    "def": "시간 간격을 0으로 보낼 때 평균 속도의 극한 \\(v = dx/dt\\). 위치–시간 그래프의 접선 기울기다.",
    "chapters": [
     "straight-line-motion#instantaneous"
    ]
   },
   {
    "ko": "순환 과정",
    "en": "cyclic process",
    "abbr": "",
    "def": "상태가 처음으로 돌아오는 순환 과정(cyclic process)에서는 \\(\\Delta U = 0\\)이므로 \\(Q_\\text{알짜} = W_\\text{알짜}\\)이다.",
    "chapters": [
     "kinetic-theory-first-law#first-law"
    ]
   },
   {
    "ko": "슈바르츠실트 반지름",
    "en": "Schwarzschild radius",
    "abbr": "",
    "def": "질량 \\(M\\)이 블랙홀이 되는 반지름 \\(R_S = 2GM/c^2\\). 태양 질량이면 약 3 km이다.",
    "chapters": [
     "gravitation#shell"
    ]
   },
   {
    "ko": "슈테판–볼츠만 법칙",
    "en": "Stefan–Boltzmann law",
    "abbr": "",
    "def": "넓이 \\(A\\), 절대 온도 \\(T\\)인 표면이 내는 복사의 일률은 슈테판–볼츠만 법칙(Stefan–Boltzmann law)을 따른다.",
    "chapters": [
     "temperature-heat#radiation"
    ]
   },
   {
    "ko": "스칼라",
    "en": "scalar",
    "abbr": "",
    "def": "온도 20 °C, 질량 3 kg, 시간 5 s처럼 수치 하나로 완전히 정해지는 양을 스칼라(scalar)라 한다.",
    "chapters": [
     "units-vectors#vectors"
    ]
   },
   {
    "ko": "스칼라곱",
    "en": "scalar product, dot product",
    "abbr": "",
    "def": "결과가 스칼라인 스칼라곱(scalar product, dot product)과 결과가 벡터인 벡터곱(vector product, cross product)이다.",
    "chapters": [
     "units-vectors#products"
    ]
   },
   {
    "ko": "시간 상수",
    "en": "time constant",
    "abbr": "",
    "def": "RC·RL 회로에서 변화가 진행되는 시간의 척도. \\(\\tau = RC\\) 또는 \\(L/R\\)이며, 이 시간이 지나면 남은 변화가 \\(1/e\\)(약 37%)로 준다.",
    "chapters": [
     "current-circuits#rc"
    ]
   },
   {
    "ko": "시험 전하",
    "en": "test charge",
    "abbr": "",
    "def": "전기장을 재려고 놓는 아주 작은 양전하 \\(q_0\\). 원래의 전하 분포를 흩뜨리지 않을 만큼 작아야 한다.",
    "chapters": [
     "electric-field#field"
    ]
   },
   {
    "ko": "실횻값",
    "en": "root-mean-square value",
    "abbr": "",
    "def": "교류를 제곱해 평균한 뒤 제곱근을 취한 값. 사인파에서는 \\(V_\\text{rms} = V/\\sqrt2\\)이며, 저항에서 같은 전력을 내는 직류 값과 같다.",
    "chapters": [
     "ac-circuits#ac"
    ]
   },
   {
    "ko": "아르키메데스 원리",
    "en": "Archimedes' principle",
    "abbr": "",
    "def": "유체에 전부 또는 일부가 잠긴 물체는 밀려난 유체의 무게와 같은 크기의 위쪽 힘(부력)을 받는다(아르키메데스 원리(Archimedes' principle)).",
    "chapters": [
     "fluids#buoyancy"
    ]
   },
   {
    "ko": "안정 평형",
    "en": "stable equilibrium",
    "abbr": "",
    "def": "안정 평형(stable equilibrium): \\(U\\)의 극소(\\(dU/dx = 0\\), \\(d^2U/dx^2 > 0\\)) — 조금 밀면 되돌아오는 힘. 불안정 평형(unstable equilibrium): \\(U\\)의 극대 — 조금만 밀어도 멀어진다.",
    "chapters": [
     "energy-conservation#diagram"
    ]
   },
   {
    "ko": "알짜힘",
    "en": "net force",
    "abbr": "",
    "def": "이것을 힘의 중첩 원리(superposition of forces)라 하고, 그 합을 알짜힘(net force) 또는 합력이라 부른다.",
    "chapters": [
     "newtons-laws#forces"
    ]
   },
   {
    "ko": "암페어",
    "en": "ampere",
    "abbr": "",
    "def": "2019년 이전에는 이것이 암페어(ampere)의 정의였다(지금은 기본 전하 \\(e\\)의 값으로 정의).",
    "chapters": [
     "magnetic-sources#parallel"
    ]
   },
   {
    "ko": "압력",
    "en": "pressure",
    "abbr": "",
    "def": "단위 넓이에 수직으로 작용하는 힘 \\(p = F_\\perp/A\\). 단위는 파스칼(Pa = N/m²)이다.",
    "chapters": [
     "fluids#pressure"
    ]
   },
   {
    "ko": "압력 진폭",
    "en": "pressure amplitude",
    "abbr": "",
    "def": "음파에서 압력이 평형 압력보다 가장 크게 벗어나는 양 \\(p_\\text{max} = BkA\\). 소리의 세기는 압력 진폭의 제곱에 비례한다.",
    "chapters": [
     "sound#sound-waves"
    ]
   },
   {
    "ko": "압축",
    "en": "compression",
    "abbr": "",
    "def": "음파에서 매질의 분자가 몰려 압력과 밀도가 평균보다 높은 부분.",
    "chapters": [
     "sound#sound-waves"
    ]
   },
   {
    "ko": "압축률",
    "en": "compressibility",
    "abbr": "",
    "def": "부피 탄성률의 역수 \\(1/B\\). 압력을 1 Pa 올릴 때 부피가 줄어드는 비율이다.",
    "chapters": [
     "equilibrium-elasticity#elastic"
    ]
   },
   {
    "ko": "압축비",
    "en": "compression ratio",
    "abbr": "",
    "def": "최대 부피와 최소 부피의 비 \\(r = V_\\text{max}/V_\\text{min}\\)이 압축비(compression ratio)다.",
    "chapters": [
     "second-law#heat-engines"
    ]
   },
   {
    "ko": "앙페르 고리",
    "en": "Amperian loop",
    "abbr": "",
    "def": "닫힌 경로(앙페르 고리(Amperian loop))를 따라 자기장의 접선 성분을 적분한 값은 그 경로가 둘러싼 면을 꿰뚫는 알짜 전류의 \\(\\mu_0\\)배다.",
    "chapters": [
     "magnetic-sources#ampere"
    ]
   },
   {
    "ko": "앙페르 법칙",
    "en": "Ampère's law",
    "abbr": "",
    "def": "전류의 부호는 오른손 규칙으로 정한다(네 손가락을 경로 방향으로 감을 때 엄지 방향이 +) — 앙페르 법칙(Ampère's law).",
    "chapters": [
     "magnetic-sources#ampere"
    ]
   },
   {
    "ko": "액주계",
    "en": "manometer",
    "abbr": "",
    "def": "U자관 속 액체 기둥의 높이 차로 압력을 재는 기구. 한쪽이 대기에 열려 있으면 계기 압력 \\(p - p_\\text{atm} = \\rho gh\\)를 준다.",
    "chapters": [
     "fluids#pressure"
    ]
   },
   {
    "ko": "에너지 도표",
    "en": "energy diagram",
    "abbr": "",
    "def": "이것을 에너지 도표(energy diagram)라 한다.",
    "chapters": [
     "energy-conservation#diagram"
    ]
   },
   {
    "ko": "에너지 등분배 정리",
    "en": "equipartition theorem",
    "abbr": "",
    "def": "열평형에서 에너지에 제곱꼴로 들어가는 자유도마다 분자 하나당 평균 \\(\\tfrac12kT\\)의 에너지가 배당된다는 정리.",
    "chapters": [
     "kinetic-theory-first-law#equipartition"
    ]
   },
   {
    "ko": "에너지 밀도",
    "en": "energy density",
    "abbr": "",
    "def": "단위 부피에 저장된 에너지 \\(u\\)(J/m³). 진공의 전기장은 \\(\\tfrac12\\epsilon_0E^2\\), 자기장은 \\(B^2/2\\mu_0\\)이다.",
    "chapters": [
     "capacitance#energy"
    ]
   },
   {
    "ko": "엔트로피",
    "en": "entropy",
    "abbr": "",
    "def": "계의 무질서도, 곧 가능한 미시 상태의 수 \\(w\\)를 나타내는 상태 함수 \\(S = k\\ln w\\). 가역 과정에서는 \\(dS = dQ/T\\)이고, 고립계에서는 줄지 않는다.",
    "chapters": [
     "second-law#entropy"
    ]
   },
   {
    "ko": "역률",
    "en": "power factor",
    "abbr": "",
    "def": "교류 회로의 평균 전력 \\(V_\\text{rms}I_\\text{rms}\\cos\\phi\\)에 들어가는 \\(\\cos\\phi\\). 전압과 전류의 위상차가 클수록 작다.",
    "chapters": [
     "ac-circuits#power"
    ]
   },
   {
    "ko": "역제곱 법칙",
    "en": "inverse-square law",
    "abbr": "",
    "def": "모든 방향으로 고르게 퍼지는 점음원의 일률이 \\(P\\)이면 거리 \\(r\\)의 구면 전체로 같은 에너지가 퍼지므로 \\(I = P/4\\pi r^2\\) — 역제곱 법칙(inverse-square law)이다.",
    "chapters": [
     "sound#intensity"
    ]
   },
   {
    "ko": "역학적 에너지",
    "en": "mechanical energy",
    "abbr": "",
    "def": "운동 에너지와 퍼텐셜 에너지의 합을 역학적 에너지(mechanical energy)라 한다.",
    "chapters": [
     "energy-conservation#gravity"
    ]
   },
   {
    "ko": "역학적 파동",
    "en": "mechanical wave",
    "abbr": "",
    "def": "매질을 지나가는 교란. 줄의 파동, 물결파, 음파가 예이며, 전자기파와 달리 매질이 있어야 한다.",
    "chapters": [
     "mechanical-waves#types"
    ]
   },
   {
    "ko": "열",
    "en": "heat",
    "abbr": "",
    "def": "온도 차 때문에 한 물체에서 다른 물체로 이동하는 에너지 \\(Q\\). 물체가 \"가지고 있는\" 양이 아니다.",
    "chapters": [
     "temperature-heat#temperature"
    ]
   },
   {
    "ko": "열기관",
    "en": "heat engine",
    "abbr": "",
    "def": "열을 받아 그 일부를 역학적 일로 바꾸며 같은 상태로 되풀이해 돌아오는 장치가 열기관(heat engine)이다.",
    "chapters": [
     "second-law#heat-engines"
    ]
   },
   {
    "ko": "열량 측정법",
    "en": "calorimetry",
    "abbr": "",
    "def": "단열된 그릇 안에서 뜨거운 물체와 찬 물을 섞으면 에너지 보존에 의해 받은 열과 잃은 열의 합이 0이다: \\(\\sum Q_i = 0\\). 나중 온도를 재면 모르는 비열을 구할 수 있다(열량 측정법(calorimetry)).",
    "chapters": [
     "temperature-heat#heat-capacity"
    ]
   },
   {
    "ko": "열류",
    "en": "heat current",
    "abbr": "",
    "def": "단위 시간에 흐르는 열 \\(H = dQ/dt\\). 막대를 따라 정상 상태로 전도될 때는 \\(H = kA(T_H - T_C)/L\\)이다.",
    "chapters": [
     "temperature-heat#conduction"
    ]
   },
   {
    "ko": "열응력",
    "en": "thermal stress",
    "abbr": "",
    "def": "열팽창 \\(\\alpha\\Delta T\\)만큼을 탄성 변형이 정확히 되돌려야 하므로 \\(F/A = -Y\\alpha\\Delta T\\)(11장의 영률 \\(Y\\))이다 — 이것이 열응력(thermal stress)이다.",
    "chapters": [
     "temperature-heat#expansion"
    ]
   },
   {
    "ko": "열전도도",
    "en": "thermal conductivity",
    "abbr": "",
    "def": "물질이 열을 얼마나 잘 전하는지 나타내는 값 \\(k\\). 단위는 W/(m·K)이며 금속은 크고 공기는 작다.",
    "chapters": [
     "temperature-heat#conduction"
    ]
   },
   {
    "ko": "열펌프",
    "en": "heat pump",
    "abbr": "",
    "def": "일을 써서 차가운 바깥의 열을 따뜻한 실내로 옮기는 장치. 냉동기와 같은 원리이며, 쓴 전기보다 많은 열을 낸다.",
    "chapters": [
     "second-law#refrigerators"
    ]
   },
   {
    "ko": "열평형",
    "en": "thermal equilibrium",
    "abbr": "",
    "def": "더 이상 알짜 에너지가 흐르지 않는 상태를 열평형(thermal equilibrium)이라 하고, 열평형에 있는 물체들이 공유하는 성질이 온도(temperature)다.",
    "chapters": [
     "temperature-heat#temperature"
    ]
   },
   {
    "ko": "열효율",
    "en": "thermal efficiency",
    "abbr": "",
    "def": "열기관이 받은 열 가운데 일로 바꾼 비율 \\(e = W/Q_H = 1 - |Q_C|/Q_H\\). 언제나 1보다 작다.",
    "chapters": [
     "second-law#heat-engines"
    ]
   },
   {
    "ko": "영률",
    "en": "Young's modulus",
    "abbr": "",
    "def": "잡아당기거나 누를 때 길이가 얼마나 변하기 어려운지 나타내는 값 \\(Y = \\dfrac{F_\\perp/A}{\\Delta L/L_0}\\). 단위는 Pa이다.",
    "chapters": [
     "equilibrium-elasticity#elastic"
    ]
   },
   {
    "ko": "오토 순환",
    "en": "Otto cycle",
    "abbr": "",
    "def": "가솔린 엔진의 4행정은 이상화하면 두 단열 과정과 두 등적 과정으로 이루어진 오토 순환(Otto cycle)이 된다.",
    "chapters": [
     "second-law#heat-engines"
    ]
   },
   {
    "ko": "온도",
    "en": "temperature",
    "abbr": "",
    "def": "더 이상 알짜 에너지가 흐르지 않는 상태를 열평형(thermal equilibrium)이라 하고, 열평형에 있는 물체들이 공유하는 성질이 온도(temperature)다.",
    "chapters": [
     "temperature-heat#temperature"
    ]
   },
   {
    "ko": "옴의 법칙",
    "en": "Ohm's law",
    "abbr": "",
    "def": "일정한 온도에서 많은 도체의 전류가 전압에 비례한다는 경험 법칙. 이때 \\(V = IR\\)의 저항 \\(R\\)이 전압과 무관하게 일정하다.",
    "chapters": [
     "current-circuits#resistance"
    ]
   },
   {
    "ko": "와트",
    "en": "watt",
    "abbr": "",
    "def": "SI 단위는 와트(watt), 1 W = 1 J/s. 마력은 1 hp = 746 W이고, 전력량 1 kWh = 3.6 × 10⁶ J은 에너지의 단위다.",
    "chapters": [
     "work-energy#power"
    ]
   },
   {
    "ko": "완전 비탄성 충돌",
    "en": "completely inelastic collision",
    "abbr": "",
    "def": "운동 에너지가 보존되는 충돌을 탄성 충돌(elastic collision), 줄어드는 충돌을 비탄성 충돌(inelastic collision), 두 물체가 붙어서 함께 움직이는 경우를 완전 비탄성 충돌(completely inelastic collision)이라 한다.",
    "chapters": [
     "momentum#inelastic"
    ]
   },
   {
    "ko": "외력",
    "en": "external force",
    "abbr": "",
    "def": "계 안의 물체끼리 주고받는 힘을 내력(internal force), 계 밖에서 오는 힘을 외력(external force)이라 한다.",
    "chapters": [
     "momentum#conservation"
    ]
   },
   {
    "ko": "용수철 상수",
    "en": "spring constant, force constant",
    "abbr": "",
    "def": "\\(k\\)는 용수철 상수(spring constant, force constant)로 단위는 N/m이며, 클수록 뻣뻣하다.",
    "chapters": [
     "work-energy#spring"
    ]
   },
   {
    "ko": "운동 기전력",
    "en": "motional emf",
    "abbr": "",
    "def": "자기장 속에서 도선이 움직일 때 생기는 기전력을 운동 기전력(motional emf)이라 한다.",
    "chapters": [
     "induction#motional"
    ]
   },
   {
    "ko": "운동 마찰력",
    "en": "kinetic friction",
    "abbr": "",
    "def": "미끄러지는 두 면 사이에서 상대 운동을 방해하는 마찰력. 크기는 \\(f_k = \\mu_k n\\)으로, 속력에 거의 무관하다.",
    "chapters": [
     "applying-newton#friction"
    ]
   },
   {
    "ko": "운동 에너지",
    "en": "kinetic energy",
    "abbr": "",
    "def": "물체가 움직이기 때문에 갖는 에너지 \\(K = \\tfrac12mv^2\\). 알짜힘이 한 일만큼 변한다.",
    "chapters": [
     "work-energy#kinetic"
    ]
   },
   {
    "ko": "운동량",
    "en": "momentum",
    "abbr": "",
    "def": "질량과 속도의 곱 \\(\\vec p = m\\vec v\\). 알짜 외력이 없으면 계의 총운동량이 보존된다.",
    "chapters": [
     "momentum#impulse"
    ]
   },
   {
    "ko": "원 궤도",
    "en": "circular orbit",
    "abbr": "",
    "def": "이것이 원 궤도(circular orbit)다.",
    "chapters": [
     "gravitation#satellites"
    ]
   },
   {
    "ko": "원거리력",
    "en": "long-range force",
    "abbr": "",
    "def": "두 물체가 맞닿아야 생기는 접촉력(contact force)과, 떨어져 있어도 작용하는 원거리력(long-range force)이다.",
    "chapters": [
     "newtons-laws#forces"
    ]
   },
   {
    "ko": "위상",
    "en": "phase",
    "abbr": "",
    "def": "\\(\\omega t + \\phi\\)를 위상(phase), \\(\\phi\\)를 위상 상수(phase constant)라 한다.",
    "chapters": [
     "oscillations#shm"
    ]
   },
   {
    "ko": "위상 공간",
    "en": "phase space",
    "abbr": "",
    "def": "위치와 속도(또는 운동량)를 축으로 잡은 공간. 단순 조화 운동은 \\((x, v/\\omega)\\) 평면에서 반지름 \\(A\\)인 원을 그린다.",
    "chapters": [
     "oscillations#shm"
    ]
   },
   {
    "ko": "위상 상수",
    "en": "phase constant",
    "abbr": "",
    "def": "\\(\\omega t + \\phi\\)를 위상(phase), \\(\\phi\\)를 위상 상수(phase constant)라 한다.",
    "chapters": [
     "oscillations#shm"
    ]
   },
   {
    "ko": "위치 벡터",
    "en": "position vector",
    "abbr": "",
    "def": "평면 위의 점은 원점에서 그 점까지의 위치 벡터(position vector) \\(\\vec r = x\\hat\\imath + y\\hat\\jmath\\)로 나타낸다.",
    "chapters": [
     "motion-2d#vectors"
    ]
   },
   {
    "ko": "유도 기전력",
    "en": "induced emf",
    "abbr": "",
    "def": "\\(N\\)번 감은 코일이면 \\(N\\)배 — 패러데이 법칙(Faraday's law). 이렇게 생기는 기전력을 유도 기전력(induced emf)이라 한다.",
    "chapters": [
     "induction#faraday"
    ]
   },
   {
    "ko": "유도 대전",
    "en": "charging by induction",
    "abbr": "",
    "def": "이를 이용해 접촉하지 않고 도체를 대전시키는 방법이 유도 대전(charging by induction)이다.",
    "chapters": [
     "electric-field#charge"
    ]
   },
   {
    "ko": "유도 전기장",
    "en": "induced electric field",
    "abbr": "",
    "def": "변하는 자기 선속이 만드는 전기장. 정전기장과 달리 닫힌 고리를 이루며 보존력이 아니다.",
    "chapters": [
     "induction#induced-e"
    ]
   },
   {
    "ko": "유도 전하",
    "en": "induced charge",
    "abbr": "",
    "def": "장이 분자들을 정렬시킨다(분극). 내부에서는 이웃한 +와 −가 상쇄되지만, 판에 닿은 두 표면에는 판과 반대 부호의 유도 전하(induced charge) \\(\\mp\\sigma_i\\)가 남는다.",
    "chapters": [
     "capacitance#dielectrics"
    ]
   },
   {
    "ko": "유동 속력",
    "en": "drift speed",
    "abbr": "",
    "def": "전기장 속에서 전하 운반자가 평균적으로 나아가는 속력 \\(v_d = J/nq\\). 구리 도선에서는 보통 1초에 1 mm도 되지 않는다.",
    "chapters": [
     "current-circuits#current"
    ]
   },
   {
    "ko": "유선",
    "en": "streamline",
    "abbr": "",
    "def": "정상 흐름에서 유체 입자가 지나는 경로를 유선(streamline)이라 하며, 유선은 서로 교차하지 않는다.",
    "chapters": [
     "fluids#continuity"
    ]
   },
   {
    "ko": "유전 상수",
    "en": "dielectric constant",
    "abbr": "",
    "def": "판 사이를 채우는 절연체를 유전체(dielectric)라 하고, 용량이 커지는 배율을 유전 상수(dielectric constant) \\(K\\)라 한다.",
    "chapters": [
     "capacitance#dielectrics"
    ]
   },
   {
    "ko": "유전율",
    "en": "permittivity",
    "abbr": "",
    "def": "전기장 속 물질의 성질을 나타내는 상수 \\(\\epsilon = K\\epsilon_0\\). \\(K\\)는 유전 상수다.",
    "chapters": [
     "capacitance#dielectrics"
    ]
   },
   {
    "ko": "유전체",
    "en": "dielectric",
    "abbr": "",
    "def": "판 사이를 채우는 절연체를 유전체(dielectric)라 하고, 용량이 커지는 배율을 유전 상수(dielectric constant) \\(K\\)라 한다.",
    "chapters": [
     "capacitance#dielectrics"
    ]
   },
   {
    "ko": "유체",
    "en": "fluid",
    "abbr": "",
    "def": "고체와 달리 유체(fluid)는 모양을 유지하지 못하고 흐른다.",
    "chapters": [
     "fluids#pressure"
    ]
   },
   {
    "ko": "유효숫자",
    "en": "significant figures",
    "abbr": "",
    "def": "측정값에서 의미 있는 숫자를 유효숫자(significant figures)라 한다.",
    "chapters": [
     "units-vectors#estimation"
    ]
   },
   {
    "ko": "융해열",
    "en": "heat of fusion",
    "abbr": "",
    "def": "고체 1 kg을 같은 온도의 액체로 녹이는 데 드는 열 \\(L_f\\). 얼음은 0 °C에서 \\(3.34\\times10^5\\) J/kg이다.",
    "chapters": [
     "temperature-heat#phase"
    ]
   },
   {
    "ko": "음색",
    "en": "timbre",
    "abbr": "",
    "def": "음높이는 주로 진동수, 소리의 크기는 압력 진폭, 음색(timbre)은 배음 구성으로 정해진다.",
    "chapters": [
     "sound#sound-waves"
    ]
   },
   {
    "ko": "음속 폭음",
    "en": "sonic boom",
    "abbr": "",
    "def": "초음속 물체가 만든 원뿔 모양 충격파가 지나갈 때 들리는 큰 소리. 음속을 넘는 순간에만 나는 것이 아니라 비행하는 내내 지면을 쓸고 간다.",
    "chapters": [
     "sound#doppler"
    ]
   },
   {
    "ko": "음파",
    "en": "sound wave",
    "abbr": "",
    "def": "음파(sound wave)는 매질을 통해 전해지는 종파(longitudinal wave)다.",
    "chapters": [
     "sound#sound-waves"
    ]
   },
   {
    "ko": "응력",
    "en": "stress",
    "abbr": "",
    "def": "응력(stress)은 변형을 일으키는 단위 넓이당 힘(Pa = N/m²), 변형률(strain)은 그로 인한 변형의 비율(단위 없음)이다.",
    "chapters": [
     "equilibrium-elasticity#elastic"
    ]
   },
   {
    "ko": "응력–변형률 곡선",
    "en": "stress–strain curve",
    "abbr": "",
    "def": "시편을 계속 당기며 응력과 변형률을 그리면 응력–변형률 곡선(stress–strain curve)을 얻는다.",
    "chapters": [
     "equilibrium-elasticity#plastic"
    ]
   },
   {
    "ko": "이동 거리",
    "en": "distance traveled",
    "abbr": "",
    "def": "변위는 부호(방향)를 가진 양이고, 실제로 지나온 길의 길이인 이동 거리(distance traveled)와 다르다.",
    "chapters": [
     "straight-line-motion#displacement"
    ]
   },
   {
    "ko": "이상 기체",
    "en": "ideal gas",
    "abbr": "",
    "def": "분자 사이의 힘과 분자 자체의 부피를 무시할 수 있는 묽은 기체 — 이상 기체(ideal gas) — 는 다음을 따른다.",
    "chapters": [
     "kinetic-theory-first-law#ideal-gas"
    ]
   },
   {
    "ko": "이상 유체",
    "en": "ideal fluid",
    "abbr": "",
    "def": "이제 유체를 움직여 보자. 실제 흐름은 매우 복잡하므로 먼저 이상 유체(ideal fluid) — 압축되지 않고(비압축성(incompressible)) 내부 마찰(점성)이 없는 유체 — 를 생각한다.",
    "chapters": [
     "fluids#continuity"
    ]
   },
   {
    "ko": "이상 팽창",
    "en": "anomalous expansion",
    "abbr": "",
    "def": "물이 0–4 °C 구간에서 온도가 오를수록 오히려 부피가 줄어드는 현상. 호수가 표면부터 어는 까닭이다.",
    "chapters": [
     "temperature-heat#expansion"
    ]
   },
   {
    "ko": "인덕터",
    "en": "inductor",
    "abbr": "",
    "def": "전류가 변할 때 이를 방해하는 자체 유도 기전력 \\(-L\\,dI/dt\\)을 내도록 만든 코일. 에너지 \\(\\tfrac12LI^2\\)을 자기장에 저장한다.",
    "chapters": [
     "induction#inductance"
    ]
   },
   {
    "ko": "일",
    "en": "work",
    "abbr": "",
    "def": "일상어의 \"일\"과 물리학의 일(work)은 다르다.",
    "chapters": [
     "work-energy#work"
    ]
   },
   {
    "ko": "일률",
    "en": "power",
    "abbr": "",
    "def": "일을 하는 빠르기를 일률(power)이라 한다.",
    "chapters": [
     "work-energy#power"
    ]
   },
   {
    "ko": "일함수",
    "en": "work function",
    "abbr": "",
    "def": "금속 표면에서 전자 하나를 떼어 내는 데 드는 최소 에너지. 광전 효과에서 \\(K_\\text{max} = hf - W\\)의 \\(W\\)이다.",
    "chapters": [
     "relativity-quantum#photons"
    ]
   },
   {
    "ko": "임계 감쇠",
    "en": "critical damping",
    "abbr": "",
    "def": "임계 감쇠(critical damping) \\(b = 2\\sqrt{km}\\): 진동하지 않고 가장 빨리 평형으로 돌아간다.",
    "chapters": [
     "oscillations#damped"
    ]
   },
   {
    "ko": "임계각",
    "en": "critical angle",
    "abbr": "",
    "def": "그때의 입사각이 임계각(critical angle)이고, 그보다 크면 빛이 하나도 빠져나가지 못하고 전부 반사된다 — 전반사(total internal reflection).",
    "chapters": [
     "geometric-optics#tir"
    ]
   },
   {
    "ko": "임피던스",
    "en": "impedance",
    "abbr": "",
    "def": "교류 회로에서 전압 진폭과 전류 진폭의 비 \\(Z = V/I\\). RLC 직렬 회로에서는 \\(\\sqrt{R^2 + (X_L - X_C)^2}\\)이고 단위는 Ω이다.",
    "chapters": [
     "ac-circuits#rlc"
    ]
   },
   {
    "ko": "자기 감수율",
    "en": "magnetic susceptibility",
    "abbr": "",
    "def": "물질 속 장은 \\(B = K_mB_0\\), \\(K_m = 1 + \\chi_m\\)(\\(K_m\\): 비투자율, \\(\\chi_m\\): 자기 감수율(magnetic susceptibility))로 쓴다.",
    "chapters": [
     "magnetic-sources#materials"
    ]
   },
   {
    "ko": "자기 구역",
    "en": "magnetic domain",
    "abbr": "",
    "def": "강자성(ferromagnetism) 물질에서는 이웃 원자의 모멘트를 나란히 세우는 양자역학적 상호 작용이 있어, 수천억 개의 원자가 한 방향으로 정렬한 자기 구역(magnetic domain)을 이룬다.",
    "chapters": [
     "magnetic-sources#materials"
    ]
   },
   {
    "ko": "자기 선속",
    "en": "magnetic flux",
    "abbr": "",
    "def": "면을 지나는 자기장의 양 \\(\\Phi_B = \\int\\vec B\\cdot d\\vec A\\). 단위는 웨버(Wb = T·m²)이며, 그 시간 변화가 유도 기전력을 만든다.",
    "chapters": [
     "magnetic-force#field"
    ]
   },
   {
    "ko": "자기 쌍극자 모멘트",
    "en": "magnetic dipole moment",
    "abbr": "",
    "def": "전류 고리의 자기적 세기와 방향을 나타내는 벡터 \\(\\vec\\mu = NI\\vec A\\). 자기장 속에서 토크 \\(\\vec\\mu\\times\\vec B\\)를 받는다.",
    "chapters": [
     "magnetic-force#wire"
    ]
   },
   {
    "ko": "자기 홀극",
    "en": "magnetic monopole",
    "abbr": "",
    "def": "고립된 자기 \"전하\", 곧 자기 홀극(magnetic monopole)은 지금까지 한 번도 발견되지 않았다.",
    "chapters": [
     "magnetic-force#field"
    ]
   },
   {
    "ko": "자기장",
    "en": "magnetic field",
    "abbr": "",
    "def": "움직이는 전하나 전류가 주위 공간에 만들고, 다른 움직이는 전하에 힘 \\(q\\vec v\\times\\vec B\\)를 주는 장. 단위는 테슬라(T)이다.",
    "chapters": [
     "magnetic-force#field"
    ]
   },
   {
    "ko": "자유 낙하",
    "en": "free fall",
    "abbr": "",
    "def": "위로 던지든 아래로 던지든, 공중에 있는 동안의 운동을 자유 낙하(free fall)라 한다.",
    "chapters": [
     "straight-line-motion#free-fall"
    ]
   },
   {
    "ko": "자유 물체도",
    "en": "free-body diagram",
    "abbr": "",
    "def": "뉴턴 법칙을 문제에 쓸 때 가장 중요한 도구가 자유 물체도(free-body diagram)다.",
    "chapters": [
     "newtons-laws#fbd"
    ]
   },
   {
    "ko": "자유단",
    "en": "free end",
    "abbr": "",
    "def": "고리에 걸려 자유롭게 미끄러지는 자유단(free end)에서는 끝이 펄스 높이의 두 배까지 튀어 올랐다가 같은 쪽 펄스를 돌려보낸다.",
    "chapters": [
     "mechanical-waves#superposition"
    ]
   },
   {
    "ko": "자유도",
    "en": "degree of freedom",
    "abbr": "",
    "def": "분자의 에너지가 \\(\\tfrac12mv_x^2\\), \\(\\tfrac12I\\omega^2\\)처럼 속도(또는 좌표)의 제곱 항으로 쓰일 때, 그런 독립적인 항 하나하나를 자유도(degree of freedom)라 한다.",
    "chapters": [
     "kinetic-theory-first-law#equipartition"
    ]
   },
   {
    "ko": "자이로스코프",
    "en": "gyroscope",
    "abbr": "",
    "def": "빠르게 도는 원판의 축이 방향을 유지하려는 성질을 이용한 장치. 토크를 받으면 축이 쓰러지지 않고 세차 운동을 한다.",
    "chapters": [
     "rotation-dynamics#gyro"
    ]
   },
   {
    "ko": "자체 인덕턴스",
    "en": "self-inductance",
    "abbr": "",
    "def": "그런데 코일 1 자신을 지나는 선속도 변하므로, 코일 1에도 기전력이 생긴다 — 자체 인덕턴스(self-inductance) \\(L\\). 렌츠 법칙에 따라 이 기전력은 전류의 변화를 거스른다.",
    "chapters": [
     "induction#inductance"
    ]
   },
   {
    "ko": "작업 물질",
    "en": "working substance",
    "abbr": "",
    "def": "열기관 속에서 순환 과정을 겪는 물질(물, 공기–연료 혼합물)을 작업 물질(working substance)이라 한다.",
    "chapters": [
     "second-law#heat-engines"
    ]
   },
   {
    "ko": "작용–반작용 쌍",
    "en": "action–reaction pair",
    "abbr": "",
    "def": "두 물체가 서로에게 주는, 크기가 같고 방향이 반대인 두 힘. 서로 다른 물체에 작용하므로 상쇄되지 않는다.",
    "chapters": [
     "newtons-laws#third-law"
    ]
   },
   {
    "ko": "작용선",
    "en": "line of action",
    "abbr": "",
    "def": "축에서 힘의 작용선(line of action)까지의 수직 거리 \\(l = r\\sin\\phi\\)를 지레팔(lever arm, moment arm)이라 한다.",
    "chapters": [
     "rotation-dynamics#torque"
    ]
   },
   {
    "ko": "잠열",
    "en": "latent heat",
    "abbr": "",
    "def": "단위 질량이 상을 바꾸는 데 드는 열을 잠열(latent heat)이라 한다.",
    "chapters": [
     "temperature-heat#phase"
    ]
   },
   {
    "ko": "장동",
    "en": "nutation",
    "abbr": "",
    "def": "세차 운동을 하는 팽이의 축이 위아래로 작게 끄덕이는 운동.",
    "chapters": [
     "rotation-dynamics#gyro"
    ]
   },
   {
    "ko": "장력",
    "en": "tension",
    "abbr": "",
    "def": "줄이 물체를 당기는 힘을 장력(tension)이라 한다.",
    "chapters": [
     "applying-newton#equilibrium"
    ]
   },
   {
    "ko": "저감쇠",
    "en": "underdamping",
    "abbr": "",
    "def": "저감쇠(underdamping) \\(b < 2\\sqrt{km}\\): 진동하며 줄어든다.",
    "chapters": [
     "oscillations#damped"
    ]
   },
   {
    "ko": "저항",
    "en": "resistance",
    "abbr": "",
    "def": "많은 물질에서 전류 밀도는 전기장에 비례한다: \\(\\vec J = \\vec E/\\rho\\). 비례 상수 \\(\\rho\\)가 비저항(resistivity)(Ω·m)이고, 그 역수가 전도도 \\(\\sigma = 1/\\rho\\)다.",
    "chapters": [
     "current-circuits#resistance"
    ]
   },
   {
    "ko": "저항력",
    "en": "drag force",
    "abbr": "",
    "def": "유체(공기·물) 속을 움직이는 물체는 속도 반대 방향의 저항력(drag force)을 받는다.",
    "chapters": [
     "applying-newton#drag"
    ]
   },
   {
    "ko": "전기 선속",
    "en": "electric flux",
    "abbr": "",
    "def": "표면을 통과해 \"흘러 나가는\" 전기장의 양을 전기 선속(electric flux)이라 한다(유체 14장의 부피 흐름률과 같은 수학이다). 결론부터 말하면, 닫힌 면에서 나가는 알짜 선속은 안에 든 알짜 전하에만 비례한다.",
    "chapters": [
     "gauss-law#charge-flux"
    ]
   },
   {
    "ko": "전기 쌍극자",
    "en": "electric dipole",
    "abbr": "",
    "def": "크기가 같고 부호가 반대인 두 전하 \\(\\pm q\\)가 거리 \\(d\\)만큼 떨어진 것을 전기 쌍극자(electric dipole)라 한다.",
    "chapters": [
     "electric-field#dipole"
    ]
   },
   {
    "ko": "전기 쌍극자 모멘트",
    "en": "electric dipole moment",
    "abbr": "",
    "def": "쌍극자의 세기와 방향은 음전하에서 양전하를 향하는 전기 쌍극자 모멘트(electric dipole moment) \\(\\vec p\\)로 나타낸다.",
    "chapters": [
     "electric-field#dipole"
    ]
   },
   {
    "ko": "전기 용량",
    "en": "capacitance",
    "abbr": "",
    "def": "전하를 2배로 하면 장이 2배, 전위차도 2배가 되므로 \\(Q\\)와 \\(V\\)는 비례하고, 그 비례 상수가 전기 용량(capacitance)이다.",
    "chapters": [
     "capacitance#capacitors"
    ]
   },
   {
    "ko": "전기력선",
    "en": "electric field line",
    "abbr": "",
    "def": "전기장을 그림으로 나타내는 방법이 전기력선(electric field line)이다.",
    "chapters": [
     "electric-field#field"
    ]
   },
   {
    "ko": "전기장",
    "en": "electric field",
    "abbr": "",
    "def": "떨어져 있는 전하가 어떻게 서로 힘을 미칠까? 패러데이는 전하가 주위 공간에 전기장(electric field)을 만들고, 다른 전하는 자기가 있는 곳의 전기장에서 힘을 받는다고 생각했다.",
    "chapters": [
     "electric-field#field"
    ]
   },
   {
    "ko": "전단 탄성률",
    "en": "shear modulus",
    "abbr": "",
    "def": "면을 따라 비트는 힘에 물체가 버티는 정도 \\(S = \\dfrac{F_\\parallel/A}{x/h}\\). 유체는 정지 상태에서 전단에 버티지 못한다.",
    "chapters": [
     "equilibrium-elasticity#elastic"
    ]
   },
   {
    "ko": "전도",
    "en": "conduction",
    "abbr": "",
    "def": "전도(conduction)는 물질 자체는 움직이지 않고 이웃 원자·자유 전자의 충돌로 에너지가 전해지는 것, 대류(convection)는 데워진 유체가 직접 흘러가는 것, 복사(radiation)는 전자기파로 옮겨 가는 것이다.",
    "chapters": [
     "temperature-heat#conduction"
    ]
   },
   {
    "ko": "전류",
    "en": "electric current",
    "abbr": "",
    "def": "단면을 지나는 전하의 흐름률이 전류(electric current)다.",
    "chapters": [
     "current-circuits#current"
    ]
   },
   {
    "ko": "전류 밀도",
    "en": "current density",
    "abbr": "",
    "def": "단위 단면적을 지나는 전류 \\(J = I/A = nqv_d\\). 단위는 A/m²이다.",
    "chapters": [
     "current-circuits#current"
    ]
   },
   {
    "ko": "전반사",
    "en": "total internal reflection",
    "abbr": "",
    "def": "그때의 입사각이 임계각(critical angle)이고, 그보다 크면 빛이 하나도 빠져나가지 못하고 전부 반사된다 — 전반사(total internal reflection).",
    "chapters": [
     "geometric-optics#tir"
    ]
   },
   {
    "ko": "전압",
    "en": "voltage",
    "abbr": "",
    "def": "두 점 사이의 전위차. 단위 전하를 옮길 때의 퍼텐셜 에너지 변화이며 단위는 볼트(V = J/C)이다.",
    "chapters": [
     "electric-potential#potential"
    ]
   },
   {
    "ko": "전위",
    "en": "electric potential",
    "abbr": "",
    "def": "\\(q_0\\)로 나눈 양은 시험 전하와 상관없이 그 위치만의 성질이 되는데, 이것이 전위(electric potential)다.",
    "chapters": [
     "electric-potential#potential"
    ]
   },
   {
    "ko": "전자볼트",
    "en": "electron volt",
    "abbr": "",
    "def": "원자·핵물리에서는 에너지 단위로 전자볼트(electron volt)를 쓴다.",
    "chapters": [
     "electric-potential#potential"
    ]
   },
   {
    "ko": "전하",
    "en": "electric charge",
    "abbr": "",
    "def": "이런 관찰로부터 전하(electric charge)에는 두 종류가 있고, 같은 종류끼리는 밀고 다른 종류끼리는 당긴다는 것을 안다.",
    "chapters": [
     "electric-field#charge"
    ]
   },
   {
    "ko": "전하 보존 법칙",
    "en": "conservation of charge",
    "abbr": "",
    "def": "전하 보존 법칙(conservation of charge): 고립계의 알짜 전하는 언제나 일정하다.",
    "chapters": [
     "electric-field#charge"
    ]
   },
   {
    "ko": "전하의 양자화",
    "en": "quantization of charge",
    "abbr": "",
    "def": "전하의 양자화(quantization of charge): 모든 물체의 전하는 기본 전하(elementary charge) \\(e = 1.602\\times10^{-19}\\) C의 정수배다.",
    "chapters": [
     "electric-field#charge"
    ]
   },
   {
    "ko": "전환점",
    "en": "turning point",
    "abbr": "",
    "def": "전환점(turning point): \\(U(x) = E\\)인 점. 속력이 0이 되고 운동 방향이 바뀐다.",
    "chapters": [
     "energy-conservation#diagram"
    ]
   },
   {
    "ko": "절대 압력",
    "en": "absolute pressure",
    "abbr": "",
    "def": "이것을 계기 압력(gauge pressure) \\(p - p_\\text{atm}\\)이라 하고, 진공을 기준으로 잰 \\(p\\)를 절대 압력(absolute pressure)이라 한다.",
    "chapters": [
     "fluids#pressure"
    ]
   },
   {
    "ko": "절대 영도",
    "en": "absolute zero",
    "abbr": "",
    "def": "과학에서 쓰는 켈빈 눈금(Kelvin scale)은 절대 영도(absolute zero)에서 0이고 눈금 간격은 섭씨와 같다.",
    "chapters": [
     "temperature-heat#temperature"
    ]
   },
   {
    "ko": "절연 내력",
    "en": "dielectric strength",
    "abbr": "",
    "def": "장이 너무 세면 유전체의 분자에서 전자가 뜯겨 나가 갑자기 전류가 흐른다 — 절연 파괴(dielectric breakdown). 그 직전의 최대 장이 절연 내력(dielectric strength)이고, 축전기의 최대 전압은 (절연 내력) × (두께)다.",
    "chapters": [
     "capacitance#dielectrics"
    ]
   },
   {
    "ko": "절연 파괴",
    "en": "dielectric breakdown",
    "abbr": "",
    "def": "장이 너무 세면 유전체의 분자에서 전자가 뜯겨 나가 갑자기 전류가 흐른다 — 절연 파괴(dielectric breakdown). 그 직전의 최대 장이 절연 내력(dielectric strength)이고, 축전기의 최대 전압은 (절연 내력) × (두께)다.",
    "chapters": [
     "capacitance#dielectrics"
    ]
   },
   {
    "ko": "절연체",
    "en": "insulator",
    "abbr": "",
    "def": "금속처럼 전자 일부가 원자에 묶이지 않고 물질 속을 자유롭게 움직이는 물질이 도체(conductor), 유리·플라스틱·고무처럼 전자가 원자에 단단히 묶인 물질이 절연체(insulator)다.",
    "chapters": [
     "electric-field#charge"
    ]
   },
   {
    "ko": "점성",
    "en": "viscosity",
    "abbr": "",
    "def": "실제 유체에는 이웃한 층 사이의 내부 마찰, 곧 점성(viscosity)이 있다.",
    "chapters": [
     "fluids#viscosity"
    ]
   },
   {
    "ko": "접두사",
    "en": "prefix",
    "abbr": "",
    "def": "아주 크거나 작은 값에는 10의 거듭제곱을 뜻하는 접두사(prefix)를 붙인다.",
    "chapters": [
     "units-vectors#units"
    ]
   },
   {
    "ko": "접촉력",
    "en": "contact force",
    "abbr": "",
    "def": "두 물체가 맞닿아야 생기는 접촉력(contact force)과, 떨어져 있어도 작용하는 원거리력(long-range force)이다.",
    "chapters": [
     "newtons-laws#forces"
    ]
   },
   {
    "ko": "정규 모드",
    "en": "normal modes",
    "abbr": "",
    "def": "계의 모든 부분이 같은 진동수로 진동하는 운동. 양 끝이 고정된 줄에서는 정상파 하나하나가 정규 모드다.",
    "chapters": [
     "mechanical-waves#standing"
    ]
   },
   {
    "ko": "정류자",
    "en": "commutator",
    "abbr": "",
    "def": "직류 전동기와 발전기에서 반 바퀴마다 코일의 전류 연결을 바꾸는 부품. 토크나 기전력의 방향이 한쪽으로 유지되게 한다.",
    "chapters": [
     "magnetic-force#wire"
    ]
   },
   {
    "ko": "정상 상태",
    "en": "steady state",
    "abbr": "",
    "def": "에너지나 물질이 계속 흐르지만 각 점의 상태가 시간에 따라 변하지 않는 상태. 열평형과는 다르다.",
    "chapters": [
     "temperature-heat#conduction"
    ]
   },
   {
    "ko": "정상 흐름",
    "en": "steady flow",
    "abbr": "",
    "def": "각 점의 속도가 시간에 따라 변하지 않는 흐름을 정상 흐름(steady flow)이라 한다.",
    "chapters": [
     "fluids#continuity"
    ]
   },
   {
    "ko": "정상파",
    "en": "standing wave",
    "abbr": "",
    "def": "진폭이 같고 반대로 가는 두 사인파의 합은 더 이상 진행하지 않는 정상파(standing wave)가 된다.",
    "chapters": [
     "mechanical-waves#standing"
    ]
   },
   {
    "ko": "정수압 역설",
    "en": "hydrostatic paradox",
    "abbr": "",
    "def": "바닥의 압력이 그릇의 모양이나 담긴 물의 양과 상관없이 수면에서의 깊이만으로 정해진다는 사실.",
    "chapters": [
     "fluids#pressure"
    ]
   },
   {
    "ko": "정적 평형",
    "en": "static equilibrium",
    "abbr": "",
    "def": "특히 처음에 정지해 있어 계속 정지하는 경우를 정적 평형(static equilibrium)이라 한다.",
    "chapters": [
     "equilibrium-elasticity#conditions"
    ]
   },
   {
    "ko": "정적분",
    "en": "definite integral",
    "abbr": "",
    "def": "조각을 한없이 잘게 하면 정적분(definite integral)이 된다.",
    "chapters": [
     "math-tools#integral"
    ]
   },
   {
    "ko": "정전기 차폐",
    "en": "electrostatic shielding",
    "abbr": "",
    "def": "이것이 정전기 차폐(electrostatic shielding)이고, 금속 그물로 감싼 방이 패러데이 상자(Faraday cage)다.",
    "chapters": [
     "gauss-law#conductors"
    ]
   },
   {
    "ko": "정전기 평형",
    "en": "electrostatic equilibrium",
    "abbr": "",
    "def": "그러므로 전하가 더 이상 움직이지 않는 정전기 평형(electrostatic equilibrium)에서는 도체 속의 전기장이 0이다.",
    "chapters": [
     "gauss-law#conductors"
    ]
   },
   {
    "ko": "정지 궤도",
    "en": "geostationary orbit",
    "abbr": "",
    "def": "적도 위에서 지구 자전과 같은 주기로 돌아, 지상에서 보면 멈춰 있는 듯한 원궤도. 지구 중심에서 약 42,200 km 떨어져 있다.",
    "chapters": [
     "gravitation#satellites"
    ]
   },
   {
    "ko": "정지 마찰력",
    "en": "static friction",
    "abbr": "",
    "def": "미끄러지지 않는 두 면 사이에서 미끄러짐을 막는 마찰력. 필요한 만큼만 작용하며 최댓값은 \\(\\mu_s n\\)이다.",
    "chapters": [
     "applying-newton#friction"
    ]
   },
   {
    "ko": "제곱 평균 제곱근 속력",
    "en": "root-mean-square speed",
    "abbr": "",
    "def": "분자 속력의 제곱을 평균해 제곱근을 취한 값 \\(v_\\text{rms} = \\sqrt{3kT/m} = \\sqrt{3RT/M}\\).",
    "chapters": [
     "kinetic-theory-first-law#kinetic"
    ]
   },
   {
    "ko": "조절",
    "en": "accommodation",
    "abbr": "",
    "def": "수정체 둘레의 근육이 렌즈를 두껍게 해 가까운 물체에 초점을 맞춘다(조절(accommodation)). 선명하게 볼 수 있는 가장 먼 점이 원점, 가장 가까운 점이 근점이다.",
    "chapters": [
     "geometric-optics#instruments"
    ]
   },
   {
    "ko": "종단 속도",
    "en": "terminal speed",
    "abbr": "",
    "def": "떨어지는 물체의 저항력이 무게와 같아져 더 빨라지지 않는 속도.",
    "chapters": [
     "applying-newton#drag"
    ]
   },
   {
    "ko": "종파",
    "en": "longitudinal wave",
    "abbr": "",
    "def": "매질의 변위가 파동의 진행 방향에 수직이면 횡파(transverse wave), 나란하면 종파(longitudinal wave)다.",
    "chapters": [
     "mechanical-waves#types"
    ]
   },
   {
    "ko": "주기",
    "en": "period",
    "abbr": "",
    "def": "진동이나 회전이 한 번 되풀이되는 데 걸리는 시간 \\(T = 1/f\\).",
    "chapters": [
     "oscillations#describe"
    ]
   },
   {
    "ko": "주기 운동",
    "en": "periodic motion",
    "abbr": "",
    "def": "이러한 운동이 주기 운동(periodic motion) 또는 진동(oscillation)이다.",
    "chapters": [
     "oscillations#describe"
    ]
   },
   {
    "ko": "주기적 파동",
    "en": "periodic wave",
    "abbr": "",
    "def": "줄의 끝을 단순 조화 운동으로 계속 흔들면 줄의 모든 부분이 같은 진동수로 진동하는 주기적 파동(periodic wave)이 생긴다.",
    "chapters": [
     "mechanical-waves#periodic"
    ]
   },
   {
    "ko": "주위",
    "en": "surroundings",
    "abbr": "",
    "def": "열역학에서는 관심 있는 물체(대개 기체)를 계(system), 나머지를 주위(surroundings)라 한다.",
    "chapters": [
     "kinetic-theory-first-law#first-law"
    ]
   },
   {
    "ko": "준정적 과정",
    "en": "quasi-static process",
    "abbr": "",
    "def": "이상 기체에서 자주 만나는 네 과정을 정리하자. 모두 준정적 과정(quasi-static process), 곧 아주 천천히 진행해 매 순간 기체가 평형 상태에 있다고 볼 수 있는 과정이다.",
    "chapters": [
     "kinetic-theory-first-law#processes"
    ]
   },
   {
    "ko": "줄",
    "en": "joule",
    "abbr": "",
    "def": "일은 스칼라이며 SI 단위는 줄(joule), 1 J = 1 N·m이다.",
    "chapters": [
     "work-energy#work"
    ]
   },
   {
    "ko": "중력 가속도",
    "en": "acceleration due to gravity",
    "abbr": "",
    "def": "중력만 받아 떨어지는 물체의 가속도 \\(g\\). 지표면에서 약 9.80 m/s²이며 물체의 질량과 무관하다.",
    "chapters": [
     "straight-line-motion#free-fall"
    ]
   },
   {
    "ko": "중력 상수",
    "en": "gravitational constant",
    "abbr": "",
    "def": "뉴턴 중력 법칙 \\(F = Gm_1m_2/r^2\\)의 비례 상수 \\(G = 6.674\\times10^{-11}\\) N·m²/kg².",
    "chapters": [
     "gravitation#law"
    ]
   },
   {
    "ko": "중력 퍼텐셜 에너지",
    "en": "gravitational potential energy",
    "abbr": "",
    "def": "지표 근처에서 중력 퍼텐셜 에너지(gravitational potential energy)는 \\(U_\\text{grav} = mgy\\)이다.",
    "chapters": [
     "energy-conservation#gravity"
    ]
   },
   {
    "ko": "중력장",
    "en": "gravitational field",
    "abbr": "",
    "def": "한 점에 놓인 단위 질량이 받는 중력 \\(\\vec g = \\vec F/m\\). 질량 \\(M\\)인 구 바깥에서는 크기가 \\(GM/r^2\\)이다.",
    "chapters": [
     "gravitation#law"
    ]
   },
   {
    "ko": "중심력",
    "en": "central force",
    "abbr": "",
    "def": "중력은 태양을 향하는 중심력(central force)이라 태양에 대한 토크가 0이고, 각운동량 \\(L = mr^2\\,d\\theta/dt\\)가 보존된다(10장).",
    "chapters": [
     "gravitation#kepler"
    ]
   },
   {
    "ko": "중첩 원리",
    "en": "superposition of forces",
    "abbr": "",
    "def": "이것을 힘의 중첩 원리(superposition of forces)라 하고, 그 합을 알짜힘(net force) 또는 합력이라 부른다.",
    "chapters": [
     "newtons-laws#forces"
    ]
   },
   {
    "ko": "지레팔",
    "en": "lever arm, moment arm",
    "abbr": "",
    "def": "축에서 힘의 작용선(line of action)까지의 수직 거리 \\(l = r\\sin\\phi\\)를 지레팔(lever arm, moment arm)이라 한다.",
    "chapters": [
     "rotation-dynamics#torque"
    ]
   },
   {
    "ko": "직류 전동기",
    "en": "DC motor",
    "abbr": "",
    "def": "직류 전동기(DC motor)는 이 토크를 쓴다.",
    "chapters": [
     "magnetic-force#wire"
    ]
   },
   {
    "ko": "진공의 유전율",
    "en": "permittivity of free space",
    "abbr": "",
    "def": "쿨롱 상수를 \\(1/4\\pi\\epsilon_0\\)로 쓸 때의 상수 \\(\\epsilon_0 = 8.854\\times10^{-12}\\) C²/(N·m²).",
    "chapters": [
     "electric-field#coulomb"
    ]
   },
   {
    "ko": "진공의 투자율",
    "en": "permeability of free space",
    "abbr": "",
    "def": "전류가 진공에 만드는 자기장의 크기를 정하는 상수 \\(\\mu_0 \\approx 4\\pi\\times10^{-7}\\) T·m/A.",
    "chapters": [
     "magnetic-sources#biot-savart"
    ]
   },
   {
    "ko": "진동",
    "en": "oscillation",
    "abbr": "",
    "def": "이러한 운동이 주기 운동(periodic motion) 또는 진동(oscillation)이다.",
    "chapters": [
     "oscillations#describe"
    ]
   },
   {
    "ko": "진동수",
    "en": "frequency",
    "abbr": "",
    "def": "1초 동안 되풀이되는 횟수 \\(f = 1/T\\). 단위는 헤르츠(Hz)이다.",
    "chapters": [
     "oscillations#describe"
    ]
   },
   {
    "ko": "진폭",
    "en": "amplitude",
    "abbr": "",
    "def": "진동이나 파동에서 평형 위치로부터 가장 멀리 벗어난 거리 \\(A\\).",
    "chapters": [
     "oscillations#describe"
    ]
   },
   {
    "ko": "질량",
    "en": "mass",
    "abbr": "",
    "def": "(3) 같은 알짜힘에서 가속도는 물체의 질량(mass)에 반비례한다.",
    "chapters": [
     "newtons-laws#second-law"
    ]
   },
   {
    "ko": "질량 분석기",
    "en": "mass spectrometer",
    "abbr": "",
    "def": "반지름 \\(r = mv/qB\\)이므로 부딪친 자리로 질량을 알 수 있다 — 질량 분석기(mass spectrometer). 동위원소를 분리하고, 분자를 식별하고, 고대 유물의 연대를 잰다.",
    "chapters": [
     "magnetic-force#applications"
    ]
   },
   {
    "ko": "질량 중심",
    "en": "center of mass",
    "abbr": "",
    "def": "질량을 가중치로 한 위치의 평균 \\(\\sum m_i\\vec r_i/\\sum m_i\\). 외력을 받는 계의 질량 중심은 전체 질량이 모인 한 입자처럼 움직인다.",
    "chapters": [
     "momentum#center-of-mass"
    ]
   },
   {
    "ko": "차원",
    "en": "dimension",
    "abbr": "",
    "def": "물리량의 차원(dimension)은 그 양이 어떤 기본량으로 이루어졌는지를 나타낸다.",
    "chapters": [
     "units-vectors#units"
    ]
   },
   {
    "ko": "초음파",
    "en": "ultrasound",
    "abbr": "",
    "def": "사람이 들을 수 있는 진동수는 대략 20 Hz–20 kHz(가청 진동수(audible range))이고, 그보다 낮으면 초저주파(infrasound), 높으면 초음파(ultrasound)라 한다.",
    "chapters": [
     "sound#sound-waves"
    ]
   },
   {
    "ko": "초저주파",
    "en": "infrasound",
    "abbr": "",
    "def": "사람이 들을 수 있는 진동수는 대략 20 Hz–20 kHz(가청 진동수(audible range))이고, 그보다 낮으면 초저주파(infrasound), 높으면 초음파(ultrasound)라 한다.",
    "chapters": [
     "sound#sound-waves"
    ]
   },
   {
    "ko": "초점",
    "en": "focal point",
    "abbr": "",
    "def": "구면 거울은 축에 나란한 광선을 한 점, 초점(focal point)에 모은다(오목 거울). 초점 거리는 곡률 반지름의 절반이다.",
    "chapters": [
     "geometric-optics#mirrors"
    ]
   },
   {
    "ko": "최대 전력 전달",
    "en": "",
    "abbr": "",
    "def": "부하가 받는 전력은 \\(R = r\\)일 때 최대 \\(\\mathcal E^2/4r\\)이다(최대 전력 전달).",
    "chapters": [
     "current-circuits#emf"
    ]
   },
   {
    "ko": "추력",
    "en": "thrust",
    "abbr": "",
    "def": "로켓이 뒤로 내뿜는 기체의 반작용으로 받는 힘. 크기는 \\(v_\\text{ex}|dm/dt|\\)이다.",
    "chapters": [
     "momentum#rocket"
    ]
   },
   {
    "ko": "축전기",
    "en": "capacitor",
    "abbr": "",
    "def": "이런 장치가 축전기(capacitor)다.",
    "chapters": [
     "capacitance#capacitors"
    ]
   },
   {
    "ko": "충격량",
    "en": "impulse",
    "abbr": "",
    "def": "힘을 시간에 대해 적분한 벡터 \\(\\vec J = \\int\\vec F\\,dt\\). 알짜힘의 충격량은 운동량의 변화와 같다.",
    "chapters": [
     "momentum#impulse"
    ]
   },
   {
    "ko": "충격파",
    "en": "shock wave",
    "abbr": "",
    "def": "마루들의 포락면이 원뿔을 이루어 압력이 급격히 뛰는 충격파(shock wave)가 생긴다.",
    "chapters": [
     "sound#doppler"
    ]
   },
   {
    "ko": "충돌 매개변수",
    "en": "impact parameter",
    "abbr": "",
    "def": "두 물체가 힘을 주고받지 않고 그대로 갔을 때 중심선 사이의 최소 거리 \\(b\\). 0이면 정면충돌이다.",
    "chapters": [
     "momentum#collisions-2d"
    ]
   },
   {
    "ko": "층류",
    "en": "laminar flow",
    "abbr": "",
    "def": "층이 미끄러지듯 매끈하게 흐르는 정상 흐름을 층류(laminar flow)라 한다.",
    "chapters": [
     "fluids#continuity"
    ]
   },
   {
    "ko": "카르노 순환",
    "en": "Carnot cycle",
    "abbr": "",
    "def": "유한한 온도 차를 건너는 열전달은 비가역이므로, 최선의 기관은 열저장체와 같은 온도에서만 열을 주고받고(등온 과정), 두 온도 사이는 열 출입 없이 오가야 한다(단열 과정). 이것이 카르노 순환(Carnot cycle)이다.",
    "chapters": [
     "second-law#carnot"
    ]
   },
   {
    "ko": "카르노 정리",
    "en": "Carnot's theorem",
    "abbr": "",
    "def": "카르노 정리(Carnot's theorem): 같은 두 열저장체 사이에서 작동하는 어떤 기관도 카르노 기관보다 효율이 높을 수 없고, 모든 가역 기관의 효율은 작업 물질과 상관없이 \\(e_\\text{C}\\)로 같다.",
    "chapters": [
     "second-law#carnot"
    ]
   },
   {
    "ko": "켈빈 눈금",
    "en": "Kelvin scale",
    "abbr": "",
    "def": "과학에서 쓰는 켈빈 눈금(Kelvin scale)은 절대 영도(absolute zero)에서 0이고 눈금 간격은 섭씨와 같다.",
    "chapters": [
     "temperature-heat#temperature"
    ]
   },
   {
    "ko": "쿨롱 법칙",
    "en": "Coulomb's law",
    "abbr": "",
    "def": "두 힘은 크기가 같고 방향이 반대다(작용–반작용) — 쿨롱 법칙(Coulomb's law).",
    "chapters": [
     "electric-field#coulomb"
    ]
   },
   {
    "ko": "크기 자릿수 어림",
    "en": "order-of-magnitude estimate",
    "abbr": "",
    "def": "이를 크기 자릿수 어림(order-of-magnitude estimate) 또는 페르미 추정이라 한다.",
    "chapters": [
     "units-vectors#estimation"
    ]
   },
   {
    "ko": "탄동 진자",
    "en": "ballistic pendulum",
    "abbr": "",
    "def": "총알의 속력처럼 직접 재기 힘든 속력은 탄동 진자(ballistic pendulum)로 잰다.",
    "chapters": [
     "momentum#inelastic"
    ]
   },
   {
    "ko": "탄성 충돌",
    "en": "elastic collision",
    "abbr": "",
    "def": "운동 에너지가 보존되는 충돌을 탄성 충돌(elastic collision), 줄어드는 충돌을 비탄성 충돌(inelastic collision), 두 물체가 붙어서 함께 움직이는 경우를 완전 비탄성 충돌(completely inelastic collision)이라 한다.",
    "chapters": [
     "momentum#inelastic"
    ]
   },
   {
    "ko": "탄성 퍼텐셜 에너지",
    "en": "elastic potential energy",
    "abbr": "",
    "def": "자연 길이에서 \\(x\\)만큼 변형된 용수철에 저장된 탄성 퍼텐셜 에너지(elastic potential energy)는 \\(U_\\text{el} = \\tfrac12kx^2\\)이다.",
    "chapters": [
     "energy-conservation#elastic"
    ]
   },
   {
    "ko": "탄성 한계",
    "en": "elastic limit",
    "abbr": "",
    "def": "처음 직선 구간의 끝이 비례 한계(proportional limit), 하중을 없앴을 때 원래 모양으로 돌아오는 최대 응력이 탄성 한계(elastic limit)다.",
    "chapters": [
     "equilibrium-elasticity#plastic"
    ]
   },
   {
    "ko": "탄성률",
    "en": "elastic modulus",
    "abbr": "",
    "def": "응력이 충분히 작으면 둘은 비례한다(훅 법칙(Hooke's law)): 응력/변형률 = 탄성률(elastic modulus).",
    "chapters": [
     "equilibrium-elasticity#elastic"
    ]
   },
   {
    "ko": "탈출 속도",
    "en": "escape speed",
    "abbr": "",
    "def": "천체의 중력을 벗어나 무한히 멀리 가는 데 필요한 최소 발사 속력 \\(\\sqrt{2GM/R}\\). 지구 표면에서 약 11.2 km/s이다.",
    "chapters": [
     "gravitation#potential"
    ]
   },
   {
    "ko": "토로이드",
    "en": "toroid",
    "abbr": "",
    "def": "도넛 모양 심에 코일을 감은 것. 자기장이 도넛 속에만 갇히며 크기는 \\(\\mu_0NI/2\\pi r\\)이다.",
    "chapters": [
     "magnetic-sources#solenoid"
    ]
   },
   {
    "ko": "토리첼리 정리",
    "en": "Torricelli's theorem",
    "abbr": "",
    "def": "수면에서 깊이 \\(h\\)인 작은 구멍으로 나오는 유체의 속력이 \\(\\sqrt{2gh}\\)라는 정리. 자유 낙하한 물체의 속력과 같다.",
    "chapters": [
     "fluids#bernoulli"
    ]
   },
   {
    "ko": "토크",
    "en": "torque",
    "abbr": "",
    "def": "회전축 O에서 힘의 작용점까지의 위치 벡터를 \\(\\vec r\\), 힘을 \\(\\vec F\\), 둘 사이의 각을 \\(\\phi\\)라 하면 O에 대한 토크(torque)의 크기는 \\(\\tau = rF\\sin\\phi\\)이다.",
    "chapters": [
     "rotation-dynamics#torque"
    ]
   },
   {
    "ko": "파괴",
    "en": "fracture",
    "abbr": "",
    "def": "곡선의 최고점이 극한 강도(ultimate strength)이고, 그 뒤 시편은 가운데가 잘록해지며(넥킹) 결국 파괴(fracture)된다.",
    "chapters": [
     "equilibrium-elasticity#plastic"
    ]
   },
   {
    "ko": "파동 방정식",
    "en": "wave equation",
    "abbr": "",
    "def": "일정한 속력 \\(v\\)로 나아가는 파동이 만족하는 방정식 \\(\\dfrac{\\partial^2y}{\\partial x^2} = \\dfrac1{v^2}\\dfrac{\\partial^2y}{\\partial t^2}\\).",
    "chapters": [
     "mechanical-waves#periodic"
    ]
   },
   {
    "ko": "파동 속력",
    "en": "wave speed",
    "abbr": "",
    "def": "파동이 진행하는 속력 \\(v\\)를 파동 속력(wave speed)이라 한다.",
    "chapters": [
     "mechanical-waves#types"
    ]
   },
   {
    "ko": "파동 함수",
    "en": "wave function",
    "abbr": "",
    "def": "파동을 수식으로 쓰려면 위치 \\(x\\)에 있는 매질 입자의 시각 \\(t\\)에서의 변위 \\(y(x,t)\\) — 파동 함수(wave function) — 가 필요하다.",
    "chapters": [
     "mechanical-waves#periodic"
    ]
   },
   {
    "ko": "파수",
    "en": "wave number",
    "abbr": "",
    "def": "단위 길이당 위상의 변화 \\(k = 2\\pi/\\lambda\\). 단위는 rad/m이고 파동의 속력은 \\(v = \\omega/k\\)이다.",
    "chapters": [
     "mechanical-waves#periodic"
    ]
   },
   {
    "ko": "파스칼",
    "en": "pascal",
    "abbr": "",
    "def": "압력의 SI 단위. 1 Pa = 1 N/m²이며 대기압은 약 \\(1.013\\times10^5\\) Pa이다.",
    "chapters": [
     "fluids#pressure"
    ]
   },
   {
    "ko": "파스칼 원리",
    "en": "Pascal's principle",
    "abbr": "",
    "def": "밀폐된 유체의 한 부분에 가한 압력 변화는 줄어들지 않고 유체의 모든 부분과 그릇의 벽에 그대로 전달된다(파스칼 원리(Pascal's principle)).",
    "chapters": [
     "fluids#pascal"
    ]
   },
   {
    "ko": "패러데이 법칙",
    "en": "Faraday's law",
    "abbr": "",
    "def": "\\(N\\)번 감은 코일이면 \\(N\\)배 — 패러데이 법칙(Faraday's law). 이렇게 생기는 기전력을 유도 기전력(induced emf)이라 한다.",
    "chapters": [
     "induction#faraday"
    ]
   },
   {
    "ko": "패러데이 상자",
    "en": "Faraday cage",
    "abbr": "",
    "def": "이것이 정전기 차폐(electrostatic shielding)이고, 금속 그물로 감싼 방이 패러데이 상자(Faraday cage)다.",
    "chapters": [
     "gauss-law#conductors"
    ]
   },
   {
    "ko": "페이저",
    "en": "phasor",
    "abbr": "",
    "def": "사인 함수를 다룰 때는 길이가 진폭이고 각속도 \\(\\omega\\)로 반시계 방향으로 도는 화살표, 곧 페이저(phasor)를 쓰면 편하다.",
    "chapters": [
     "ac-circuits#ac"
    ]
   },
   {
    "ko": "편광판",
    "en": "polarizer",
    "abbr": "",
    "def": "편광판(polarizer)은 특정 방향(투과축)의 전기장 성분만 통과시킨다.",
    "chapters": [
     "em-waves#polarization"
    ]
   },
   {
    "ko": "평균 속도",
    "en": "average velocity",
    "abbr": "",
    "def": "평균 속도(average velocity)는 변위를 걸린 시간으로 나눈 값 \\(v_{\\text{av},x} = \\Delta x/\\Delta t\\)로, 부호가 있다.",
    "chapters": [
     "straight-line-motion#displacement"
    ]
   },
   {
    "ko": "평균 속력",
    "en": "average speed",
    "abbr": "",
    "def": "평균 속력(average speed)은 이동 거리를 시간으로 나눈 값으로, 언제나 0 이상이다.",
    "chapters": [
     "straight-line-motion#displacement"
    ]
   },
   {
    "ko": "평균 자유 경로",
    "en": "mean free path",
    "abbr": "",
    "def": "분자가 한 번 충돌하고 다음 충돌까지 가는 평균 거리. 반지름 \\(r\\)인 분자에서는 \\(\\lambda = V/(4\\pi\\sqrt2\\,r^2N)\\)이다.",
    "chapters": [
     "kinetic-theory-first-law#kinetic"
    ]
   },
   {
    "ko": "평행축 정리",
    "en": "parallel-axis theorem",
    "abbr": "",
    "def": "질량 중심을 지나는 축에서 \\(d\\)만큼 떨어진 평행한 축에 대한 관성 모멘트는 \\(I = I_\\text{cm} + Md^2\\)이라는 정리.",
    "chapters": [
     "rotation-kinematics#parallel-axis"
    ]
   },
   {
    "ko": "평형",
    "en": "equilibrium",
    "abbr": "",
    "def": "알짜힘이 0인 상태 — 정지해 있든 등속으로 움직이든 — 를 평형(equilibrium)이라 한다.",
    "chapters": [
     "newtons-laws#first-law"
    ]
   },
   {
    "ko": "포인팅 벡터",
    "en": "Poynting vector",
    "abbr": "",
    "def": "전자기파가 단위 시간에 단위 넓이로 나르는 에너지와 그 방향을 나타내는 벡터 \\(\\vec S = \\vec E\\times\\vec B/\\mu_0\\). 시간 평균이 빛의 세기다.",
    "chapters": [
     "em-waves#energy"
    ]
   },
   {
    "ko": "푸아죄유 법칙",
    "en": "Poiseuille's law",
    "abbr": "",
    "def": "반지름 \\(R\\), 길이 \\(L\\)인 원형 관의 층류에서 속도 분포는 포물선 \\(v(r) = \\dfrac{p_1 - p_2}{4\\eta L}(R^2 - r^2)\\)이고, 이를 단면 전체에 대해 적분하면 푸아죄유 법칙(Poiseuille's law)을 얻는다.",
    "chapters": [
     "fluids#viscosity"
    ]
   },
   {
    "ko": "품질 인자",
    "en": "quality factor",
    "abbr": "",
    "def": "공명 봉우리의 날카로움은 품질 인자(quality factor) \\(Q = m\\omega_0/b\\)로 나타낸다.",
    "chapters": [
     "oscillations#resonance"
    ]
   },
   {
    "ko": "피로",
    "en": "fatigue",
    "abbr": "",
    "def": "비행기 날개, 다리, 자전거 크랭크는 극한 강도가 아니라 이 피로(fatigue) 한계를 기준으로 설계한다.",
    "chapters": [
     "equilibrium-elasticity#plastic"
    ]
   },
   {
    "ko": "항복",
    "en": "yield",
    "abbr": "",
    "def": "변형력이 탄성 한계를 넘어 물체가 영구히 변형되기 시작하는 것. 그때의 변형력을 항복 강도라 한다.",
    "chapters": [
     "equilibrium-elasticity#plastic"
    ]
   },
   {
    "ko": "홀 전압",
    "en": "Hall voltage",
    "abbr": "",
    "def": "쌓인 전하가 만드는 가로 방향 전기장이 자기력과 같아지면 더 이상 쌓이지 않는다: \\(qE_H = qv_dB\\). 이때 띠의 양쪽 가장자리 사이의 전압이 홀 전압(Hall voltage)이다(1879년 홀이 발견).",
    "chapters": [
     "magnetic-force#hall"
    ]
   },
   {
    "ko": "환산 인자",
    "en": "conversion factor",
    "abbr": "",
    "def": "이런 환산 인자(conversion factor)는 1과 같으므로 어떤 양에 곱해도 값은 그대로이고 단위만 바뀐다.",
    "chapters": [
     "units-vectors#units"
    ]
   },
   {
    "ko": "활력 방정식",
    "en": "vis-viva equation",
    "abbr": "",
    "def": "속력은 에너지(\\(E = \\tfrac12v^2 - GM/r = -GM/2a\\), 이른바 활력 방정식(vis-viva equation))를 통해 긴반지름 \\(a\\)를, 방향은 각운동량을 통해 이심률과 궤도 방향을 정한다.",
    "chapters": [
     "gravitation#satellites"
    ]
   },
   {
    "ko": "회절 격자",
    "en": "diffraction grating",
    "abbr": "",
    "def": "1 mm에 수백 줄을 새긴 회절 격자(diffraction grating)는 색마다 아주 다른 각으로 빛을 보내 파장을 정밀하게 잰다.",
    "chapters": [
     "interference-diffraction#grating"
    ]
   },
   {
    "ko": "횡파",
    "en": "transverse wave",
    "abbr": "",
    "def": "매질의 변위가 파동의 진행 방향에 수직이면 횡파(transverse wave), 나란하면 종파(longitudinal wave)다.",
    "chapters": [
     "mechanical-waves#types"
    ]
   },
   {
    "ko": "훅 법칙",
    "en": "Hooke's law",
    "abbr": "",
    "def": "훅 법칙(Hooke's law): 용수철이 물체에 작용하는 힘은 \\(F_x = -kx\\)이다.",
    "chapters": [
     "work-energy#spring"
    ]
   },
   {
    "ko": "흑체",
    "en": "blackbody",
    "abbr": "",
    "def": "\\(e = 1\\)인 이상적 물체가 흑체(blackbody)다.",
    "chapters": [
     "temperature-heat#radiation"
    ]
   },
   {
    "ko": "희박",
    "en": "rarefaction",
    "abbr": "",
    "def": "음파에서 매질의 분자가 성겨져 압력과 밀도가 평균보다 낮은 부분.",
    "chapters": [
     "sound#sound-waves"
    ]
   },
   {
    "ko": "히스테리시스",
    "en": "hysteresis",
    "abbr": "",
    "def": "장을 없애도 정렬이 일부 남는 성질 — 히스테리시스(hysteresis) — 덕분에 영구 자석과 하드 디스크가 가능하다.",
    "chapters": [
     "magnetic-sources#materials"
    ]
   },
   {
    "ko": "힘",
    "en": "force",
    "abbr": "",
    "def": "일상어로 힘은 \"미는 것 또는 당기는 것\"이다.",
    "chapters": [
     "newtons-laws#forces"
    ]
   }
  ]
 }
});
