/* 생성 파일 — course.json을 고치고 python3 tools/build.py 를 실행하세요. */
SB.registerCourse({
 "id": "circuit-theory",
 "title": "회로 이론",
 "en": "Circuit Theory",
 "field": "electrical",
 "level": "대학 2학년 · 반도체 기초",
 "status": "writing",
 "description": "전하·전류·전압과 키르히호프 법칙에서 출발해 마디·메시 해석, 테브난 등가, 연산 증폭기, RC·RL·RLC 과도 응답, 페이저와 교류 전력, 3상과 변압기, 주파수 응답과 필터, 라플라스·푸리에 해석, 2포트 회로망, SPICE가 회로를 푸는 방법까지 — 회로를 그리면 바로 풀리는 시뮬레이터로 익히는 인터랙티브 교과서.",
 "accent": {
  "light": "#15803d",
  "dark": "#4ade80",
  "light2": "#b45309",
  "dark2": "#fbbf24"
 },
 "mark": "<path d=\"M4 16h5l2-5 3 10 3-10 3 10 2-5h6\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"4\" cy=\"16\" r=\"2\" fill=\"#fff\"/><circle cx=\"28\" cy=\"16\" r=\"2\" fill=\"#fff\"/><path d=\"M9 26h14M12 29h8\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>",
 "parts": [
  {
   "title": "제1부 저항 회로",
   "semester": 1,
   "chapters": [
    {
     "slug": "circuit-variables",
     "num": "01",
     "title": "회로 변수와 소자",
     "en": "Circuit Variables and Elements",
     "desc": "전하·전류·전압·전력·에너지, 수동 부호 규약, 이상 독립·종속 전원, 저항과 옴의 법칙, 컨덕턴스, 집중 소자 가정 — 칩 전력과 배선 전류.",
     "tags": [
      "수동 부호 규약",
      "옴의 법칙"
     ]
    },
    {
     "slug": "resistive-circuits",
     "num": "02",
     "title": "키르히호프 법칙과 저항 회로",
     "en": "Kirchhoff's Laws and Resistive Circuits",
     "desc": "KCL·KVL, 직렬·병렬 결합, 분압·분류, Y–Δ 변환, 휘트스톤 브리지, 계측기의 부하 효과 — 4탐침 측정과 센서 브리지.",
     "tags": [
      "KCL·KVL",
      "분압"
     ]
    },
    {
     "slug": "analysis-methods",
     "num": "03",
     "title": "마디 해석과 메시 해석",
     "en": "Nodal and Mesh Analysis",
     "desc": "마디 해석과 초마디, 메시 해석과 초메시, 종속 전원이 있는 회로, 행렬 형식과 수정 마디 해석(MNA) — 회로 시뮬레이터가 세우는 방정식.",
     "tags": [
      "마디 해석",
      "메시 해석"
     ]
    },
    {
     "slug": "circuit-theorems",
     "num": "04",
     "title": "회로 정리",
     "en": "Circuit Theorems",
     "desc": "선형성과 중첩, 전원 변환, 테브난·노턴 등가, 종속 전원이 있는 등가 회로, 최대 전력 전달, 상반·밀만 정리 — 출력 저항과 부하선.",
     "tags": [
      "테브난",
      "중첩"
     ]
    },
    {
     "slug": "op-amps",
     "num": "05",
     "title": "연산 증폭기 회로",
     "en": "Operational Amplifier Circuits",
     "desc": "이상 연산 증폭기의 두 규칙, 반전·비반전·전압 폴로어·가산·차동·계측 증폭기, 트랜스임피던스 증폭기, 유한 이득과 포화, 비교기와 슈미트 트리거 — 센서 신호 처리.",
     "tags": [
      "연산 증폭기",
      "가상 단락"
     ]
    }
   ]
  },
  {
   "title": "제2부 에너지 저장 소자와 과도 응답",
   "semester": 1,
   "chapters": [
    {
     "slug": "capacitors-inductors",
     "num": "06",
     "title": "커패시터와 인덕터",
     "en": "Capacitors and Inductors",
     "desc": "i = C dv/dt와 v = L di/dt, 전압·전류의 연속성, 저장 에너지, 직렬·병렬 결합, ESR·ESL과 자기 공진, 적분기·미분기 — MLCC 디커플링.",
     "tags": [
      "커패시터",
      "인덕터"
     ]
    },
    {
     "slug": "first-order",
     "num": "07",
     "title": "1차 회로",
     "en": "First-Order Circuits",
     "desc": "RC·RL 회로의 자연 응답과 계단 응답, 시정수, 일반 해 공식, 순차 스위칭, 펄스열 응답, 연산 증폭기 1차 회로 — 게이트 지연과 파워온 리셋.",
     "tags": [
      "시정수",
      "계단 응답"
     ]
    },
    {
     "slug": "second-order",
     "num": "08",
     "title": "2차 회로",
     "en": "Second-Order Circuits",
     "desc": "직렬·병렬 RLC, 특성 방정식과 감쇠비, 과감쇠·임계 감쇠·부족 감쇠, 계단 응답, 상태 변수, 쌍대성 — 전원 링잉과 본드 와이어 공진.",
     "tags": [
      "RLC",
      "감쇠비"
     ]
    }
   ]
  },
  {
   "title": "제3부 정현파 정상 상태",
   "semester": 2,
   "chapters": [
    {
     "slug": "phasors",
     "num": "09",
     "title": "정현파와 페이저",
     "en": "Sinusoids and Phasors",
     "desc": "정현파의 진폭·위상·실횻값, 복소수와 오일러 공식, 페이저 변환, 임피던스와 어드미턴스, 페이저 영역의 키르히호프 법칙 — 임피던스 분석기와 LCR 미터.",
     "tags": [
      "페이저",
      "임피던스"
     ]
    },
    {
     "slug": "ac-analysis",
     "num": "10",
     "title": "교류 정상 상태 해석",
     "en": "Sinusoidal Steady-State Analysis",
     "desc": "페이저 영역의 마디·메시 해석, 중첩(다른 진동수), 전원 변환, 테브난·노턴 등가, 교류 연산 증폭기 회로, 페이저도 — 교류 브리지와 위상 측정.",
     "tags": [
      "교류 해석",
      "페이저도"
     ]
    },
    {
     "slug": "ac-power",
     "num": "11",
     "title": "교류 전력",
     "en": "AC Power",
     "desc": "순시 전력과 평균 전력, 실횻값, 피상 전력과 역률, 복소 전력과 전력 삼각형, 전력 보존, 역률 개선, 교류 최대 전력 전달 — 팹 설비의 역률과 전기 요금.",
     "tags": [
      "역률",
      "복소 전력"
     ],
     "status": "planned"
    },
    {
     "slug": "three-phase",
     "num": "12",
     "title": "3상 회로",
     "en": "Three-Phase Circuits",
     "desc": "평형 3상 전압과 상순, Y·Δ 결선, 상전압과 선간 전압, 단상 등가 회로, 3상 전력과 2전력계법, 불평형 부하와 중성선 — 팹 전력 분배와 UPS.",
     "tags": [
      "3상",
      "Y–Δ"
     ],
     "status": "planned"
    },
    {
     "slug": "magnetic-coupling",
     "num": "13",
     "title": "자기 결합 회로와 변압기",
     "en": "Magnetically Coupled Circuits",
     "desc": "상호 인덕턴스와 점 규약, 결합 계수, 결합 코일의 에너지, 선형 변압기와 반사 임피던스, 이상 변압기, 임피던스 정합 — 게이트 구동 절연과 무선 충전.",
     "tags": [
      "상호 인덕턴스",
      "변압기"
     ],
     "status": "planned"
    }
   ]
  },
  {
   "title": "제4부 주파수 영역",
   "semester": 2,
   "chapters": [
    {
     "slug": "frequency-response",
     "num": "14",
     "title": "주파수 응답과 필터",
     "en": "Frequency Response and Filters",
     "desc": "전달 함수, 데시벨과 보드 선도, 직렬·병렬 공진과 Q, 수동 저역·고역·대역 필터, 능동 필터와 버터워스, 스케일링 — 앤티에일리어싱 필터와 PDN 공진.",
     "tags": [
      "보드 선도",
      "공진"
     ],
     "status": "planned"
    },
    {
     "slug": "laplace",
     "num": "15",
     "title": "라플라스 변환",
     "en": "The Laplace Transform",
     "desc": "라플라스 변환의 정의와 성질, 변환 표, 부분 분수와 역변환, 초기값·최종값 정리, 미분 방정식 풀이, 컨벌루션 — 회로 방정식을 대수로.",
     "tags": [
      "라플라스 변환",
      "부분 분수"
     ],
     "status": "planned"
    },
    {
     "slug": "s-domain",
     "num": "16",
     "title": "s 영역 회로 해석",
     "en": "Circuit Analysis in the s-Domain",
     "desc": "s 영역 소자 모형과 초기 조건, s 영역 마디·메시 해석, 전달 함수와 극·영점, 임펄스 응답, 안정성, 극 위치와 시간 응답 — 루프 안정성의 출발점.",
     "tags": [
      "전달 함수",
      "극·영점"
     ],
     "status": "planned"
    },
    {
     "slug": "fourier",
     "num": "17",
     "title": "푸리에 해석",
     "en": "Fourier Analysis",
     "desc": "삼각 푸리에 급수와 대칭, 진폭·위상 스펙트럼, 주기 입력에 대한 회로 응답, 실횻값과 고조파 왜곡, 복소 푸리에 급수, 푸리에 변환 — 스위칭 고조파와 클록 스펙트럼.",
     "tags": [
      "푸리에 급수",
      "스펙트럼"
     ],
     "status": "planned"
    },
    {
     "slug": "two-port",
     "num": "18",
     "title": "2포트 회로망",
     "en": "Two-Port Networks",
     "desc": "임피던스·어드미턴스·하이브리드·전송 파라미터, 파라미터 사이의 변환, 상반성과 대칭, 종단된 2포트, 직렬·병렬·종속 연결, S 파라미터 맛보기 — 트랜지스터 h 파라미터와 VNA.",
     "tags": [
      "2포트",
      "h 파라미터"
     ],
     "status": "planned"
    }
   ]
  },
  {
   "title": "제5부 계산",
   "semester": 2,
   "chapters": [
    {
     "slug": "circuit-simulation",
     "num": "19",
     "title": "회로 시뮬레이션",
     "en": "Circuit Simulation",
     "desc": "넷리스트와 수정 마디 해석, 다이오드·MOSFET의 뉴턴–랩슨 반복, 커패시터·인덕터의 동반 모형(후방 오일러·사다리꼴), 시간 간격과 수치 안정성, 소신호 교류 해석, 수렴 문제 — SPICE의 속.",
     "tags": [
      "SPICE",
      "뉴턴–랩슨"
     ],
     "status": "planned"
    }
   ]
  },
  {
   "title": "부록",
   "appendix": true,
   "chapters": [
    {
     "slug": "formulas-data",
     "num": "A",
     "title": "공식과 소자 자료",
     "en": "Formulas and Component Data",
     "desc": "E 계열 표준값, 저항 색띠와 커패시터 코드, 임피던스·변환 표, 필터 설계 공식, 단위 환산을 계산기와 함께 찾는다.",
     "tags": [
      "부록",
      "데이터"
     ],
     "status": "planned"
    },
    {
     "slug": "glossary",
     "num": "B",
     "title": "용어집과 종합 문제",
     "en": "Glossary and Review Problems",
     "desc": "핵심 용어를 검색하고 장별 종합 문제로 실력을 점검한다.",
     "tags": [
      "부록",
      "정리"
     ],
     "status": "planned"
    }
   ]
  }
 ],
 "stats": {
  "circuit-variables": {
   "problems": 15,
   "examples": 7,
   "sims": 5,
   "figures": 12,
   "drills": 2,
   "minis": 4,
   "tangles": 5,
   "steps": 3,
   "predicts": 3,
   "hero": 1
  },
  "resistive-circuits": {
   "problems": 15,
   "examples": 8,
   "sims": 6,
   "figures": 13,
   "drills": 3,
   "minis": 4,
   "tangles": 6,
   "steps": 3,
   "predicts": 5,
   "hero": 1
  },
  "analysis-methods": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 13,
   "drills": 2,
   "minis": 3,
   "tangles": 2,
   "steps": 4,
   "predicts": 3,
   "hero": 1
  },
  "circuit-theorems": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 14,
   "drills": 2,
   "minis": 3,
   "tangles": 4,
   "steps": 3,
   "predicts": 4,
   "hero": 1
  },
  "op-amps": {
   "problems": 15,
   "examples": 8,
   "sims": 4,
   "figures": 13,
   "drills": 3,
   "minis": 5,
   "tangles": 4,
   "steps": 3,
   "predicts": 3,
   "hero": 1
  },
  "capacitors-inductors": {
   "problems": 15,
   "examples": 8,
   "sims": 6,
   "figures": 12,
   "drills": 3,
   "minis": 4,
   "tangles": 5,
   "steps": 3,
   "predicts": 3,
   "hero": 1
  },
  "first-order": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 13,
   "drills": 2,
   "minis": 4,
   "tangles": 3,
   "steps": 2,
   "predicts": 5,
   "hero": 1
  },
  "second-order": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 12,
   "drills": 2,
   "minis": 5,
   "tangles": 3,
   "steps": 3,
   "predicts": 3,
   "hero": 1
  },
  "phasors": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 11,
   "drills": 3,
   "minis": 4,
   "tangles": 3,
   "steps": 3,
   "predicts": 4,
   "hero": 1
  },
  "ac-analysis": {
   "problems": 15,
   "examples": 8,
   "sims": 6,
   "figures": 13,
   "drills": 2,
   "minis": 4,
   "tangles": 4,
   "steps": 3,
   "predicts": 5,
   "hero": 1
  }
 },
 "published": 10,
 "total": 21,
 "url": "https://science.euiyun.com/circuit-theory/"
});
