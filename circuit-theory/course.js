/* 생성 파일 — course.json을 고치고 python3 tools/build.py 를 실행하세요. */
SB.registerCourse({
 "id": "circuit-theory",
 "title": "회로 이론",
 "en": "Circuit Theory",
 "field": "electrical",
 "level": "대학 2학년 · 반도체 기초",
 "status": "published",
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
     ]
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
     ]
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
     ]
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
     ]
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
     ]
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
     ]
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
     ]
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
     ]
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
     ]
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
     ]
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
     ]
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
  },
  "ac-power": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 12,
   "drills": 3,
   "minis": 4,
   "tangles": 4,
   "steps": 4,
   "predicts": 4,
   "hero": 1
  },
  "three-phase": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 12,
   "drills": 3,
   "minis": 5,
   "tangles": 4,
   "steps": 3,
   "predicts": 5,
   "hero": 1
  },
  "magnetic-coupling": {
   "problems": 15,
   "examples": 8,
   "sims": 6,
   "figures": 12,
   "drills": 2,
   "minis": 4,
   "tangles": 5,
   "steps": 3,
   "predicts": 3,
   "hero": 1
  },
  "frequency-response": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 14,
   "drills": 2,
   "minis": 5,
   "tangles": 4,
   "steps": 3,
   "predicts": 6,
   "hero": 1
  },
  "laplace": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 12,
   "drills": 3,
   "minis": 4,
   "tangles": 4,
   "steps": 5,
   "predicts": 3,
   "hero": 1
  },
  "s-domain": {
   "problems": 14,
   "examples": 8,
   "sims": 5,
   "figures": 10,
   "drills": 2,
   "minis": 4,
   "tangles": 3,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "fourier": {
   "problems": 15,
   "examples": 8,
   "sims": 6,
   "figures": 11,
   "drills": 2,
   "minis": 4,
   "tangles": 4,
   "steps": 3,
   "predicts": 3,
   "hero": 1
  },
  "two-port": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 13,
   "drills": 2,
   "minis": 4,
   "tangles": 5,
   "steps": 3,
   "predicts": 4,
   "hero": 1
  },
  "circuit-simulation": {
   "problems": 15,
   "examples": 8,
   "sims": 4,
   "figures": 12,
   "drills": 2,
   "minis": 6,
   "tangles": 4,
   "steps": 3,
   "predicts": 3,
   "hero": 1
  },
  "formulas-data": {
   "problems": 17,
   "examples": 0,
   "sims": 9,
   "figures": 4,
   "drills": 2,
   "minis": 1,
   "tangles": 7,
   "steps": 0,
   "predicts": 0,
   "hero": 0
  },
  "glossary": {
   "problems": 76,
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
 "published": 21,
 "total": 21,
 "url": "https://science.euiyun.com/circuit-theory/",
 "glossary": {
  "version": 1,
  "terms": [
   {
    "ko": "1/4파 대칭",
    "en": "quarter-wave symmetry",
    "abbr": "",
    "def": "반파 대칭이면서 동시에 우함수이거나 기함수인 경우. 홀수 코사인 항만, 또는 홀수 사인 항만 남고 계수를 1/4주기 적분으로 구할 수 있다.",
    "chapters": [
     "fourier#symmetry"
    ]
   },
   {
    "ko": "1차 권선",
    "en": "primary winding",
    "abbr": "",
    "def": "변압기에서 전원이 연결되는 쪽 권선.",
    "chapters": [
     "magnetic-coupling#linear-xfmr"
    ]
   },
   {
    "ko": "1차 회로",
    "en": "first-order circuit",
    "abbr": "",
    "def": "저항과 저장 소자 하나(또는 하나로 합칠 수 있는 여럿)로 이루어져 1계 미분 방정식을 따르는 회로. RC 회로와 RL 회로가 대표적이다.",
    "chapters": [
     "first-order#source-free-rc"
    ]
   },
   {
    "ko": "1포트 회로망",
    "en": "one-port network",
    "abbr": "",
    "def": "단자 한 쌍만 밖으로 드러난 회로망. 밖에서 보면 임피던스(또는 테브난·노턴 등가) 하나로 완전히 기술된다.",
    "chapters": [
     "two-port#ports"
    ]
   },
   {
    "ko": "2단자 측정",
    "en": "two-wire measurement",
    "abbr": "",
    "def": "같은 한 쌍의 도선으로 전류를 흘리고 전압도 재는 측정. 도선과 접촉 저항이 결과에 더해진다.",
    "chapters": [
     "resistive-circuits#meters"
    ]
   },
   {
    "ko": "2차 권선",
    "en": "secondary winding",
    "abbr": "",
    "def": "변압기에서 부하가 연결되는 쪽 권선.",
    "chapters": [
     "magnetic-coupling#linear-xfmr"
    ]
   },
   {
    "ko": "2차 수렴",
    "en": "quadratic convergence",
    "abbr": "",
    "def": "해 근처에서 오차가 \\(e_{k+1} \\approx Ce_k^2\\)로 줄어, 맞는 자릿수가 반복마다 약 두 배가 되는 수렴. 해에서 멀 때는 보장되지 않는다.",
    "chapters": [
     "circuit-simulation#newton"
    ]
   },
   {
    "ko": "2차 회로",
    "en": "second-order circuit",
    "abbr": "",
    "def": "합칠 수 없는 에너지 저장 소자 두 개(보통 L과 C)를 가져 2계 미분 방정식 \\(x'' + 2\\alpha x' + \\omega_0^2x = f(t)\\)를 따르는 회로. 직렬·병렬 RLC 회로가 대표적이다.",
    "chapters": [
     "second-order#init"
    ]
   },
   {
    "ko": "2포트 회로망",
    "en": "two-port network",
    "abbr": "",
    "def": "입력·출력 두 포트를 가진 회로망. 내부가 선형이고 독립 전원이 없으면 포트 전압·전류 네 변수 사이의 2×2 행렬 관계로 완전히 기술된다.",
    "chapters": [
     "two-port#ports"
    ]
   },
   {
    "ko": "3배수 고조파",
    "en": "triplen harmonics",
    "abbr": "",
    "def": "3, 9, 15…차처럼 기본파의 3의 배수인 고조파. 세 상에서 위상이 같아 중성선 전류에 그대로 더해진다.",
    "chapters": [
     "three-phase#unbalanced"
    ]
   },
   {
    "ko": "3상 4선식",
    "en": "three-phase four-wire system",
    "abbr": "",
    "def": "세 선과 중성선으로 이루어진 배전 방식. 선간 전압(예: 380 V)과 상전압(예: 220 V)을 함께 쓸 수 있다.",
    "chapters": [
     "three-phase#wye"
    ]
   },
   {
    "ko": "3상 회로",
    "en": "three-phase circuit",
    "abbr": "",
    "def": "크기가 같고 위상이 120°씩 어긋난 세 정현파 전압으로 전력을 보내는 회로. 같은 전력을 단상보다 적은 도체로 보내고, 순간 전력이 일정하며, 회전 자기장을 만들 수 있다.",
    "chapters": [
     "three-phase#balanced"
    ]
   },
   {
    "ko": "3전압계법",
    "en": "three-voltmeter method",
    "abbr": "",
    "def": "표준 저항과 미지 코일을 직렬로 두고 세 전압의 크기만 재어 코사인 법칙으로 코일의 위상각, 저항, 인덕턴스를 구하는 방법.",
    "chapters": [
     "ac-analysis#phasor-diagram"
    ]
   },
   {
    "ko": "4단자 측정",
    "en": "four-wire measurement",
    "abbr": "",
    "def": "전류를 흘리는 한 쌍(force)과 전압을 재는 한 쌍(sense)의 도선을 따로 두는 측정. 도선과 접촉 저항의 영향이 빠진다.",
    "chapters": [
     "resistive-circuits#meters"
    ]
   },
   {
    "ko": "4탐침법",
    "en": "four-point probe method",
    "abbr": "",
    "def": "일렬로 놓인 네 탐침 중 바깥 둘로 전류를 흘리고 안쪽 둘로 전압을 재어 박막의 면저항을 구하는 방법.",
    "chapters": [
     "resistive-circuits#meters"
    ]
   },
   {
    "ko": "Δ 결선",
    "en": "delta connection",
    "abbr": "",
    "def": "세 상을 고리 모양으로 이어, 각 상이 두 선 사이에 걸리게 하는 결선. 상전압이 선간 전압과 같다.",
    "chapters": [
     "three-phase#delta"
    ]
   },
   {
    "ko": "Δ 회로망",
    "en": "delta network",
    "abbr": "",
    "def": "세 저항이 세 단자를 삼각형으로 잇는 연결. π 회로망이라고도 한다.",
    "chapters": [
     "resistive-circuits#ydelta-bridge"
    ]
   },
   {
    "ko": "Π 등가 회로",
    "en": "Π-equivalent circuit",
    "abbr": "",
    "def": "상반 2포트를 병렬 가지 둘(\\(y_{11} + y_{12}\\), \\(y_{22} + y_{12}\\))과 두 포트를 잇는 직렬 가지(\\(-y_{12}\\))로 그린 등가 회로.",
    "chapters": [
     "two-port#y-params"
    ]
   },
   {
    "ko": "A-안정",
    "en": "A-stable",
    "abbr": "",
    "def": "\\(\\operatorname{Re}z \\lt 0\\)인 모든 \\(z\\)에서 \\(|R(z)| \\le 1\\)인 적분법의 성질. 안정한 회로라면 시간 간격이 아무리 커도 수치해가 발산하지 않는다.",
    "chapters": [
     "circuit-simulation#transient"
    ]
   },
   {
    "ko": "ABCD 파라미터",
    "en": "ABCD parameters",
    "abbr": "",
    "def": "전송 파라미터의 다른 이름. \\(\\mathbf V_1 = A\\mathbf V_2 - B\\mathbf I_2\\), \\(\\mathbf I_1 = C\\mathbf V_2 - D\\mathbf I_2\\).",
    "chapters": [
     "two-port#abcd"
    ]
   },
   {
    "ko": "BIBO 안정",
    "en": "BIBO stability",
    "abbr": "",
    "def": "유계인 모든 입력에 대해 출력도 유계인 성질. 전달 함수의 모든 극이 왼쪽 반평면에 있는 것과 같다.",
    "chapters": [
     "s-domain#stability"
    ]
   },
   {
    "ko": "E 계열",
    "en": "E series (preferred numbers)",
    "abbr": "",
    "def": "한 디케이드를 등비로 나눈 표준 부품값 목록(IEC 60063). E6·E12·E24·E48·E96·E192는 디케이드당 값이 6·12·24·48·96·192개이고, 허용 오차가 넓을수록 성긴 계열을 쓴다.",
    "chapters": [
     "formulas-data#eseries"
    ]
   },
   {
    "ko": "GMIN 스테핑",
    "en": "gmin stepping",
    "abbr": "",
    "def": "모든 마디(또는 접합)에 큰 컨덕턴스를 달아 쉽게 푼 뒤, 그 해를 초기값 삼아 컨덕턴스를 단계적으로 줄여 가는 직류 수렴 요령.",
    "chapters": [
     "circuit-simulation#newton"
    ]
   },
   {
    "ko": "IR 강하",
    "en": "IR drop",
    "abbr": "",
    "def": "배선 저항 \\(R\\)에 전류 \\(I\\)가 흘러 생기는 전압 강하 \\(IR\\). 칩 전원망에서는 패드에서 먼 셀의 공급 전압이 줄어 지연이 늘어난다.",
    "chapters": [
     "analysis-methods#mna"
    ]
   },
   {
    "ko": "L-안정",
    "en": "L-stable",
    "abbr": "",
    "def": "A-안정이면서 \\(z \\to -\\infty\\)에서 \\(R(z) \\to 0\\)인 성질. 후방 오일러는 L-안정이라 빠른 모드를 한 걸음에 지우고, 사다리꼴은 \\(R \\to -1\\)이라 아니다.",
    "chapters": [
     "circuit-simulation#transient"
    ]
   },
   {
    "ko": "LCR 미터",
    "en": "LCR meter",
    "abbr": "",
    "def": "소자에 정해진 진동수의 작은 교류 신호를 걸어 전압·전류 페이저의 비로 임피던스를 재고, 직렬·병렬 모형의 \\(R\\), \\(L\\), \\(C\\) 값으로 바꿔 보여 주는 측정기.",
    "chapters": [
     "phasors#impedance"
    ]
   },
   {
    "ko": "LU 분해",
    "en": "LU decomposition",
    "abbr": "",
    "def": "행렬을 아래삼각 행렬 \\(\\mathbf L\\)과 위삼각 행렬 \\(\\mathbf U\\)의 곱으로 나누는 것. 가우스 소거의 결과를 저장해 우변만 바뀌는 문제를 빠르게 다시 푼다.",
    "chapters": [
     "analysis-methods#mna"
    ]
   },
   {
    "ko": "RKM 코드",
    "en": "RKM code",
    "abbr": "",
    "def": "소수점 자리에 R·K·M 같은 글자를 넣어 값을 적는 표기(IEC 60062). 4k7 = 4.7 kΩ, 2R2 = 2.2 Ω, 4n7 = 4.7 nF처럼 쓰며, 인쇄가 흐려져 소수점이 사라져도 값이 바뀌지 않는다.",
    "chapters": [
     "formulas-data#units"
    ]
   },
   {
    "ko": "S 파라미터",
    "en": "scattering parameters",
    "abbr": "",
    "def": "입사파로 반사파를 나타내는 계수 \\(\\mathbf b = \\mathbf S\\mathbf a\\). 모든 포트를 기준 임피던스로 종단하고 재므로 고주파에서 쓰기 좋다.",
    "chapters": [
     "two-port#sparams"
    ]
   },
   {
    "ko": "SI 접두사",
    "en": "SI prefix",
    "abbr": "",
    "def": "SI 단위 앞에 붙여 10의 거듭제곱 배를 나타내는 기호. k(\\(10^3\\)), M(\\(10^6\\)), m(\\(10^{-3}\\)), µ(\\(10^{-6}\\)), n(\\(10^{-9}\\)) 등.",
    "chapters": [
     "circuit-variables#lumped"
    ]
   },
   {
    "ko": "SPICE",
    "en": "Simulation Program with Integrated Circuit Emphasis",
    "abbr": "",
    "def": "1970년대 UC 버클리에서 나온 범용 회로 시뮬레이터와 그 후손들. 넷리스트를 읽어 MNA 행렬을 세우고 뉴턴 반복과 수치 적분으로 직류·교류·과도 해석을 한다.",
    "chapters": [
     "circuit-simulation#netlist"
    ]
   },
   {
    "ko": "T 등가 회로",
    "en": "T-equivalent circuit",
    "abbr": "",
    "def": "상반 2포트를 직렬 팔 둘(\\(z_{11} - z_{12}\\), \\(z_{22} - z_{12}\\))과 가운데 가지 하나(\\(z_{12}\\))로 그린 등가 회로.",
    "chapters": [
     "two-port#ports"
    ]
   },
   {
    "ko": "Y 결선",
    "en": "wye (star) connection",
    "abbr": "",
    "def": "세 상의 한쪽 끝을 중성점 하나로 묶고, 다른 끝을 선에 연결하는 결선. 별 결선이라고도 한다. 선전류가 상전류와 같다.",
    "chapters": [
     "three-phase#wye"
    ]
   },
   {
    "ko": "Y 회로망",
    "en": "wye network",
    "abbr": "",
    "def": "세 저항이 한 중심 마디에서 각 단자로 뻗는 연결. T 회로망이라고도 한다.",
    "chapters": [
     "resistive-circuits#ydelta-bridge"
    ]
   },
   {
    "ko": "Y–Δ 기동",
    "en": "wye-delta starting",
    "abbr": "",
    "def": "전동기를 Y로 결선해 기동한 뒤 Δ로 바꾸는 기동법. 기동 전류와 기동 토크가 직입 기동의 1/3로 줄어든다.",
    "chapters": [
     "three-phase#delta"
    ]
   },
   {
    "ko": "Y–Δ 변환",
    "en": "wye–delta transformation",
    "abbr": "",
    "def": "세 단자 사이 어디서 재도 같은 저항을 주도록 Y 회로망과 Δ 회로망을 서로 바꾸는 공식.",
    "chapters": [
     "resistive-circuits#ydelta-bridge"
    ]
   },
   {
    "ko": "dBm",
    "en": "dBm",
    "abbr": "",
    "def": "1 mW를 기준으로 한 전력의 데시벨 표기. 0 dBm = 1 mW, 30 dBm = 1 W이고, 50 Ω에서 0 dBm은 약 0.224 V 실횻값이다.",
    "chapters": [
     "formulas-data#db"
    ]
   },
   {
    "ko": "g 파라미터",
    "en": "inverse hybrid parameters",
    "abbr": "",
    "def": "입력 전류와 출력 전압을 입력 전압과 출력 전류로 나타내는 계수. h 행렬의 역행렬이며 역 하이브리드 파라미터라고도 한다.",
    "chapters": [
     "two-port#h-params"
    ]
   },
   {
    "ko": "h 파라미터",
    "en": "h parameters",
    "abbr": "",
    "def": "\\(\\mathbf V_1 = h_{11}\\mathbf I_1 + h_{12}\\mathbf V_2\\), \\(\\mathbf I_2 = h_{21}\\mathbf I_1 + h_{22}\\mathbf V_2\\)의 계수. 입력은 테브난, 출력은 노턴 꼴이라 BJT 소신호 모형(\\(h_{ie}, h_{re}, h_{fe}, h_{oe}\\))에 쓴다.",
    "chapters": [
     "two-port#h-params"
    ]
   },
   {
    "ko": "s 영역",
    "en": "s-domain",
    "abbr": "",
    "def": "함수와 회로를 복소 진동수 \\(s\\)의 함수로 나타낸 세계. 시간 영역의 미분·적분이 \\(s\\)의 곱셈·나눗셈이 된다.",
    "chapters": [
     "laplace#definition"
    ]
   },
   {
    "ko": "s 영역 어드미턴스",
    "en": "s-domain admittance",
    "abbr": "",
    "def": "s 영역 임피던스의 역수 \\(Y(s) = I(s)/V(s)\\). 저항 \\(1/R\\), 인덕터 \\(1/(sL)\\), 커패시터 \\(sC\\)이다.",
    "chapters": [
     "s-domain#models"
    ]
   },
   {
    "ko": "s 영역 임피던스",
    "en": "s-domain impedance",
    "abbr": "",
    "def": "초기 조건이 0일 때 소자 단자의 \\(V(s)/I(s)\\). 저항 \\(R\\), 인덕터 \\(sL\\), 커패시터 \\(1/(sC)\\)이다.",
    "chapters": [
     "s-domain#models"
    ]
   },
   {
    "ko": "s 이동 성질",
    "en": "s-shift (frequency-shift) property",
    "abbr": "",
    "def": "\\(\\mathcal{L}\\{e^{-at}f(t)\\} = F(s + a)\\). 지수를 곱하면 변환이 \\(s\\) 축을 따라 옮겨지고, 극이 모두 \\(-a\\)만큼 이동한다.",
    "chapters": [
     "laplace#properties"
    ]
   },
   {
    "ko": "y 파라미터",
    "en": "admittance parameters",
    "abbr": "",
    "def": "포트 전압으로 포트 전류를 나타내는 계수 \\(\\mathbf I = \\mathbf y\\mathbf V\\). 각 값은 상대 포트를 단락(전압 0)하고 잰다. \\(\\mathbf y = \\mathbf z^{-1}\\).",
    "chapters": [
     "two-port#y-params"
    ]
   },
   {
    "ko": "z 파라미터",
    "en": "impedance parameters",
    "abbr": "",
    "def": "포트 전류로 포트 전압을 나타내는 계수 \\(\\mathbf V = \\mathbf z\\mathbf I\\). 각 값은 상대 포트를 개방(전류 0)하고 잰다.",
    "chapters": [
     "two-port#ports"
    ]
   },
   {
    "ko": "가극성 직렬",
    "en": "series-aiding",
    "abbr": "",
    "def": "결합 코일을 두 자속이 서로 돕도록 직렬로 이은 연결. 합성 인덕턴스는 \\(L_1 + L_2 + 2M\\)이다.",
    "chapters": [
     "magnetic-coupling#energy"
    ]
   },
   {
    "ko": "가산 증폭기",
    "en": "summing amplifier",
    "abbr": "",
    "def": "반전 증폭기의 가상 접지에 입력 저항을 여러 개 달아 입력을 가중 합하는 회로. \\(v_o = -R_f\\sum_k v_k/R_k\\).",
    "chapters": [
     "op-amps#sum-diff"
    ]
   },
   {
    "ko": "가산성",
    "en": "additivity",
    "abbr": "",
    "def": "두 입력을 함께 넣었을 때의 응답이 각각 따로 넣었을 때 응답의 합과 같은 성질: \\(f(x_1 + x_2) = f(x_1) + f(x_2)\\).",
    "chapters": [
     "circuit-theorems#linearity"
    ]
   },
   {
    "ko": "가상 단락",
    "en": "virtual short",
    "abbr": "",
    "def": "음되먹임이 걸린 이상 연산 증폭기에서 두 입력의 전압이 같아지는 성질(\\(v_+ = v_-\\)). 전압은 같지만 두 입력 사이로 전류는 흐르지 않는다.",
    "chapters": [
     "op-amps#ideal"
    ]
   },
   {
    "ko": "가상 접지",
    "en": "virtual ground",
    "abbr": "",
    "def": "비반전 입력이 접지된 회로에서 가상 단락 때문에 반전 입력도 0 V에 묶이는 것. 실제로 접지와 연결된 것은 아니다.",
    "chapters": [
     "op-amps#ideal"
    ]
   },
   {
    "ko": "가우스 소거법",
    "en": "Gaussian elimination",
    "abbr": "",
    "def": "행 연산으로 계수 행렬을 위삼각 꼴로 만든 뒤 거꾸로 대입해 연립 일차 방정식을 푸는 방법. \\(n\\)원이면 곱셈이 약 \\(n^3/3\\)번이다.",
    "chapters": [
     "analysis-methods#mna"
    ]
   },
   {
    "ko": "가유리 함수",
    "en": "improper rational function",
    "abbr": "",
    "def": "분자의 차수가 분모의 차수 이상인 유리 함수. 먼저 다항식 나눗셈으로 몫을 떼어 내야 하며, 몫은 시간 영역에서 임펄스와 그 도함수가 된다.",
    "chapters": [
     "laplace#inverse"
    ]
   },
   {
    "ko": "가지",
    "en": "branch",
    "abbr": "",
    "def": "저항이나 전원 같은 두 단자 소자 하나를 나타내는 회로의 한 부분.",
    "chapters": [
     "resistive-circuits#topology"
    ]
   },
   {
    "ko": "각진동수",
    "en": "angular frequency",
    "abbr": "",
    "def": "정현파의 위상이 1초에 도는 각 \\(\\omega = 2\\pi f\\). 단위는 rad/s.",
    "chapters": [
     "phasors#sinusoids"
    ]
   },
   {
    "ko": "갈바닉 절연",
    "en": "galvanic isolation",
    "abbr": "",
    "def": "두 회로 사이에 직류 전류가 흐르는 도체 경로가 없게 분리하는 것. 에너지와 신호는 자기장·빛·전기장으로만 넘어간다.",
    "chapters": [
     "magnetic-coupling#matching"
    ]
   },
   {
    "ko": "감극성 직렬",
    "en": "series-opposing",
    "abbr": "",
    "def": "결합 코일을 두 자속이 서로 상쇄되도록 직렬로 이은 연결. 합성 인덕턴스는 \\(L_1 + L_2 - 2M\\)이다.",
    "chapters": [
     "magnetic-coupling#energy"
    ]
   },
   {
    "ko": "감쇠 진동 각진동수",
    "en": "damped natural frequency",
    "abbr": "",
    "def": "부족 감쇠 응답이 실제로 진동하는 각진동수 \\(\\omega_d = \\sqrt{\\omega_0^2 - \\alpha^2} = \\omega_0\\sqrt{1 - \\zeta^2}\\). 늘 \\(\\omega_0\\)보다 작다.",
    "chapters": [
     "second-order#series"
    ]
   },
   {
    "ko": "감쇠비",
    "en": "damping ratio",
    "abbr": "",
    "def": "\\(\\zeta = \\alpha/\\omega_0\\). 1보다 크면 과감쇠, 1이면 임계 감쇠, 1보다 작으면 부족 감쇠다. 직렬 RLC에서 \\(\\zeta = (R/2)\\sqrt{C/L}\\).",
    "chapters": [
     "second-order#series"
    ]
   },
   {
    "ko": "강압 변압기",
    "en": "step-down transformer",
    "abbr": "",
    "def": "권선비 \\(n \\lt 1\\)이어서 2차 전압이 1차보다 작은 변압기.",
    "chapters": [
     "magnetic-coupling#ideal-xfmr"
    ]
   },
   {
    "ko": "강제 응답",
    "en": "forced response",
    "abbr": "",
    "def": "입력이 만들어 내는 응답 성분. 직류 입력이면 최종값 \\(x(\\infty)\\)인 상수다.",
    "chapters": [
     "first-order#step-response"
    ]
   },
   {
    "ko": "개루프 이득",
    "en": "open-loop gain",
    "abbr": "",
    "def": "되먹임 없이 잰 연산 증폭기 자체의 전압 이득 \\(A = v_o/(v_+ - v_-)\\). 보통 \\(10^5\\)–\\(10^7\\)(100–140 dB)이다.",
    "chapters": [
     "op-amps#model"
    ]
   },
   {
    "ko": "개방",
    "en": "open circuit",
    "abbr": "",
    "def": "저항이 무한대(\\(G = 0\\))인 상태. 어떤 전압이 걸려도 전류가 0이다.",
    "chapters": [
     "circuit-variables#resistance"
    ]
   },
   {
    "ko": "개방 전압",
    "en": "open-circuit voltage",
    "abbr": "",
    "def": "단자에 아무것도 달지 않았을 때(전류 0) 두 단자 사이의 전압 \\(v_{oc}\\). 테브난 전압과 같다.",
    "chapters": [
     "circuit-theorems#thevenin"
    ]
   },
   {
    "ko": "개방 회로 임피던스 파라미터",
    "en": "open-circuit impedance parameters",
    "abbr": "",
    "def": "z 파라미터의 다른 이름. 한 포트를 열어 전류를 0으로 두고 재기 때문에 붙은 이름이다.",
    "chapters": [
     "two-port#ports"
    ]
   },
   {
    "ko": "검류계",
    "en": "galvanometer",
    "abbr": "",
    "def": "작은 전류의 유무와 방향을 감지하는 민감한 전류계. 브리지의 평형을 확인하는 데 쓴다.",
    "chapters": [
     "resistive-circuits#ydelta-bridge"
    ]
   },
   {
    "ko": "게이지율",
    "en": "gauge factor",
    "abbr": "",
    "def": "변형률에 대한 저항의 상대 변화의 비. GF = (ΔR/R)/ε. 금속박 게이지는 약 2이다.",
    "chapters": [
     "resistive-circuits#ydelta-bridge"
    ]
   },
   {
    "ko": "결합 계수",
    "en": "coupling coefficient",
    "abbr": "",
    "def": "두 코일이 자속을 얼마나 공유하는지 나타내는 수 \\(k = M/\\sqrt{L_1L_2}\\). 에너지가 음이 될 수 없으므로 \\(0 \\le k \\le 1\\)이다.",
    "chapters": [
     "magnetic-coupling#energy"
    ]
   },
   {
    "ko": "결합 행렬",
    "en": "incidence matrix",
    "abbr": "",
    "def": "마디 × 가지 행렬로, 가지가 마디에서 나가면 \\(+1\\), 들어오면 \\(-1\\), 무관하면 0을 적는다. 열마다 \\(+1\\)과 \\(-1\\)이 하나씩 있다.",
    "chapters": [
     "circuit-simulation#netlist"
    ]
   },
   {
    "ko": "계단 응답",
    "en": "step response",
    "abbr": "",
    "def": "입력이 계단처럼 갑자기 바뀔 때(전원 투입, 스위칭)의 회로 응답.",
    "chapters": [
     "first-order#step-response"
    ]
   },
   {
    "ko": "계측 증폭기",
    "en": "instrumentation amplifier (in-amp)",
    "abbr": "",
    "def": "비반전 증폭기 두 개와 차동 증폭기 하나로 만든 3연산 증폭기 회로. 두 입력 저항이 모두 무한대이고 이득 \\((1 + 2R/R_G)(R_2/R_1)\\)을 \\(R_G\\) 하나로 정한다.",
    "chapters": [
     "op-amps#inamp-tia"
    ]
   },
   {
    "ko": "고리",
    "en": "loop",
    "abbr": "",
    "def": "한 마디에서 출발해 어떤 마디도 두 번 지나지 않고 출발점으로 돌아오는 닫힌 경로.",
    "chapters": [
     "resistive-circuits#topology"
    ]
   },
   {
    "ko": "고속 푸리에 변환",
    "en": "fast Fourier transform",
    "abbr": "",
    "def": "FFT. DFT를 \\(N^2\\) 대신 \\(N\\log_2 N\\) 정도의 연산으로 계산하는 알고리즘.",
    "chapters": [
     "fourier#transform"
    ]
   },
   {
    "ko": "고역 통과 필터",
    "en": "high-pass filter",
    "abbr": "",
    "def": "차단 주파수보다 높은 진동수를 통과시키고 낮은 진동수를 감쇠시키는 필터. 직렬 RC에서 저항 양단을 출력으로 한다.",
    "chapters": [
     "frequency-response#passive"
    ]
   },
   {
    "ko": "고윳값",
    "en": "eigenvalue",
    "abbr": "",
    "def": "\\(\\det(s\\mathbf I - \\mathbf A) = 0\\)을 만족하는 \\(s\\). 상태 방정식에서는 특성 방정식의 근과 같다. 2×2 행렬에서 \\(\\text{tr}\\,\\mathbf A = -2\\alpha\\), \\(\\det\\mathbf A = \\omega_0^2\\).",
    "chapters": [
     "second-order#state"
    ]
   },
   {
    "ko": "고조파",
    "en": "harmonic",
    "abbr": "",
    "def": "푸리에 급수에서 기본 진동수의 \\(n\\)배(\\(n \\ge 2\\)) 진동수를 가진 정현파 성분. \\(n\\)차 고조파라고 부른다.",
    "chapters": [
     "fourier#series"
    ]
   },
   {
    "ko": "공진",
    "en": "resonance",
    "abbr": "",
    "def": "회로의 입력 임피던스(또는 어드미턴스)가 순수 저항이 되는 상태. RLC에서는 \\(\\omega_0 = 1/\\sqrt{LC}\\)에서 인덕터와 커패시터의 리액턴스가 상쇄된다.",
    "chapters": [
     "frequency-response#series-res"
    ]
   },
   {
    "ko": "공진 각진동수",
    "en": "resonant frequency",
    "abbr": "",
    "def": "저항이 없을 때 LC가 진동하는 각진동수 \\(\\omega_0 = 1/\\sqrt{LC}\\). 비감쇠 고유 각진동수라고도 한다.",
    "chapters": [
     "second-order#series"
    ]
   },
   {
    "ko": "공통 모드 전압",
    "en": "common-mode voltage",
    "abbr": "",
    "def": "두 입력 전압의 평균 \\(v_{cm} = (v_1 + v_2)/2\\). 접지 전위 차·잡음·유도 전압처럼 두 선에 똑같이 실리는 성분이다.",
    "chapters": [
     "op-amps#sum-diff"
    ]
   },
   {
    "ko": "공통 모드 제거비",
    "en": "common-mode rejection ratio (CMRR)",
    "abbr": "",
    "def": "차동 이득과 공통 모드 이득의 비 \\(\\text{CMRR} = |A_{dm}/A_{cm}|\\), 흔히 dB로 쓴다. 저항 하나가 \\(\\varepsilon\\)만큼 어긋난 차동 증폭기는 약 \\((1 + G)/\\varepsilon\\)이다.",
    "chapters": [
     "op-amps#sum-diff"
    ]
   },
   {
    "ko": "공통 모드 초크",
    "en": "common-mode choke",
    "abbr": "",
    "def": "두 신호선을 한 철심에 같은 방향으로 감은 결합 코일. 차동 전류의 자속은 상쇄되고 공통 모드 전류만 큰 인덕턴스를 본다.",
    "chapters": [
     "magnetic-coupling#energy"
    ]
   },
   {
    "ko": "공학 표기법",
    "en": "engineering notation",
    "abbr": "",
    "def": "지수를 3의 배수로 맞춰 SI 접두사로 바로 읽을 수 있게 쓰는 수 표기. 예: \\(47\\,000\\ \\Omega\\) = 47 kΩ.",
    "chapters": [
     "circuit-variables#lumped"
    ]
   },
   {
    "ko": "과감쇠",
    "en": "overdamped",
    "abbr": "",
    "def": "\\(\\zeta > 1\\)이라 특성근이 서로 다른 두 음의 실수인 경우. 응답 \\(A_1e^{s_1t} + A_2e^{s_2t}\\)는 진동하지 않고 천천히 가라앉는다.",
    "chapters": [
     "second-order#series"
    ]
   },
   {
    "ko": "과도 응답",
    "en": "transient response",
    "abbr": "",
    "def": "시간이 지나면 사라지는 응답 성분. 1차 회로에서는 \\([x(0^+) - x(\\infty)]e^{-t/\\tau}\\).",
    "chapters": [
     "first-order#step-response"
    ]
   },
   {
    "ko": "과보상",
    "en": "overcompensation",
    "abbr": "",
    "def": "역률 개선 커패시터가 부하의 무효 전력보다 커서 전원 쪽이 앞선 역률이 된 상태. 경부하 때 전압 상승과 요금 할증을 부른다.",
    "chapters": [
     "ac-power#pf-correction"
    ]
   },
   {
    "ko": "관습 전류",
    "en": "conventional current",
    "abbr": "",
    "def": "양전하가 움직이는 방향을 전류의 방향으로 삼는 약속. 금속에서 전자는 관습 전류와 반대로 움직인다.",
    "chapters": [
     "circuit-variables#current"
    ]
   },
   {
    "ko": "관찰법",
    "en": "inspection method",
    "abbr": "",
    "def": "연립 방정식을 하나씩 유도하지 않고 회로도를 보고 바로 \\(\\mathbf G\\)(또는 \\(\\mathbf R\\))와 우변 벡터를 적는 방법. 독립 전원과 저항만 있을 때 쓴다.",
    "chapters": [
     "analysis-methods#nodal"
    ]
   },
   {
    "ko": "교류",
    "en": "alternating current, ac",
    "abbr": "",
    "def": "크기와 방향이 시간에 따라 주기적으로(대개 사인꼴로) 바뀌는 전류나 전압.",
    "chapters": [
     "circuit-variables#current"
    ]
   },
   {
    "ko": "교류 결합",
    "en": "AC coupling",
    "abbr": "",
    "def": "신호 경로에 커패시터를 직렬로 넣어 직류 성분을 막고 변하는 성분만 전달하는 방식. 계단 입력에는 \\(\\tau\\)로 0에 돌아가는 응답을 준다.",
    "chapters": [
     "first-order#op-amp-first-order"
    ]
   },
   {
    "ko": "교류 브리지",
    "en": "AC bridge",
    "abbr": "",
    "def": "네 임피던스 팔과 교류 전원, 검출기로 이루어진 측정 회로. 평형 조건 \\(\\mathbf Z_1\\mathbf Z_x = \\mathbf Z_2\\mathbf Z_3\\)은 크기 조건과 위상 조건 두 개를 뜻한다.",
    "chapters": [
     "ac-analysis#ac-bridge"
    ]
   },
   {
    "ko": "교류 정상 상태",
    "en": "sinusoidal steady state",
    "abbr": "",
    "def": "같은 진동수의 정현파 전원으로 구동되는 선형 회로에서 과도 응답이 사라진 뒤의 상태. 모든 전압·전류가 전원과 같은 진동수의 정현파이므로 페이저 하나로 나타낼 수 있다.",
    "chapters": [
     "ac-analysis"
    ]
   },
   {
    "ko": "교류 최대 전력 전달",
    "en": "AC maximum power transfer",
    "abbr": "",
    "def": "테브난 등가 \\(\\mathbf V_{th}\\), \\(\\mathbf Z_{th}\\)에 연결된 부하가 받는 평균 전력은 \\(\\mathbf Z_L = \\mathbf Z_{th}^*\\)일 때 최대이고 \\(P_{\\max} = |\\mathbf V_{th}|^2/4R_{th}\\)(실횻값)이다.",
    "chapters": [
     "ac-power#max-power"
    ]
   },
   {
    "ko": "구동점 임피던스",
    "en": "driving-point impedance",
    "abbr": "",
    "def": "같은 단자 쌍에서 잰 전압과 전류의 비 \\(V(s)/I(s)\\). 입력과 출력이 같은 포트인 전달 함수다.",
    "chapters": [
     "s-domain#tf"
    ]
   },
   {
    "ko": "구속 방정식",
    "en": "constraint equation",
    "abbr": "",
    "def": "전원이 미지수 사이에 정해 주는 관계식. 초마디에서는 \\(v_a - v_b = V_s\\), 초메시에서는 메시 전류의 차 = 전류원 전류.",
    "chapters": [
     "analysis-methods#supernode"
    ]
   },
   {
    "ko": "국소 절단 오차",
    "en": "local truncation error (LTE)",
    "abbr": "",
    "def": "앞 걸음의 값이 정확하다고 할 때 한 걸음에서 생기는 오차. 후방 오일러는 \\(h^2\\), 사다리꼴은 \\(h^3\\)에 비례하며, 시뮬레이터는 이것으로 시간 간격을 조절한다.",
    "chapters": [
     "circuit-simulation#transient"
    ]
   },
   {
    "ko": "권선비",
    "en": "turns ratio",
    "abbr": "",
    "def": "2차 감은 수와 1차 감은 수의 비 \\(n = N_2/N_1\\). 이상 변압기의 전압비와 같다.",
    "chapters": [
     "magnetic-coupling#ideal-xfmr"
    ]
   },
   {
    "ko": "궤적",
    "en": "trajectory",
    "abbr": "",
    "def": "시간이 흐르며 상태 점이 위상 평면에 그리는 곡선. 무손실 LC에서는 닫힌 곡선, 부족 감쇠에서는 안으로 감기는 나선이 된다.",
    "chapters": [
     "second-order#state"
    ]
   },
   {
    "ko": "극",
    "en": "pole",
    "abbr": "",
    "def": "전달 함수(또는 변환 \\(F(s)\\))의 분모를 0으로 만드는 \\(s\\) 값. 회로의 자연 진동수로, 위치가 응답의 감쇠율·진동수를 정하고 \\(j\\omega\\)가 극에 가까울수록 \\(|\\mathbf H|\\)가 커진다.",
    "chapters": [
     "frequency-response#transfer"
    ]
   },
   {
    "ko": "극형식",
    "en": "polar form",
    "abbr": "",
    "def": "복소수를 크기와 각으로 쓰는 꼴 \\(z = r\\angle\\phi\\). 곱셈·나눗셈에 편하다.",
    "chapters": [
     "phasors#complex"
    ]
   },
   {
    "ko": "근궤적",
    "en": "root locus",
    "abbr": "",
    "def": "되먹임 이득 같은 매개변수를 바꿀 때 폐루프 극이 s 평면에서 그리는 자취.",
    "chapters": [
     "s-domain#feedback"
    ]
   },
   {
    "ko": "기본 각진동수",
    "en": "fundamental angular frequency",
    "abbr": "",
    "def": "주기 \\(T\\)인 신호의 \\(\\omega_0 = 2\\pi/T\\). 모든 고조파의 각진동수는 이것의 정수배다.",
    "chapters": [
     "fourier#series"
    ]
   },
   {
    "ko": "기본파",
    "en": "fundamental",
    "abbr": "",
    "def": "푸리에 급수에서 \\(n = 1\\)인 성분. 신호와 같은 주기 \\(T\\)를 가진 정현파다.",
    "chapters": [
     "fourier#series"
    ]
   },
   {
    "ko": "기생 커패시턴스",
    "en": "parasitic capacitance",
    "abbr": "",
    "def": "의도하지 않았지만 도체 사이에 늘 존재하는 작은 정전 용량. 스위치 양단, 코일 감김 사이 등에 있다.",
    "chapters": [
     "capacitors-inductors#inductor"
    ]
   },
   {
    "ko": "기준 극성",
    "en": "reference polarity",
    "abbr": "",
    "def": "전압 \\(v\\)의 부호를 정하기 위해 소자 양 끝에 붙이는 +, − 표시. \\(v\\)는 + 쪽 전위에서 − 쪽 전위를 뺀 값이다.",
    "chapters": [
     "circuit-variables#voltage"
    ]
   },
   {
    "ko": "기준 마디",
    "en": "reference node",
    "abbr": "",
    "def": "전위를 0 V로 정한 마디. 회로도에서 접지 기호로 표시하며, 바꾸어도 마디 사이 전압과 가지 전류는 변하지 않는다.",
    "chapters": [
     "analysis-methods#nodal"
    ]
   },
   {
    "ko": "기준 방향",
    "en": "reference direction",
    "abbr": "",
    "def": "전류 \\(i\\)의 부호를 정하기 위해 미리 그려 두는 화살표. 계산한 \\(i\\)가 음수면 실제 전류는 화살표 반대로 흐른다.",
    "chapters": [
     "circuit-variables#current"
    ]
   },
   {
    "ko": "기준 임피던스",
    "en": "reference impedance",
    "abbr": "",
    "def": "S 파라미터를 정의하는 기준 저항 \\(Z_0\\). 보통 50 Ω이며, 측정 포트의 종단 임피던스와 같다.",
    "chapters": [
     "two-port#sparams"
    ]
   },
   {
    "ko": "기함수",
    "en": "odd function",
    "abbr": "",
    "def": "\\(f(-t) = -f(t)\\)인 함수. 푸리에 급수에 사인 항만 있다(\\(a_0 = a_n = 0\\)).",
    "chapters": [
     "fourier#symmetry"
    ]
   },
   {
    "ko": "깁스 현상",
    "en": "Gibbs phenomenon",
    "abbr": "",
    "def": "불연속점 근처에서 부분합이 점프의 약 9 %만큼 넘쳐 오르는 현상. \\(N\\)을 늘려도 높이는 줄지 않고 폭만 좁아진다.",
    "chapters": [
     "fourier#series"
    ]
   },
   {
    "ko": "꺾임 주파수",
    "en": "corner (break) frequency",
    "abbr": "",
    "def": "보드 점근선의 기울기가 바뀌는 진동수. 1차 인수 \\((1 + j\\omega/\\omega_c)\\)에서는 \\(\\omega_c\\)이고, 실제 곡선은 거기서 점근선과 3 dB 차이 난다.",
    "chapters": [
     "frequency-response#bode"
    ]
   },
   {
    "ko": "나이퀴스트 조건",
    "en": "Nyquist criterion",
    "abbr": "",
    "def": "표본화 진동수가 신호 최고 진동수의 두 배보다 커야 한다는 조건 \\(f_s > 2f_{\\max}\\).",
    "chapters": [
     "fourier#transform"
    ]
   },
   {
    "ko": "나이퀴스트 진동수",
    "en": "Nyquist frequency",
    "abbr": "",
    "def": "표본화 진동수의 절반 \\(f_s/2\\). 이보다 높은 성분은 표본화 뒤 원래 진동수로 복원할 수 없다.",
    "chapters": [
     "frequency-response#active"
    ]
   },
   {
    "ko": "널러",
    "en": "nullor",
    "abbr": "",
    "def": "널레이터와 노레이터의 짝. 이상 연산 증폭기의 MNA 모형으로, 출력 전류 미지수 하나와 \\(v_+ - v_- = 0\\) 식 하나를 더한다.",
    "chapters": [
     "circuit-simulation#stamps"
    ]
   },
   {
    "ko": "널레이터",
    "en": "nullator",
    "abbr": "",
    "def": "전압도 전류도 0인 이상 2단자 소자. 이상 연산 증폭기의 입력 쪽(가상 단락)을 나타낸다.",
    "chapters": [
     "circuit-simulation#stamps"
    ]
   },
   {
    "ko": "네퍼",
    "en": "neper (Np)",
    "abbr": "",
    "def": "진폭 비를 자연로그로 나타낸 단위. \\(\\ln(V_2/V_1)\\) Np이며 1 Np = 8.686 dB이다.",
    "chapters": [
     "formulas-data#db"
    ]
   },
   {
    "ko": "네퍼 진동수",
    "en": "neper frequency",
    "abbr": "",
    "def": "자연 응답의 포락선이 줄어드는 빠르기 \\(\\alpha\\)(단위 Np/s 또는 s⁻¹). 직렬 RLC에서 \\(\\alpha = R/2L\\), 병렬 RLC에서 \\(\\alpha = 1/2RC\\)이다.",
    "chapters": [
     "second-order#series"
    ]
   },
   {
    "ko": "넷리스트",
    "en": "netlist",
    "abbr": "",
    "def": "회로를 소자 이름, 연결 마디, 값을 한 줄씩 적은 목록. 회로 시뮬레이터는 이를 읽어 스탬프로 행렬을 만든다.",
    "chapters": [
     "analysis-methods#mna"
    ]
   },
   {
    "ko": "노레이터",
    "en": "norator",
    "abbr": "",
    "def": "전압과 전류가 회로가 요구하는 어떤 값이든 될 수 있는 이상 2단자 소자. 이상 연산 증폭기의 출력 쪽을 나타낸다.",
    "chapters": [
     "circuit-simulation#stamps"
    ]
   },
   {
    "ko": "노치 필터",
    "en": "notch filter",
    "abbr": "",
    "def": "좁은 대역 하나만 깊게 지우는 대역 저지 필터. 60 Hz 험 제거 등에 쓴다.",
    "chapters": [
     "frequency-response#passive"
    ]
   },
   {
    "ko": "노턴 등가 회로",
    "en": "Norton equivalent circuit",
    "abbr": "",
    "def": "전류원 \\(I_N\\)과 병렬 저항 \\(R_N\\)으로 이루어진, 원래 회로망과 단자 특성이 같은 등가 회로. \\(V_{th} = R_{th}I_N\\)이며 교류에서는 \\(\\mathbf I_N\\)과 \\(\\mathbf Z_{th}\\)로 쓴다.",
    "chapters": [
     "circuit-theorems#thevenin"
    ]
   },
   {
    "ko": "노턴 전류",
    "en": "Norton current",
    "abbr": "",
    "def": "노턴 등가 회로의 전류원 값 \\(I_N\\). 단자의 단락 전류 \\(i_{sc}\\)와 같고 \\(I_N = V_{th}/R_{th}\\)이다.",
    "chapters": [
     "circuit-theorems#thevenin"
    ]
   },
   {
    "ko": "노턴 정리",
    "en": "Norton's theorem",
    "abbr": "",
    "def": "두 단자에서 본 선형 회로망은 전류원 \\(I_N\\)과 병렬 저항 \\(R_N\\) 하나로 바꿀 수 있다는 정리. \\(I_N = i_{sc}\\), \\(R_N = R_{th}\\)이며 테브난 등가 회로에 전원 변환을 한 것과 같다.",
    "chapters": [
     "circuit-theorems#thevenin"
    ]
   },
   {
    "ko": "누설 인덕턴스",
    "en": "leakage inductance",
    "abbr": "",
    "def": "누설 자속에 해당하는 인덕턴스. 실제 변압기 등가 회로에서 각 권선에 직렬로 들어가며 고주파 응답을 제한한다.",
    "chapters": [
     "magnetic-coupling#real-xfmr"
    ]
   },
   {
    "ko": "누설 자속",
    "en": "leakage flux",
    "abbr": "",
    "def": "한 코일이 만든 자속 가운데 다른 코일을 꿰뚫지 못하고 자기 코일만 감싸는 부분. 결합 계수를 1보다 작게 만든다.",
    "chapters": [
     "magnetic-coupling#mutual"
    ]
   },
   {
    "ko": "누설 전류",
    "en": "leakage current",
    "abbr": "",
    "def": "절연체를 통해 커패시터 두 전극 사이로 조금씩 새는 직류 전류. 모형에서는 \\(C\\)에 병렬인 큰 저항으로 나타낸다.",
    "chapters": [
     "capacitors-inductors#real-components"
    ]
   },
   {
    "ko": "뉴턴–랩슨 방법",
    "en": "Newton–Raphson method",
    "abbr": "",
    "def": "비선형 방정식 \\(\\mathbf f(\\mathbf x) = \\mathbf 0\\)을 현재 추정점의 접선(야코비 행렬)으로 직선화해 \\(\\mathbf J\\,\\Delta\\mathbf x = -\\mathbf f\\)를 풀고 갱신하기를 되풀이하는 반복법.",
    "chapters": [
     "circuit-simulation#newton"
    ]
   },
   {
    "ko": "느슨한 결합",
    "en": "loosely coupled",
    "abbr": "",
    "def": "결합 계수가 0.5보다 작은 경우. 공심 코일이나 무선 충전 패드처럼 떨어져 있는 코일이 해당한다.",
    "chapters": [
     "magnetic-coupling#energy"
    ]
   },
   {
    "ko": "능동 소자",
    "en": "active element",
    "abbr": "",
    "def": "알짜 에너지를 외부 회로에 공급할 수 있는 소자. 독립·종속 전원, 이를 모형으로 쓰는 트랜지스터 등.",
    "chapters": [
     "circuit-variables#power"
    ]
   },
   {
    "ko": "능동 저역 통과 필터",
    "en": "active low-pass filter",
    "abbr": "",
    "def": "연산 증폭기와 RC로 만든 저역 통과 필터. 1차 회로는 손실 적분기와 같다.",
    "chapters": [
     "first-order#op-amp-first-order"
    ]
   },
   {
    "ko": "능동 필터",
    "en": "active filter",
    "abbr": "",
    "def": "연산 증폭기 같은 능동 소자를 쓴 필터. 인덕터 없이 이득을 주고, 출력 저항이 낮아 부하의 영향을 받지 않는다.",
    "chapters": [
     "frequency-response#active"
    ]
   },
   {
    "ko": "다르송발 계기",
    "en": "d'Arsonval meter movement",
    "abbr": "",
    "def": "자석 사이의 코일이 전류에 비례해 바늘을 돌리는 아날로그 계기 구동부. 전 눈금 전류와 내부 저항으로 규정된다.",
    "chapters": [
     "resistive-circuits#meters"
    ]
   },
   {
    "ko": "단권 변압기",
    "en": "autotransformer",
    "abbr": "",
    "def": "1차와 2차가 권선 하나를 나눠 쓰는 변압기. 작고 효율이 높지만 절연이 없다.",
    "chapters": [
     "magnetic-coupling#matching"
    ]
   },
   {
    "ko": "단락",
    "en": "short circuit",
    "abbr": "",
    "def": "저항이 0인 연결. 어떤 전류가 흘러도 양단 전압이 0이다.",
    "chapters": [
     "circuit-variables#resistance"
    ]
   },
   {
    "ko": "단락 전류",
    "en": "short-circuit current",
    "abbr": "",
    "def": "두 단자를 도선으로 이었을 때(전압 0) 흐르는 전류 \\(i_{sc}\\). 노턴 전류와 같고 \\(R_{th} = v_{oc}/i_{sc}\\)이다.",
    "chapters": [
     "circuit-theorems#thevenin"
    ]
   },
   {
    "ko": "단락 회로 어드미턴스 파라미터",
    "en": "short-circuit admittance parameters",
    "abbr": "",
    "def": "y 파라미터의 다른 이름. 한 포트를 단락해 전압을 0으로 두고 재기 때문에 붙은 이름이다.",
    "chapters": [
     "two-port#y-params"
    ]
   },
   {
    "ko": "단방향",
    "en": "unilateral",
    "abbr": "",
    "def": "출력에서 입력으로 되돌아오는 전달이 없는 2포트(\\(z_{12} = y_{12} = h_{12} = 0\\)). 입력 임피던스가 부하와 무관하다.",
    "chapters": [
     "two-port#h-params"
    ]
   },
   {
    "ko": "단상 등가 회로",
    "en": "per-phase equivalent circuit",
    "abbr": "",
    "def": "평형 Y–Y 회로에서 a상 하나만 떼어 낸 회로(중성선의 임피던스는 0으로 둔다). 여기서 구한 값을 ±120° 돌리면 b상과 c상의 값이 된다.",
    "chapters": [
     "three-phase#wye"
    ]
   },
   {
    "ko": "단순 극",
    "en": "simple pole",
    "abbr": "",
    "def": "한 번만 나타나는 극. 부분 분수 항은 \\(K/(s - p)\\)이고 시간 항은 \\(Ke^{pt}\\)다.",
    "chapters": [
     "laplace#inverse"
    ]
   },
   {
    "ko": "단위 계단 함수",
    "en": "unit step function",
    "abbr": "",
    "def": "\\(t \\lt 0\\)에서 0, \\(t > 0\\)에서 1인 함수 \\(u(t)\\). 스위칭을 수식으로 나타낸다.",
    "chapters": [
     "first-order#singularity"
    ]
   },
   {
    "ko": "단위 램프 함수",
    "en": "unit ramp function",
    "abbr": "",
    "def": "\\(r(t) = t\\,u(t)\\). 기울기 1로 올라가는 경사이며 \\(dr/dt = u(t)\\)이다.",
    "chapters": [
     "first-order#singularity"
    ]
   },
   {
    "ko": "단위 임펄스 함수",
    "en": "unit impulse function",
    "abbr": "",
    "def": "\\(t = 0\\) 밖에서는 0이고 넓이가 1인 함수 \\(\\delta(t) = du/dt\\).",
    "chapters": [
     "first-order#singularity"
    ]
   },
   {
    "ko": "단위 출력법",
    "en": "unit-output method",
    "abbr": "",
    "def": "사다리 회로에서 출력을 1(예: \\(v_o = 1\\) V)로 가정하고 출력 쪽부터 전류·전압을 거꾸로 쌓아 필요한 입력을 구한 뒤, 동차성으로 실제 출력을 비례 환산하는 방법.",
    "chapters": [
     "circuit-theorems#linearity"
    ]
   },
   {
    "ko": "단일 고리 회로",
    "en": "single-loop circuit",
    "abbr": "",
    "def": "모든 소자가 한 고리에 직렬로 놓여 같은 전류가 흐르는 회로. KVL 식 하나로 풀린다.",
    "chapters": [
     "resistive-circuits#kvl"
    ]
   },
   {
    "ko": "단일 마디 쌍 회로",
    "en": "single-node-pair circuit",
    "abbr": "",
    "def": "모든 소자가 같은 두 마디 사이에 병렬로 놓여 같은 전압을 받는 회로. KCL 식 하나로 풀린다.",
    "chapters": [
     "resistive-circuits#kvl"
    ]
   },
   {
    "ko": "대각 우세",
    "en": "diagonal dominance",
    "abbr": "",
    "def": "각 행의 대각 성분이 같은 행 비대각 성분의 절댓값 합보다 작지 않은 성질. 이런 행렬은 행 교환 없이도 가우스 소거가 안정하다.",
    "chapters": [
     "analysis-methods#nodal"
    ]
   },
   {
    "ko": "대수 감쇠율",
    "en": "logarithmic decrement",
    "abbr": "",
    "def": "같은 방향으로 이웃한 두 봉우리 크기 비의 자연로그 \\(\\delta = \\ln(x_n/x_{n+1}) = 2\\pi\\zeta/\\sqrt{1-\\zeta^2}\\). 측정 파형에서 감쇠비를 구할 때 쓴다.",
    "chapters": [
     "second-order#step"
    ]
   },
   {
    "ko": "대역 저지 필터",
    "en": "band-stop filter",
    "abbr": "",
    "def": "\\(\\omega_1\\)과 \\(\\omega_2\\) 사이의 진동수를 감쇠시키는 필터. 직렬 RLC에서 L+C 양단을 출력으로 한다.",
    "chapters": [
     "frequency-response#passive"
    ]
   },
   {
    "ko": "대역 통과 필터",
    "en": "band-pass filter",
    "abbr": "",
    "def": "\\(\\omega_1\\)과 \\(\\omega_2\\) 사이의 진동수만 통과시키는 필터. 직렬 RLC에서 저항 양단을 출력으로 한다.",
    "chapters": [
     "frequency-response#passive"
    ]
   },
   {
    "ko": "대역폭",
    "en": "bandwidth",
    "abbr": "",
    "def": "두 반전력 진동수의 차 \\(B = \\omega_2 - \\omega_1\\). 직렬 RLC에서는 \\(R/L\\), 병렬 RLC에서는 \\(1/RC\\).",
    "chapters": [
     "frequency-response#series-res"
    ]
   },
   {
    "ko": "대칭 회로망",
    "en": "symmetric network",
    "abbr": "",
    "def": "두 포트를 맞바꿔도 바깥에서 구별되지 않는 상반 2포트. 여기에 \\(z_{11} = z_{22}\\), \\(A = D\\), \\(S_{11} = S_{22}\\)가 더해진다.",
    "chapters": [
     "two-port#convert"
    ]
   },
   {
    "ko": "데시벨",
    "en": "decibel (dB)",
    "abbr": "",
    "def": "크기 비를 로그로 나타낸 단위. 전압 이득은 \\(20\\log_{10}|\\mathbf H|\\) dB, 전력 이득은 \\(10\\log_{10}(P_2/P_1)\\) dB.",
    "chapters": [
     "frequency-response#bode"
    ]
   },
   {
    "ko": "동기 속도",
    "en": "synchronous speed",
    "abbr": "",
    "def": "회전 자기장이 도는 속도. 극수 \\(p\\), 주파수 \\(f\\)일 때 \\(n_s = 120 f / p\\) rpm이다.",
    "chapters": [
     "three-phase#balanced"
    ]
   },
   {
    "ko": "동반 모형",
    "en": "companion model",
    "abbr": "",
    "def": "비선형 소자나 에너지 저장 소자를 한 번의 반복 또는 한 시간 간격 동안 같은 구실을 하는 컨덕턴스 \\(G_{eq}\\)와 전류원 \\(I_{eq}\\)의 병렬로 바꾼 선형 등가 회로.",
    "chapters": [
     "circuit-simulation#newton"
    ]
   },
   {
    "ko": "동시 스위칭 잡음",
    "en": "simultaneous switching noise, SSN",
    "abbr": "",
    "def": "많은 출력 버퍼가 동시에 스위칭하며 전원·접지 경로의 인덕턴스에 생기는 잡음의 총칭. 접지 바운스와 전원 처짐을 포함한다.",
    "chapters": [
     "second-order#ringing"
    ]
   },
   {
    "ko": "동작점",
    "en": "operating point",
    "abbr": "",
    "def": "회로에 연결된 소자가 실제로 놓이는 전류–전압 특성 위의 한 점 \\((V, I)\\). 비선형 소자에서는 부하선과 특성 곡선의 교점이며 Q점이라고도 한다.",
    "chapters": [
     "circuit-variables#sources"
    ]
   },
   {
    "ko": "동차성",
    "en": "homogeneity",
    "abbr": "",
    "def": "입력을 \\(k\\)배 하면 응답도 \\(k\\)배가 되는 성질. 비례성이라고도 한다: \\(f(kx) = kf(x)\\).",
    "chapters": [
     "circuit-theorems#linearity"
    ]
   },
   {
    "ko": "되먹임 계수",
    "en": "feedback factor",
    "abbr": "",
    "def": "출력 전압 가운데 입력 쪽으로 되돌아가는 비율 \\(\\beta\\). 반전·비반전 증폭기 모두 \\(\\beta = R_1/(R_1 + R_f)\\)이다.",
    "chapters": [
     "op-amps#ideal"
    ]
   },
   {
    "ko": "뒤진 역률",
    "en": "lagging power factor",
    "abbr": "",
    "def": "전류가 전압보다 뒤지는 유도성 부하의 역률(지상 역률). 무효 전력 \\(Q > 0\\).",
    "chapters": [
     "ac-power#power-factor"
    ]
   },
   {
    "ko": "뒤진다",
    "en": "lag",
    "abbr": "",
    "def": "같은 진동수의 두 정현파에서 봉우리가 나중에 오는 쪽(위상각이 작은 쪽)을 두고 하는 말.",
    "chapters": [
     "phasors#sinusoids"
    ]
   },
   {
    "ko": "듀티비",
    "en": "duty cycle",
    "abbr": "",
    "def": "펄스열의 한 주기 가운데 높은 상태의 시간 비율 \\(D = T_1/T\\).",
    "chapters": [
     "first-order#switching-pulses"
    ]
   },
   {
    "ko": "등가 저항",
    "en": "equivalent resistance",
    "abbr": "",
    "def": "두 단자에서 보았을 때 원래 저항망과 같은 전압–전류 관계를 주는 저항 하나의 값.",
    "chapters": [
     "resistive-circuits#series-parallel"
    ]
   },
   {
    "ko": "등가 정전 용량",
    "en": "equivalent capacitance",
    "abbr": "",
    "def": "여러 커패시터의 결합과 같은 전압–전류 관계를 주는 커패시터 하나의 용량. 병렬은 더하고, 직렬은 역수를 더한다.",
    "chapters": [
     "capacitors-inductors#combinations"
    ]
   },
   {
    "ko": "등가 직렬 인덕턴스",
    "en": "equivalent series inductance, ESL",
    "abbr": "",
    "def": "실제 커패시터를 지나는 전류 고리(실장 패드·비아 포함)의 인덕턴스. 자기 공진 위에서 \\(|Z|\\)를 \\(2\\pi f\\,\\text{ESL}\\)로 정한다.",
    "chapters": [
     "capacitors-inductors#real-components"
    ]
   },
   {
    "ko": "등가 직렬 저항",
    "en": "equivalent series resistance, ESR",
    "abbr": "",
    "def": "실제 커패시터의 전극·단자 저항과 유전 손실을 직렬 저항 하나로 나타낸 값. 자기 공진 주파수에서 \\(|Z|\\)의 바닥이 된다.",
    "chapters": [
     "capacitors-inductors#real-components"
    ]
   },
   {
    "ko": "디리클레 조건",
    "en": "Dirichlet conditions",
    "abbr": "",
    "def": "푸리에 급수가 수렴할 충분조건: 한 주기에서 절대 적분 가능하고 극값과 불연속점이 유한 개. 불연속점에서는 좌우 극한의 평균으로 수렴한다.",
    "chapters": [
     "fourier#series"
    ]
   },
   {
    "ko": "디커플링 커패시터",
    "en": "decoupling capacitor",
    "abbr": "",
    "def": "칩 전원 핀 가까이 두어 갑작스러운 전류 요구를 공급하고 전원 잡음을 접지로 돌리는 커패시터.",
    "chapters": [
     "capacitors-inductors#real-components"
    ]
   },
   {
    "ko": "디케이드",
    "en": "decade",
    "abbr": "",
    "def": "진동수가 10배 바뀌는 간격. 보드 선도의 기울기를 dB/dec로 나타낸다.",
    "chapters": [
     "frequency-response#bode"
    ]
   },
   {
    "ko": "라플라스 변환",
    "en": "Laplace transform",
    "abbr": "",
    "def": "시간 함수 \\(f(t)\\)에 \\(e^{-st}\\)를 곱해 \\(0^-\\)부터 무한대까지 적분한 \\(F(s) = \\int_{0^-}^{\\infty} f(t)e^{-st}\\,dt\\). 미분 방정식을 \\(s\\)의 대수 방정식으로 바꾼다.",
    "chapters": [
     "laplace#definition"
    ]
   },
   {
    "ko": "레일 투 레일",
    "en": "rail-to-rail",
    "abbr": "",
    "def": "출력(또는 입력 공통 모드 범위)이 전원 레일에서 수십 mV 안쪽까지 움직이는 연산 증폭기의 성질. 저전압 단전원 회로에서 신호 범위를 넓힌다.",
    "chapters": [
     "op-amps#nonideal"
    ]
   },
   {
    "ko": "레일리 정리",
    "en": "Rayleigh's theorem",
    "abbr": "",
    "def": "비주기 신호의 에너지가 시간 영역과 진동수 영역에서 같다는 정리 \\(\\int |f|^2 dt = \\frac{1}{2\\pi}\\int |F(\\omega)|^2 d\\omega\\). 에너지형 파시발 정리다.",
    "chapters": [
     "fourier#transform"
    ]
   },
   {
    "ko": "록인 증폭기",
    "en": "lock-in amplifier",
    "abbr": "",
    "def": "신호를 기준 진동수의 코사인·사인과 곱해 오래 평균하는 계측기. 기준 진동수 성분의 페이저 \\(X\\), \\(Y\\)만 남기고 다른 진동수의 잡음을 걸러 낸다.",
    "chapters": [
     "ac-analysis#phasor-diagram"
    ]
   },
   {
    "ko": "루스–후르비츠 판별법",
    "en": "Routh–Hurwitz criterion",
    "abbr": "",
    "def": "특성 다항식의 근을 구하지 않고 계수 표만으로 오른쪽 반평면 근의 개수를 세는 방법. 2차 다항식은 계수가 모두 양이면 안정이다.",
    "chapters": [
     "s-domain#stability"
    ]
   },
   {
    "ko": "루프 이득",
    "en": "loop gain",
    "abbr": "",
    "def": "개루프 이득과 되먹임 계수의 곱 \\(A\\beta\\). 클수록 폐루프 이득이 \\(1/\\beta\\)에 가까워지고, 이득 오차는 약 \\(1/(A\\beta)\\)이다.",
    "chapters": [
     "op-amps#ideal"
    ]
   },
   {
    "ko": "리사주 도형",
    "en": "Lissajous figure",
    "abbr": "",
    "def": "두 신호를 오실로스코프 XY 모드의 가로·세로축에 넣어 생기는 도형. 같은 진동수면 타원이 되고 \\(\\sin|\\phi| = b/a\\)로 위상차를 읽는다.",
    "chapters": [
     "ac-analysis#phasor-diagram"
    ]
   },
   {
    "ko": "리액턴스",
    "en": "reactance",
    "abbr": "",
    "def": "임피던스의 허수부 \\(X\\). 양수면 유도성, 음수면 용량성이다.",
    "chapters": [
     "phasors#impedance"
    ]
   },
   {
    "ko": "리플",
    "en": "ripple",
    "abbr": "",
    "def": "직류 출력이나 인덕터 전류 위에 스위칭 주기로 남는 작은 오르내림. 벅 변환기의 전류 리플은 \\(\\Delta i = (V_{in} - V_{out})DT/L\\)이다.",
    "chapters": [
     "capacitors-inductors#inductor"
    ]
   },
   {
    "ko": "링잉",
    "en": "ringing",
    "abbr": "",
    "def": "계단 입력이나 스위칭 뒤 부족 감쇠 회로의 전압·전류가 최종값 주위에서 \\(\\omega_d\\)로 출렁이며 줄어드는 현상.",
    "chapters": [
     "second-order#step"
    ]
   },
   {
    "ko": "마디",
    "en": "node",
    "abbr": "",
    "def": "둘 이상의 소자가 이상 도선으로 만나는 점. 한 마디 위의 모든 점은 같은 전압이다.",
    "chapters": [
     "circuit-variables#voltage"
    ]
   },
   {
    "ko": "마디 전압",
    "en": "node voltage",
    "abbr": "",
    "def": "기준 마디에 대한 어떤 마디의 전압 \\(v_k\\). 마디 전압을 모두 알면 모든 가지의 전압과 전류가 정해진다.",
    "chapters": [
     "analysis-methods#nodal"
    ]
   },
   {
    "ko": "마디 해석",
    "en": "nodal analysis",
    "abbr": "",
    "def": "기준 마디를 정하고 나머지 마디의 전압을 미지수로 삼아 마디마다 KCL을 쓰는 체계적 회로 해석법. 저항 전류를 \\(G(v_a - v_b)\\)로 써서 \\(N-1\\)개의 연립 방정식을 얻는다.",
    "chapters": [
     "analysis-methods#nodal"
    ]
   },
   {
    "ko": "맥스웰 브리지",
    "en": "Maxwell bridge",
    "abbr": "",
    "def": "\\(R_1 \\parallel C_1\\) 팔로 미지 코일을 재는 브리지. 평형에서 \\(L_x = R_2R_3C_1\\), \\(R_x = R_2R_3/R_1\\)이고 진동수와 무관하다.",
    "chapters": [
     "ac-analysis#ac-bridge"
    ]
   },
   {
    "ko": "메시",
    "en": "mesh",
    "abbr": "",
    "def": "평면 회로에서 안쪽에 다른 가지를 품지 않은 고리(창문 하나). 가지 \\(B\\)개, 마디 \\(N\\)개인 연결된 평면 회로에는 \\(B - N + 1\\)개가 있다.",
    "chapters": [
     "resistive-circuits#topology"
    ]
   },
   {
    "ko": "메시 전류",
    "en": "mesh current",
    "abbr": "",
    "def": "메시 테두리를 따라 도는 것으로 가정한 가상의 전류(보통 시계 방향). 공유 가지의 실제 전류는 두 메시 전류의 차다.",
    "chapters": [
     "analysis-methods#mesh"
    ]
   },
   {
    "ko": "메시 해석",
    "en": "mesh analysis",
    "abbr": "",
    "def": "평면 회로의 메시 전류를 미지수로 삼아 메시마다 KVL을 쓰는 체계적 회로 해석법. KCL은 저절로 만족된다.",
    "chapters": [
     "analysis-methods#mesh"
    ]
   },
   {
    "ko": "면저항",
    "en": "sheet resistance",
    "abbr": "",
    "def": "두께 \\(t\\)가 일정한 얇은 막의 저항률을 두께로 나눈 값 \\(R_s = \\rho/t\\)(Ω/□). 막 저항은 \\(R = R_s L/W\\).",
    "chapters": [
     "circuit-variables#resistance"
    ]
   },
   {
    "ko": "목표 임피던스",
    "en": "target impedance",
    "abbr": "",
    "def": "전원 리플을 허용 범위 안에 두기 위해 전력 분배망이 넘지 말아야 할 임피던스. \\(Z_t = V_{DD}\\times(\\text{허용 리플 비율})/\\Delta I\\).",
    "chapters": [
     "capacitors-inductors#real-components"
    ]
   },
   {
    "ko": "무전원 회로",
    "en": "source-free circuit",
    "abbr": "",
    "def": "독립 전원이 없거나 끊어진 뒤, 저장 소자에 남은 에너지만으로 전류가 흐르는 회로.",
    "chapters": [
     "first-order#source-free-rc"
    ]
   },
   {
    "ko": "무효 전력",
    "en": "reactive power",
    "abbr": "",
    "def": "복소 전력의 허수부 \\(Q = V_{\\text{rms}}I_{\\text{rms}}\\sin\\theta\\)(VAR). 전원과 리액턴스 사이를 오가는 에너지의 크기를 나타내며 평균 전력에 기여하지 않는다.",
    "chapters": [
     "ac-power#complex-power"
    ]
   },
   {
    "ko": "무효 전력계",
    "en": "varmeter",
    "abbr": "",
    "def": "전압 코일 신호를 90° 늦춰 \\(\\text{Im}\\{\\mathbf V\\mathbf I^*\\} = Q\\)를 읽는 계기(바르계).",
    "chapters": [
     "ac-power#metering"
    ]
   },
   {
    "ko": "문턱 전압",
    "en": "threshold voltage",
    "abbr": "",
    "def": "비교기나 슈미트 트리거의 출력이 뒤집히는 입력 전압. 반전 슈미트 트리거에서는 \\(V_{TH,TL} = (R_1V_{\\text{ref}} \\pm R_2V_{\\text{sat}})/(R_1 + R_2)\\)이다.",
    "chapters": [
     "op-amps#comparator"
    ]
   },
   {
    "ko": "미분기",
    "en": "differentiator",
    "abbr": "",
    "def": "적분기의 \\(R\\)과 \\(C\\)를 맞바꾸어 \\(v_o = -RC\\,dv_i/dt\\)를 내는 연산 증폭기 회로. 고주파 잡음에 약해 입력에 작은 직렬 저항을 넣는다.",
    "chapters": [
     "capacitors-inductors#integrator"
    ]
   },
   {
    "ko": "밀만 정리",
    "en": "Millman's theorem",
    "abbr": "",
    "def": "두 마디 사이에 병렬로 놓인 가지(전압원 + 직렬 저항, 전류원, 저항)의 공통 전압은 \\(v = \\dfrac{\\sum V_k/R_k + \\sum I_k}{\\sum 1/R_k}\\)라는 정리. 마디 해석을 한 마디에 적용한 것이다.",
    "chapters": [
     "circuit-theorems#reciprocity"
    ]
   },
   {
    "ko": "바이어스 티",
    "en": "bias tee",
    "abbr": "",
    "def": "인덕터(직류 통과)와 커패시터(교류 통과)로 한 단자에 직류 바이어스와 교류 신호를 함께 얹는 3단자 회로. 진동수별 중첩의 실용 예다.",
    "chapters": [
     "ac-analysis#ac-superposition"
    ]
   },
   {
    "ko": "반공진",
    "en": "anti-resonance",
    "abbr": "",
    "def": "인덕터처럼 된 큰 커패시터와 아직 커패시터인 작은 커패시터가 병렬 공진해 두 공진 주파수 사이에서 \\(|Z|\\)가 솟는 현상.",
    "chapters": [
     "capacitors-inductors#real-components"
    ]
   },
   {
    "ko": "반사 계수",
    "en": "reflection coefficient",
    "abbr": "",
    "def": "입사파에 대한 반사파의 비 \\(\\Gamma = (Z - Z_0)/(Z + Z_0)\\). 정합이면 0, 개방·단락이면 크기 1이다.",
    "chapters": [
     "two-port#sparams"
    ]
   },
   {
    "ko": "반사 손실",
    "en": "return loss",
    "abbr": "",
    "def": "반사 계수 크기를 dB로 나타낸 값 \\(-20\\log_{10}|S_{11}|\\). 클수록 정합이 좋다.",
    "chapters": [
     "two-port#sparams"
    ]
   },
   {
    "ko": "반사 임피던스",
    "en": "reflected impedance",
    "abbr": "",
    "def": "2차 회로가 1차에 더해지는 임피던스 \\(\\mathbf Z_r = \\omega^2M^2/\\mathbf Z_{22}\\). 2차 리액턴스의 부호를 뒤집어 보여 준다.",
    "chapters": [
     "magnetic-coupling#linear-xfmr"
    ]
   },
   {
    "ko": "반사파",
    "en": "reflected wave",
    "abbr": "",
    "def": "포트에서 선로로 되돌아 나오는 파동 \\(b = (V - Z_0I)/2\\sqrt{Z_0}\\).",
    "chapters": [
     "two-port#sparams"
    ]
   },
   {
    "ko": "반전 입력",
    "en": "inverting input",
    "abbr": "",
    "def": "연산 증폭기의 − 입력 단자. 이 단자의 전압이 오르면 출력은 내려간다.",
    "chapters": [
     "op-amps#model"
    ]
   },
   {
    "ko": "반전 증폭기",
    "en": "inverting amplifier",
    "abbr": "",
    "def": "입력을 \\(R_1\\)을 거쳐 반전 입력에 넣고 \\(R_f\\)로 되먹임한 증폭기. \\(v_o = -(R_f/R_1)v_{in}\\), 입력 저항은 \\(R_1\\)이다.",
    "chapters": [
     "op-amps#basic-amps"
    ]
   },
   {
    "ko": "반전력 진동수",
    "en": "half-power frequency",
    "abbr": "",
    "def": "전달되는 전력이 최댓값의 절반(진폭 \\(1/\\sqrt2\\))이 되는 두 진동수 \\(\\omega_1, \\omega_2\\). 공진 곡선의 −3 dB 점이다.",
    "chapters": [
     "frequency-response#series-res"
    ]
   },
   {
    "ko": "반파 대칭",
    "en": "half-wave symmetry",
    "abbr": "",
    "def": "\\(f(t - T/2) = -f(t)\\)인 성질. 직류와 짝수 고조파가 없고 홀수 고조파만 남는다.",
    "chapters": [
     "fourier#symmetry"
    ]
   },
   {
    "ko": "배율 저항",
    "en": "multiplier resistor",
    "abbr": "",
    "def": "계기와 직렬로 달아 전압계의 측정 범위를 넓히는 큰 저항.",
    "chapters": [
     "resistive-circuits#meters"
    ]
   },
   {
    "ko": "버터워스 필터",
    "en": "Butterworth filter",
    "abbr": "",
    "def": "통과 대역이 최대 평탄한 필터. \\(n\\)차 저역 통과의 크기는 \\(|\\mathbf H| = 1/\\sqrt{1 + (\\omega/\\omega_c)^{2n}}\\)이고 극은 반원 위에 고르게 놓인다.",
    "chapters": [
     "frequency-response#active"
    ]
   },
   {
    "ko": "버퍼",
    "en": "buffer",
    "abbr": "",
    "def": "앞단에서 전류를 거의 끌지 않고 전압을 그대로 뒷단에 넘겨 부하 효과를 없애는 회로. 전압 폴로어가 대표적이다.",
    "chapters": [
     "op-amps#basic-amps"
    ]
   },
   {
    "ko": "벅 변환기",
    "en": "buck converter",
    "abbr": "",
    "def": "스위치와 인덕터로 입력 전압을 낮추는 DC-DC 변환기. 이상적인 경우 출력은 \\(V_{out} = DV_{in}\\)이다.",
    "chapters": [
     "capacitors-inductors#inductor"
    ]
   },
   {
    "ko": "변압기",
    "en": "transformer",
    "abbr": "",
    "def": "자기 결합으로 한 회로의 교류 전력을 다른 회로로 옮기는 소자. 전압·전류·임피던스 수준을 바꾸고 두 회로를 절연한다.",
    "chapters": [
     "magnetic-coupling#linear-xfmr"
    ]
   },
   {
    "ko": "변위 역률",
    "en": "displacement power factor",
    "abbr": "",
    "def": "기본파 전압과 기본파 전류의 위상 차 \\(\\phi_1\\)의 코사인 \\(\\cos\\phi_1\\).",
    "chapters": [
     "ac-power#metering"
    ]
   },
   {
    "ko": "변형 게이지",
    "en": "strain gauge",
    "abbr": "",
    "def": "기계적 변형에 따라 저항이 바뀌는 센서. 보통 브리지에 넣어 작은 저항 변화를 전압으로 읽는다.",
    "chapters": [
     "resistive-circuits#ydelta-bridge"
    ]
   },
   {
    "ko": "변환 쌍",
    "en": "transform pair",
    "abbr": "",
    "def": "서로 라플라스 변환 관계에 있는 시간 함수와 \\(s\\) 함수의 짝. 예: \\(e^{-at}u(t) \\leftrightarrow 1/(s + a)\\).",
    "chapters": [
     "laplace#definition"
    ]
   },
   {
    "ko": "병렬",
    "en": "parallel",
    "abbr": "",
    "def": "두 소자가 같은 두 마디 사이에 걸려 같은 전압을 받는 연결.",
    "chapters": [
     "resistive-circuits#topology"
    ]
   },
   {
    "ko": "병렬 연결",
    "en": "parallel connection",
    "abbr": "",
    "def": "두 2포트의 입력끼리, 출력끼리 병렬로 이은 연결. 포트 전압이 같고 전류가 더해지므로 y 행렬이 더해진다.",
    "chapters": [
     "two-port#connect"
    ]
   },
   {
    "ko": "보드 선도",
    "en": "Bode plot",
    "abbr": "",
    "def": "크기(dB)와 위상을 로그 진동수 축에 그린 한 쌍의 그래프. 인수별 직선 점근선을 더해 손으로 그릴 수 있다.",
    "chapters": [
     "frequency-response#bode"
    ]
   },
   {
    "ko": "복소 전력",
    "en": "complex power",
    "abbr": "",
    "def": "실횻값 페이저로 \\(\\mathbf S = \\mathbf V\\mathbf I^* = P + jQ = |\\mathbf I|^2\\mathbf Z\\). 최댓값 페이저로는 \\(\\frac12\\mathbf V_m\\mathbf I_m^*\\).",
    "chapters": [
     "ac-power#complex-power"
    ]
   },
   {
    "ko": "복소 전력 보존",
    "en": "conservation of complex power",
    "abbr": "",
    "def": "전원이 공급하는 복소 전력은 부하들이 흡수하는 복소 전력의 합과 같다. \\(P\\)와 \\(Q\\)는 따로 보존되지만 피상 전력은 보존되지 않는다.",
    "chapters": [
     "ac-power#complex-power"
    ]
   },
   {
    "ko": "복소 진동수",
    "en": "complex frequency",
    "abbr": "",
    "def": "라플라스 변환의 변수 \\(s = \\sigma + j\\omega\\). 실수부 \\(\\sigma\\)는 지수 감쇠·증가율, 허수부 \\(\\omega\\)는 각진동수다.",
    "chapters": [
     "laplace#definition"
    ]
   },
   {
    "ko": "복소 푸리에 급수",
    "en": "complex Fourier series",
    "abbr": "",
    "def": "주기 신호를 복소 지수 함수의 합 \\(f(t) = \\sum_{n=-\\infty}^{\\infty} c_n e^{jn\\omega_0 t}\\)로 나타낸 것. \\(c_n = \\frac{1}{T}\\int_0^T f(t)e^{-jn\\omega_0 t}dt\\).",
    "chapters": [
     "fourier#complex"
    ]
   },
   {
    "ko": "본드 와이어",
    "en": "bond wire",
    "abbr": "",
    "def": "다이 패드와 패키지 리드를 잇는 지름 20–25 µm의 금속(금·구리) 가는 선. 길이 1 mm에 약 1 nH의 인덕턴스를 가져 패드 커패시턴스와 GHz 대역에서 공진한다.",
    "chapters": [
     "second-order#ringing"
    ]
   },
   {
    "ko": "볼트암페어",
    "en": "volt-ampere",
    "abbr": "",
    "def": "피상 전력과 복소 전력의 단위 VA. 전력(W)과 구별하려고 쓴다.",
    "chapters": [
     "ac-power#power-factor"
    ]
   },
   {
    "ko": "부담 전압",
    "en": "burden voltage",
    "abbr": "",
    "def": "전류계를 회로에 끼웠을 때 그 내부 저항에 걸리는 전압. 원래 회로에서 빠지는 전압이다.",
    "chapters": [
     "resistive-circuits#meters"
    ]
   },
   {
    "ko": "부분 분수 전개",
    "en": "partial-fraction expansion",
    "abbr": "",
    "def": "유리 함수를 \\(K/(s - p)\\) 같은 간단한 항의 합으로 나누는 방법. 각 항을 변환 표로 바로 역변환할 수 있다.",
    "chapters": [
     "laplace#inverse"
    ]
   },
   {
    "ko": "부분합",
    "en": "partial sum",
    "abbr": "",
    "def": "푸리에 급수를 \\(N\\)차 고조파까지만 더한 근사 \\(f_N(t)\\). 평균 제곱 오차를 최소로 하는 \\(N\\)차 삼각 다항식이다.",
    "chapters": [
     "fourier#series"
    ]
   },
   {
    "ko": "부족 감쇠",
    "en": "underdamped",
    "abbr": "",
    "def": "\\(\\zeta \\lt 1\\)이라 특성근이 켤레 복소수 \\(-\\alpha \\pm j\\omega_d\\)인 경우. 응답 \\(e^{-\\alpha t}(B_1\\cos\\omega_dt + B_2\\sin\\omega_dt)\\)는 진동하며 줄어든다.",
    "chapters": [
     "second-order#series"
    ]
   },
   {
    "ko": "부트스트래핑",
    "en": "bootstrapping",
    "abbr": "",
    "def": "저항의 다른 쪽 끝을 입력과 같은 방향으로 따라 움직이게 해 저항 양단 전압과 전류를 줄임으로써 겉보기 저항을 크게 만드는 기법.",
    "chapters": [
     "circuit-theorems#dependent"
    ]
   },
   {
    "ko": "부하 효과",
    "en": "loading effect",
    "abbr": "",
    "def": "회로에 부하나 계측기를 연결하면 그 저항이 회로의 일부가 되어 원래 전압이나 전류가 바뀌는 현상.",
    "chapters": [
     "resistive-circuits#dividers"
    ]
   },
   {
    "ko": "부하선",
    "en": "load line",
    "abbr": "",
    "def": "테브난 등가 회로가 소자에 강요하는 전압–전류 관계 \\(i = (V_{th} - v)/R_{th}\\)를 소자 특성 그래프 위에 그린 직선. 절편은 \\(V_{th}\\)와 \\(V_{th}/R_{th}\\)이다.",
    "chapters": [
     "circuit-theorems#load-line"
    ]
   },
   {
    "ko": "분류 법칙",
    "en": "current division",
    "abbr": "",
    "def": "병렬 임피던스로 흐르는 전류가 상대편 임피던스에 비례해 나뉜다는 규칙 \\(\\mathbf I_1 = \\dfrac{\\mathbf Z_2}{\\mathbf Z_1 + \\mathbf Z_2}\\mathbf I_s\\).",
    "chapters": [
     "phasors#kirchhoff"
    ]
   },
   {
    "ko": "분류 저항",
    "en": "shunt resistor",
    "abbr": "",
    "def": "계기와 병렬로 달아 전류 대부분을 우회시켜 전류계의 측정 범위를 넓히는 작은 저항.",
    "chapters": [
     "resistive-circuits#meters"
    ]
   },
   {
    "ko": "분류기",
    "en": "current divider",
    "abbr": "",
    "def": "병렬 저항으로 입력 전류를 일정 비율로 나누는 회로.",
    "chapters": [
     "resistive-circuits#dividers"
    ]
   },
   {
    "ko": "분압 법칙",
    "en": "voltage division",
    "abbr": "",
    "def": "직렬 임피던스에 걸리는 전압이 임피던스에 비례해 나뉜다는 규칙 \\(\\mathbf V_1 = \\dfrac{\\mathbf Z_1}{\\mathbf Z_1 + \\mathbf Z_2}\\mathbf V_s\\).",
    "chapters": [
     "phasors#kirchhoff"
    ]
   },
   {
    "ko": "분압기",
    "en": "voltage divider",
    "abbr": "",
    "def": "직렬 저항으로 입력 전압의 일정 비율을 꺼내는 회로.",
    "chapters": [
     "resistive-circuits#dividers"
    ]
   },
   {
    "ko": "분포 RC 선",
    "en": "distributed RC line",
    "abbr": "",
    "def": "저항과 커패시턴스가 길이를 따라 고르게 퍼진 배선. 50 % 지연은 \\(0.38R_wC_w\\)로 길이의 제곱에 비례한다.",
    "chapters": [
     "first-order#switching-pulses"
    ]
   },
   {
    "ko": "분포 정수 회로",
    "en": "distributed-element circuit",
    "abbr": "",
    "def": "회로 크기가 파장과 견줄 만해 선을 따라 위치마다 전압·전류가 다른 회로. 전송선 이론으로 다룬다.",
    "chapters": [
     "circuit-variables#lumped"
    ]
   },
   {
    "ko": "불안정",
    "en": "unstable",
    "abbr": "",
    "def": "오른쪽 반평면의 극이나 허축 위의 중근이 있어 고유 응답이 한없이 자라는 상태.",
    "chapters": [
     "s-domain#stability"
    ]
   },
   {
    "ko": "불연속점",
    "en": "breakpoint",
    "abbr": "",
    "def": "펄스 모서리나 스위치 동작처럼 입력이 꺾이는 시각. 시뮬레이터는 시간 간격을 이 시각에 정확히 맞추고 직후 걸음을 작게 한다.",
    "chapters": [
     "circuit-simulation#transient"
    ]
   },
   {
    "ko": "불평형 부하",
    "en": "unbalanced load",
    "abbr": "",
    "def": "세 상의 임피던스가 서로 다른 부하. 상전류가 평형을 이루지 않아 중성선 전류가 흐르거나 중성점이 이동한다.",
    "chapters": [
     "three-phase#unbalanced"
    ]
   },
   {
    "ko": "브룬 시험",
    "en": "Brune's test",
    "abbr": "",
    "def": "직렬·병렬 연결에서 각 2포트의 포트 조건이 깨지지 않는지 확인하는 시험. 깨지면 행렬을 더하는 규칙이 성립하지 않는다.",
    "chapters": [
     "two-port#connect"
    ]
   },
   {
    "ko": "브리지 회로",
    "en": "bridge circuit",
    "abbr": "",
    "def": "두 분압기의 중간점 사이를 가지 하나가 잇는 회로. 직렬·병렬 결합만으로는 줄일 수 없다.",
    "chapters": [
     "resistive-circuits#ydelta-bridge"
    ]
   },
   {
    "ko": "블론델 정리",
    "en": "Blondel's theorem",
    "abbr": "",
    "def": "\\(N\\)선식 회로의 전체 전력은 전력계 \\(N-1\\)개로 잴 수 있다는 정리. 3상 3선식에서는 2전력계법이 된다.",
    "chapters": [
     "three-phase#wattmeter"
    ]
   },
   {
    "ko": "블리더 저항",
    "en": "bleeder resistor",
    "abbr": "",
    "def": "전원을 끈 뒤 큰 커패시터의 전하를 안전한 시간 안에 빼내려고 커패시터에 병렬로 다는 저항.",
    "chapters": [
     "first-order#problems"
    ]
   },
   {
    "ko": "비감쇠 고유 진동수",
    "en": "undamped natural frequency",
    "abbr": "",
    "def": "2차 분모 \\(s^2 + 2\\zeta\\omega_n s + \\omega_n^2\\)의 \\(\\omega_n\\). s 평면에서 원점과 극 사이의 거리다.",
    "chapters": [
     "s-domain#poles-time"
    ]
   },
   {
    "ko": "비교기",
    "en": "comparator",
    "abbr": "",
    "def": "두 입력 전압 가운데 어느 쪽이 큰지에 따라 출력을 두 상태(\\(\\pm V_{\\text{sat}}\\) 또는 논리 레벨) 가운데 하나로 내는 회로. 되먹임 없이 쓴다.",
    "chapters": [
     "op-amps#comparator"
    ]
   },
   {
    "ko": "비반전 입력",
    "en": "noninverting input",
    "abbr": "",
    "def": "연산 증폭기의 + 입력 단자. 이 단자의 전압이 오르면 출력도 오른다.",
    "chapters": [
     "op-amps#model"
    ]
   },
   {
    "ko": "비반전 증폭기",
    "en": "noninverting amplifier",
    "abbr": "",
    "def": "입력을 비반전 입력에 넣고 \\(R_f\\)·\\(R_1\\) 분압기로 되먹임한 증폭기. \\(v_o = (1 + R_f/R_1)v_{in}\\), 입력 저항은 무한대다.",
    "chapters": [
     "op-amps#basic-amps"
    ]
   },
   {
    "ko": "비유도 권선",
    "en": "bifilar winding",
    "abbr": "",
    "def": "도선을 두 겹으로 접어 감아 전류가 반대 방향으로 흐르게 한 권선. 감극성 직렬로 \\(k \\approx 1\\)이라 인덕턴스가 거의 0이 된다.",
    "chapters": [
     "magnetic-coupling#energy"
    ]
   },
   {
    "ko": "비최소 위상",
    "en": "non-minimum phase",
    "abbr": "",
    "def": "오른쪽 반평면에 영점이 있는 전달 함수의 성질. 계단 응답이 처음에 반대 방향으로 움직인다.",
    "chapters": [
     "s-domain#poles-time"
    ]
   },
   {
    "ko": "비평면 회로",
    "en": "nonplanar circuit",
    "abbr": "",
    "def": "어떻게 다시 그려도 가지가 건너는 곳이 남는 회로(예: 그래프 \\(K_{3,3}\\)). 메시가 정의되지 않아 마디 해석으로 푼다.",
    "chapters": [
     "analysis-methods#mesh"
    ]
   },
   {
    "ko": "빈 브리지",
    "en": "Wien bridge",
    "abbr": "",
    "def": "직렬 RC 팔과 병렬 RC 팔을 쓰는 브리지. \\(\\omega_0 = 1/\\sqrt{R_1R_2C_1C_2}\\)에서만 평형이 되므로 진동수 측정과 발진기에 쓴다.",
    "chapters": [
     "ac-analysis#ac-bridge"
    ]
   },
   {
    "ko": "뻣뻣한",
    "en": "stiff",
    "abbr": "",
    "def": "시정수가 크게 다른 모드가 함께 있는 회로(또는 방정식)를 이르는 말. 빠른 모드가 사라진 뒤에도 명시적 방법은 그 모드 때문에 작은 간격을 써야 한다.",
    "chapters": [
     "circuit-simulation#transient"
    ]
   },
   {
    "ko": "사다리 회로",
    "en": "ladder network",
    "abbr": "",
    "def": "직렬 가지와 병렬 가지가 번갈아 이어진 회로. 먼 끝에서부터 직렬·병렬 결합을 반복해 줄인다.",
    "chapters": [
     "resistive-circuits#series-parallel"
    ]
   },
   {
    "ko": "사다리꼴 울림",
    "en": "trapezoidal ringing",
    "abbr": "",
    "def": "사다리꼴 적분에서 \\(h\\)가 시정수보다 클 때 \\(R(z) \\approx -1\\)이 되어 수치해가 걸음마다 부호를 바꾸며 느리게 줄어드는 톱니 모양의 가짜 진동.",
    "chapters": [
     "circuit-simulation#transient"
    ]
   },
   {
    "ko": "사다리꼴 적분",
    "en": "trapezoidal rule (trap)",
    "abbr": "",
    "def": "\\(x_{n+1} = x_n + \\tfrac h2[f(x_n) + f(x_{n+1})]\\)인 2차 암시적 적분법. 커패시터의 동반 모형은 \\(G_{eq} = 2C/h\\), \\(I_{eq} = -(G_{eq}v_n + i_n)\\)이다.",
    "chapters": [
     "circuit-simulation#transient"
    ]
   },
   {
    "ko": "삽입 손실",
    "en": "insertion loss",
    "abbr": "",
    "def": "2포트를 끼워 넣어 부하로 가는 전력이 줄어든 정도 \\(-20\\log_{10}|S_{21}|\\) dB.",
    "chapters": [
     "two-port#sparams"
    ]
   },
   {
    "ko": "상반 정리",
    "en": "reciprocity theorem",
    "abbr": "",
    "def": "양방향 소자로만 된 선형 회로망에서 한 곳에 전압원을 넣고 다른 곳의 단락 전류를 잰 값은, 전원과 전류계의 자리를 바꾸어도 같다는 정리.",
    "chapters": [
     "circuit-theorems#reciprocity"
    ]
   },
   {
    "ko": "상반 회로망",
    "en": "reciprocal network",
    "abbr": "",
    "def": "상반 정리가 성립하는 회로망. 독립 전원을 뺀 마디 어드미턴스 행렬이 대칭이며, 2포트로는 \\(z_{12} = z_{21}\\), \\(y_{12} = y_{21}\\), \\(h_{12} = -h_{21}\\), \\(AD - BC = 1\\)과 같다.",
    "chapters": [
     "circuit-theorems#reciprocity"
    ]
   },
   {
    "ko": "상반성",
    "en": "reciprocity",
    "abbr": "",
    "def": "한 포트에 전원을 넣고 다른 포트에서 잰 응답이 둘을 맞바꿔도 같다는 성질. R·L·C·결합 코일·변압기만으로 된 회로망에서 성립하며, 결합 코일의 \\(M_{12} = M_{21}\\)이 그 예다.",
    "chapters": [
     "magnetic-coupling#energy"
    ]
   },
   {
    "ko": "상순",
    "en": "phase sequence",
    "abbr": "",
    "def": "세 상전압이 최댓값에 이르는 차례. abc(양) 또는 acb(음)이며, 3상 전동기의 회전 방향을 정한다.",
    "chapters": [
     "three-phase#balanced"
    ]
   },
   {
    "ko": "상승 시간",
    "en": "rise time",
    "abbr": "",
    "def": "출력이 최종값의 10 %에서 90 %까지 가는 시간. 1차 응답에서는 \\(\\tau\\ln 9 = 2.2\\tau\\).",
    "chapters": [
     "first-order#switching-pulses"
    ]
   },
   {
    "ko": "상전류",
    "en": "phase current",
    "abbr": "",
    "def": "한 상의 부하나 코일을 지나는 전류. Δ 결선에서는 \\(\\mathbf I_{AB}\\)처럼 두 선 사이 가지의 전류이다.",
    "chapters": [
     "three-phase#wye"
    ]
   },
   {
    "ko": "상전압",
    "en": "phase voltage",
    "abbr": "",
    "def": "한 상(코일이나 부하 한 갈래) 양단의 전압. Y 결선에서는 선과 중성점 사이의 전압 \\(\\mathbf V_{an}\\)이다.",
    "chapters": [
     "three-phase#balanced"
    ]
   },
   {
    "ko": "상태 방정식",
    "en": "state equation",
    "abbr": "",
    "def": "상태 변수의 1계 연립 미분 방정식 \\(\\dot{\\mathbf x} = \\mathbf A\\mathbf x + \\mathbf Bu\\). 행렬 \\(\\mathbf A\\)의 고윳값이 자연 진동수다.",
    "chapters": [
     "second-order#state"
    ]
   },
   {
    "ko": "상태 변수",
    "en": "state variable",
    "abbr": "",
    "def": "회로의 저장 에너지를 정하는 최소한의 변수. 보통 커패시터 전압과 인덕터 전류를 고르며, 이 값과 이후 입력만 알면 이후의 모든 응답이 정해진다.",
    "chapters": [
     "second-order#state"
    ]
   },
   {
    "ko": "상호 어드미턴스",
    "en": "mutual admittance",
    "abbr": "",
    "def": "마디 방정식의 비대각 원소 \\(\\mathbf Y_{kj}\\). 마디 \\(k\\)와 \\(j\\) 사이 가지 어드미턴스 합에 음의 부호를 붙인 값이다.",
    "chapters": [
     "ac-analysis#ac-nodal"
    ]
   },
   {
    "ko": "상호 유도 전압",
    "en": "mutually induced voltage",
    "abbr": "",
    "def": "다른 코일의 전류 변화가 만드는 전압 \\(M\\,di/dt\\). 부호는 점 규약으로 정한다.",
    "chapters": [
     "magnetic-coupling#mutual"
    ]
   },
   {
    "ko": "상호 인덕턴스",
    "en": "mutual inductance",
    "abbr": "",
    "def": "한 코일의 전류가 다른 코일에 만드는 자속 쇄교의 비례 상수 \\(M = \\lambda_{21}/i_1\\). 단위는 헨리이고 \\(M_{12} = M_{21}\\)이다.",
    "chapters": [
     "magnetic-coupling"
    ]
   },
   {
    "ko": "상호 컨덕턴스",
    "en": "mutual conductance",
    "abbr": "",
    "def": "컨덕턴스 행렬의 비대각 성분 \\(G_{kj}\\). 마디 \\(k\\)와 \\(j\\)를 직접 잇는 컨덕턴스 합의 음수이며, 직접 이어지지 않으면 0이다.",
    "chapters": [
     "analysis-methods#nodal"
    ]
   },
   {
    "ko": "상회전 표시기",
    "en": "phase-sequence indicator",
    "abbr": "",
    "def": "커패시터 하나와 램프(저항) 둘을 Y로 결선해, 어느 램프가 밝은지로 상순을 알아내는 회로.",
    "chapters": [
     "three-phase#unbalanced"
    ]
   },
   {
    "ko": "색 코드",
    "en": "color code",
    "abbr": "",
    "def": "리드 저항의 몸체에 색 띠를 칠해 유효 숫자·승수·허용 오차·온도 계수를 나타내는 표기(IEC 60062). 4띠는 두 자리, 5·6띠는 세 자리 유효 숫자를 쓴다.",
    "chapters": [
     "formulas-data#color"
    ]
   },
   {
    "ko": "샐런–키 회로",
    "en": "Sallen–Key circuit",
    "abbr": "",
    "def": "저항 두 개, 커패시터 두 개와 연산 증폭기로 2차 응답을 만드는 능동 필터 구조. 단위 이득형에서 \\(\\omega_0 = 1/\\sqrt{R_1R_2C_1C_2}\\)이고, \\(R_1 = R_2\\)이면 \\(\\zeta = \\sqrt{C_2/C_1}\\)이다.",
    "chapters": [
     "second-order#general"
    ]
   },
   {
    "ko": "샘플링 성질",
    "en": "sifting property",
    "abbr": "",
    "def": "\\(\\int f(t)\\delta(t - t_0)\\,dt = f(t_0)\\). 임펄스를 곱해 적분하면 그 순간의 함숫값만 남는다.",
    "chapters": [
     "first-order#singularity"
    ]
   },
   {
    "ko": "서셉턴스",
    "en": "susceptance",
    "abbr": "",
    "def": "어드미턴스의 허수부 \\(B = \\operatorname{Im}\\{\\mathbf Y\\}\\). 커패시터는 \\(B = \\omega C > 0\\), 인덕터는 \\(B = -1/(\\omega L)\\).",
    "chapters": [
     "phasors#impedance"
    ]
   },
   {
    "ko": "선 스펙트럼",
    "en": "line spectrum",
    "abbr": "",
    "def": "주기 신호의 스펙트럼. 기본 진동수의 정수배 \\(nf_0\\)에만 성분이 있어 선(막대)들로 나타난다.",
    "chapters": [
     "fourier#spectrum"
    ]
   },
   {
    "ko": "선간 전압",
    "en": "line-to-line voltage",
    "abbr": "",
    "def": "두 선 사이의 전압. 평형 Y에서는 \\(\\mathbf V_{ab} = \\sqrt3\\,\\mathbf V_{an}\\angle 30^\\circ\\)(abc)이다.",
    "chapters": [
     "three-phase#wye"
    ]
   },
   {
    "ko": "선전류",
    "en": "line current",
    "abbr": "",
    "def": "전원과 부하를 잇는 각 선에 흐르는 전류. 평형 Δ에서는 \\(\\mathbf I_a = \\sqrt3\\,\\mathbf I_{AB}\\angle{-30^\\circ}\\)(abc)이다.",
    "chapters": [
     "three-phase#wye"
    ]
   },
   {
    "ko": "선택도",
    "en": "selectivity",
    "abbr": "",
    "def": "원하는 진동수를 통과시키고 이웃 진동수를 걸러 내는 능력. \\(Q\\)가 클수록 선택도가 높다.",
    "chapters": [
     "frequency-response#series-res"
    ]
   },
   {
    "ko": "선형 변압기",
    "en": "linear transformer",
    "abbr": "",
    "def": "철심 포화가 없는 결합 코일 쌍을 \\(L_1, L_2, M\\)과 권선 저항으로 나타낸 변압기 모형. 공심 변압기나 RF 결합에 쓴다.",
    "chapters": [
     "magnetic-coupling#linear-xfmr"
    ]
   },
   {
    "ko": "선형 시불변 시스템",
    "en": "linear time-invariant (LTI) system",
    "abbr": "",
    "def": "중첩의 원리가 성립하고 성질이 시간에 따라 변하지 않는 시스템. 입력을 \\(\\tau\\)만큼 늦추면 출력도 \\(\\tau\\)만큼 늦어진다.",
    "chapters": [
     "laplace#convolution"
    ]
   },
   {
    "ko": "선형 회로",
    "en": "linear circuit",
    "abbr": "",
    "def": "저항·선형 종속 전원·독립 전원으로만 이루어져, 응답이 입력(독립 전원)에 대해 동차성과 가산성을 함께 만족하는 회로. 중첩·테브난·노턴 정리가 모두 이 성질에서 나온다.",
    "chapters": [
     "circuit-theorems#linearity"
    ]
   },
   {
    "ko": "선형성",
    "en": "linearity",
    "abbr": "",
    "def": "동차성과 가산성을 함께 갖는 성질. 회로에서는 모든 마디 전압과 가지 전류가 독립 전원 값의 일차 결합으로 표현된다는 뜻이다.",
    "chapters": [
     "circuit-theorems#linearity"
    ]
   },
   {
    "ko": "셰링 브리지",
    "en": "Schering bridge",
    "abbr": "",
    "def": "고전압·저손실 커패시터의 정전 용량과 손실 계수를 재는 브리지. 손실이 작은 절연물 측정에 쓰인다.",
    "chapters": [
     "ac-analysis#ac-bridge"
    ]
   },
   {
    "ko": "소스 스테핑",
    "en": "source stepping",
    "abbr": "",
    "def": "독립 전원을 0에서 시작해 조금씩 키우며 매번 앞 단계의 해를 초기값으로 쓰는 직류 수렴 요령.",
    "chapters": [
     "circuit-simulation#newton"
    ]
   },
   {
    "ko": "소스 팔로워",
    "en": "source follower",
    "abbr": "",
    "def": "MOSFET의 소스를 출력으로 쓰는 전압 이득 약 1의 증폭기(공통 드레인). 출력 저항이 약 \\(1/g_m\\)으로 작아 버퍼로 쓴다.",
    "chapters": [
     "circuit-theorems#dependent"
    ]
   },
   {
    "ko": "손실 계수",
    "en": "dissipation factor",
    "abbr": "",
    "def": "커패시터의 손실을 나타내는 값. 직렬 모형에서 \\(D = \\omega R_xC_x = \\tan\\delta\\)이며, 품질 인자의 역수다.",
    "chapters": [
     "phasors#impedance"
    ]
   },
   {
    "ko": "손실 적분기",
    "en": "lossy integrator",
    "abbr": "",
    "def": "반전 적분기의 커패시터에 큰 저항 \\(R_f\\)를 병렬로 단 회로. 직류 이득이 \\(-R_f/R_1\\)로 제한되고 시정수는 \\(R_fC\\)이다.",
    "chapters": [
     "first-order#op-amp-first-order"
    ]
   },
   {
    "ko": "수동 부호 규약",
    "en": "passive sign convention",
    "abbr": "",
    "def": "전류의 기준 방향이 전압 기준 극성의 + 단자로 들어가게 잡으면 \\(p = vi\\)가 흡수 전력이 되도록 하는 약속. \\(p \\lt 0\\)이면 공급이다.",
    "chapters": [
     "circuit-variables#power"
    ]
   },
   {
    "ko": "수동 소자",
    "en": "passive element",
    "abbr": "",
    "def": "알짜 에너지를 외부에 내줄 수 없는 소자. 저항, 커패시터, 인덕터 등.",
    "chapters": [
     "circuit-variables#power"
    ]
   },
   {
    "ko": "수동 필터",
    "en": "passive filter",
    "abbr": "",
    "def": "저항·인덕터·커패시터만으로 만든 필터. 전원이 필요 없지만 이득이 1을 넘지 못하고 부하의 영향을 받는다.",
    "chapters": [
     "frequency-response#passive"
    ]
   },
   {
    "ko": "수렴 가로좌표",
    "en": "abscissa of convergence",
    "abbr": "",
    "def": "수렴 영역의 왼쪽 경계 \\(\\sigma_0\\). 유리 함수 변환에서는 가장 오른쪽 극의 실수부와 같다.",
    "chapters": [
     "laplace#definition"
    ]
   },
   {
    "ko": "수렴 영역",
    "en": "region of convergence (ROC)",
    "abbr": "",
    "def": "라플라스 적분이 수렴하는 \\(s\\)의 범위. 일방향 변환에서는 \\(\\mathrm{Re}\\,s \\gt \\sigma_0\\) 꼴의 오른쪽 반평면이다.",
    "chapters": [
     "laplace#definition"
    ]
   },
   {
    "ko": "수정 마디 해석",
    "en": "modified nodal analysis, MNA",
    "abbr": "",
    "def": "마디 전압에 전압원(과 인덕터 등)의 가지 전류를 미지수로 더해 \\(\\begin{bmatrix}\\mathbf G & \\mathbf B\\\\ \\mathbf B^{\\mathsf T} & \\mathbf 0\\end{bmatrix}\\) 꼴로 세우는 마디 해석. SPICE의 기본 방정식이다(MNA).",
    "chapters": [
     "analysis-methods#mna"
    ]
   },
   {
    "ko": "수치 감쇠",
    "en": "numerical damping",
    "abbr": "",
    "def": "적분법 자체가 만드는 가짜 감쇠. 후방 오일러는 \\(|R_{BE}| = 1/\\sqrt{1 + (\\omega_0h)^2} \\lt 1\\)이라 LC 진동의 진폭을 줄인다.",
    "chapters": [
     "circuit-simulation#transient"
    ]
   },
   {
    "ko": "순시 전력",
    "en": "instantaneous power",
    "abbr": "",
    "def": "매 순간 소자가 흡수하는 전력 \\(p(t) = v(t)i(t)\\). 정현파 정상 상태에서는 평균값과 각진동수 \\(2\\omega\\)로 진동하는 성분의 합이다.",
    "chapters": [
     "ac-power#instantaneous"
    ]
   },
   {
    "ko": "순차 스위칭",
    "en": "sequential switching",
    "abbr": "",
    "def": "스위치가 여러 번 움직이는 회로. 구간마다 일반 해를 새로 쓰고, 앞 구간 끝의 상태 변수를 다음 구간의 처음값으로 넘긴다.",
    "chapters": [
     "first-order#switching-pulses"
    ]
   },
   {
    "ko": "슈미트 트리거",
    "en": "Schmitt trigger",
    "abbr": "",
    "def": "양되먹임으로 문턱 전압을 출력 상태에 따라 두 값으로 나눈 비교기. 문턱 간격보다 작은 잡음으로는 출력이 다시 뒤집히지 않는다.",
    "chapters": [
     "op-amps#comparator"
    ]
   },
   {
    "ko": "스탬프",
    "en": "stamp",
    "abbr": "",
    "def": "소자 하나가 MNA 행렬과 우변에 더하는 작은 무늬. 저항은 대칭 2×2 네 칸, 전류원은 우변 두 칸, 전압원은 행·열 하나씩을 더한다.",
    "chapters": [
     "analysis-methods#mna"
    ]
   },
   {
    "ko": "스펙트럼 누설",
    "en": "spectral leakage",
    "abbr": "",
    "def": "기록 길이가 주기의 정수배가 아닐 때 한 성분이 여러 DFT 칸으로 번지는 현상.",
    "chapters": [
     "fourier#transform"
    ]
   },
   {
    "ko": "스펙트럼 밀도",
    "en": "spectral density",
    "abbr": "",
    "def": "단위 진동수당 성분의 크기. 푸리에 변환 \\(F(\\omega)\\)의 단위가 V·s(= V/Hz)인 까닭이다.",
    "chapters": [
     "fourier#transform"
    ]
   },
   {
    "ko": "슬루율",
    "en": "slew rate",
    "abbr": "",
    "def": "연산 증폭기 출력 전압이 변할 수 있는 최대 속도 \\(|dv_o/dt|_{\\max}\\), 보통 V/µs로 쓴다. 크고 빠른 신호에서 출력이 이 기울기로 제한된다.",
    "chapters": [
     "op-amps#nonideal"
    ]
   },
   {
    "ko": "승압 변압기",
    "en": "step-up transformer",
    "abbr": "",
    "def": "권선비 \\(n \\gt 1\\)이어서 2차 전압이 1차보다 큰 변압기.",
    "chapters": [
     "magnetic-coupling#ideal-xfmr"
    ]
   },
   {
    "ko": "시간 미분 성질",
    "en": "time-differentiation property",
    "abbr": "",
    "def": "\\(\\mathcal{L}\\{f'\\} = sF(s) - f(0^-)\\), \\(\\mathcal{L}\\{f''\\} = s^2F(s) - sf(0^-) - f'(0^-)\\). 미분이 \\(s\\) 곱이 되고 초기 조건이 자동으로 들어간다.",
    "chapters": [
     "laplace#properties"
    ]
   },
   {
    "ko": "시간 영역",
    "en": "time domain",
    "abbr": "",
    "def": "전압·전류를 시간의 함수 \\(v(t)\\), \\(i(t)\\)로 다루는 관점.",
    "chapters": [
     "phasors#phasor"
    ]
   },
   {
    "ko": "시간 이동 성질",
    "en": "time-shift property",
    "abbr": "",
    "def": "\\(\\mathcal{L}\\{f(t - a)u(t - a)\\} = e^{-as}F(s)\\) (\\(a \\gt 0\\)). 시간 지연이 \\(e^{-as}\\) 곱이 된다.",
    "chapters": [
     "laplace#properties"
    ]
   },
   {
    "ko": "시간 적분 성질",
    "en": "time-integration property",
    "abbr": "",
    "def": "\\(\\mathcal{L}\\{\\int_{0^-}^{t} f(\\tau)\\,d\\tau\\} = F(s)/s\\). 적분이 \\(s\\)로 나누기가 된다.",
    "chapters": [
     "laplace#properties"
    ]
   },
   {
    "ko": "시정수",
    "en": "time constant",
    "abbr": "",
    "def": "1차 응답이 최종값과의 차이를 \\(1/e\\)(36.8 %)로 줄이는 데 걸리는 시간. RC 회로는 \\(\\tau = R_{th}C\\), RL 회로는 \\(\\tau = L/R_{th}\\).",
    "chapters": [
     "first-order#source-free-rc"
    ]
   },
   {
    "ko": "시험 전원",
    "en": "test source",
    "abbr": "",
    "def": "독립 전원을 끈 회로의 단자에 걸어 \\(\\mathbf Z_{th} = \\mathbf V_T/\\mathbf I_T\\)를 재는 가상의 전원. 종속 전원이 있을 때 쓴다.",
    "chapters": [
     "ac-analysis#ac-thevenin"
    ]
   },
   {
    "ko": "시험 전원법",
    "en": "test-source method",
    "abbr": "",
    "def": "독립 전원을 끈 회로의 단자에 시험 전압 \\(v_T\\)(또는 시험 전류 \\(i_T\\))를 걸고 반대쪽 양을 구해 \\(R_{th} = v_T/i_T\\)를 얻는 방법. 종속 전원이 있을 때 쓴다.",
    "chapters": [
     "circuit-theorems#dependent"
    ]
   },
   {
    "ko": "실제 전류원",
    "en": "practical current source",
    "abbr": "",
    "def": "이상 전류원 \\(i_s\\)에 내부 저항 \\(R\\)이 병렬로 붙은 모형. 단자 특성은 \\(i = i_s - v/R\\).",
    "chapters": [
     "circuit-theorems#source-transform"
    ]
   },
   {
    "ko": "실제 전압원",
    "en": "practical voltage source",
    "abbr": "",
    "def": "이상 전압원 \\(v_s\\)에 내부 저항 \\(R\\)이 직렬로 붙은 모형. 단자 특성은 \\(v = v_s - Ri\\).",
    "chapters": [
     "circuit-theorems#source-transform"
    ]
   },
   {
    "ko": "실횻값",
    "en": "effective value, root-mean-square value",
    "abbr": "",
    "def": "주기 신호의 제곱 평균의 제곱근 \\(V_{\\text{rms}} = \\sqrt{\\tfrac1T\\int_0^T v^2\\,dt}\\). 같은 평균 전력을 내는 직류 값이며, 정현파에서는 \\(V_m/\\sqrt2\\).",
    "chapters": [
     "phasors#sinusoids"
    ]
   },
   {
    "ko": "실횻값 페이저",
    "en": "rms phasor",
    "abbr": "",
    "def": "크기를 최댓값 대신 실횻값으로 잡은 페이저 \\(\\mathbf V = V_{\\text{rms}}\\angle\\theta_v\\). 전력 계산에서 ½이 사라진다.",
    "chapters": [
     "ac-power#average"
    ]
   },
   {
    "ko": "심볼 간 간섭",
    "en": "intersymbol interference (ISI)",
    "abbr": "",
    "def": "앞선 비트의 펄스 응답 꼬리가 다음 비트 시각까지 남아 겹치는 현상. 컨벌루션으로 계산된다.",
    "chapters": [
     "laplace#convolution"
    ]
   },
   {
    "ko": "싱크 함수",
    "en": "sinc function",
    "abbr": "",
    "def": "\\(\\mathrm{sinc}\\,x = \\sin(\\pi x)/(\\pi x)\\), \\(\\mathrm{sinc}\\,0 = 1\\). 0이 아닌 정수에서 0이 된다. 직사각형 펄스의 스펙트럼 모양이다.",
    "chapters": [
     "fourier#complex"
    ]
   },
   {
    "ko": "쌍대 회로",
    "en": "dual circuit",
    "abbr": "",
    "def": "원래 회로의 방정식에서 쌍대 양을 맞바꾼 방정식을 따르는 회로. 직렬 RLC와 병렬 GCL이 짝이며, 한 회로의 전류 해가 다른 회로의 전압 해와 같다.",
    "chapters": [
     "second-order#state"
    ]
   },
   {
    "ko": "쌍대성",
    "en": "duality",
    "abbr": "",
    "def": "전압과 전류, \\(R\\)과 \\(G\\), \\(L\\)과 \\(C\\), 직렬과 병렬, KVL과 KCL을 맞바꾸면 회로 방정식이 같은 꼴이 되는 성질.",
    "chapters": [
     "second-order#state"
    ]
   },
   {
    "ko": "안정",
    "en": "stable",
    "abbr": "",
    "def": "모든 극이 왼쪽 반평면(\\(\\operatorname{Re} p < 0\\))에 있어 고유 응답이 0으로 줄어드는 상태.",
    "chapters": [
     "s-domain#stability"
    ]
   },
   {
    "ko": "압저항 효과",
    "en": "piezoresistive effect",
    "abbr": "",
    "def": "기계적 응력이 반도체의 비저항을 바꾸는 현상. 실리콘 압력 센서는 게이지율이 금속보다 훨씬 크다.",
    "chapters": [
     "resistive-circuits#ydelta-bridge"
    ]
   },
   {
    "ko": "앞선 역률",
    "en": "leading power factor",
    "abbr": "",
    "def": "전류가 전압보다 앞서는 용량성 부하의 역률(진상 역률). 무효 전력 \\(Q < 0\\).",
    "chapters": [
     "ac-power#power-factor"
    ]
   },
   {
    "ko": "앞선다",
    "en": "lead",
    "abbr": "",
    "def": "같은 진동수의 두 정현파에서 봉우리가 먼저 오는 쪽(위상각이 큰 쪽)을 두고 하는 말.",
    "chapters": [
     "phasors#sinusoids"
    ]
   },
   {
    "ko": "앤티에일리어싱 필터",
    "en": "anti-aliasing filter",
    "abbr": "",
    "def": "ADC 앞에서 \\(f_s/2\\) 위의 성분을 충분히 감쇠시키는 저역 통과 필터.",
    "chapters": [
     "frequency-response#active"
    ]
   },
   {
    "ko": "야코비 행렬",
    "en": "Jacobian matrix",
    "abbr": "",
    "def": "벡터 함수의 편미분 행렬 \\(J_{ij} = \\partial f_i/\\partial x_j\\). 회로에서는 동반 모형을 찍은 MNA 행렬이 곧 야코비 행렬이다.",
    "chapters": [
     "circuit-simulation#newton"
    ]
   },
   {
    "ko": "양되먹임",
    "en": "positive feedback",
    "abbr": "",
    "def": "출력의 일부를 비반전 입력으로 되돌려 출력 변화를 더 키우는 되먹임. 출력이 한쪽 레일로 달아나며, 비교기의 히스테리시스와 발진기에 쓴다.",
    "chapters": [
     "op-amps#ideal"
    ]
   },
   {
    "ko": "양방향 라플라스 변환",
    "en": "bilateral (two-sided) Laplace transform",
    "abbr": "",
    "def": "적분 구간을 \\(-\\infty\\)부터 \\(\\infty\\)까지 잡는 변환. 같은 \\(F(s)\\)라도 수렴 영역에 따라 다른 시간 함수가 되므로 수렴 영역을 함께 밝혀야 한다.",
    "chapters": [
     "laplace#definition"
    ]
   },
   {
    "ko": "양방향 소자",
    "en": "bilateral element",
    "abbr": "",
    "def": "전류 방향을 바꾸어도 같은 전압–전류 관계를 갖는 소자. 저항·인덕터·커패시터가 그렇고, 종속 전원·다이오드·트랜지스터는 아니다.",
    "chapters": [
     "circuit-theorems#reciprocity"
    ]
   },
   {
    "ko": "양의 되먹임",
    "en": "positive feedback",
    "abbr": "",
    "def": "출력의 일부가 입력을 더 키우는 방향으로 되돌아가는 연결. 너무 강하면 회로 행렬의 행렬식이 0을 지나 래치나 발진이 생긴다.",
    "chapters": [
     "analysis-methods#dependent"
    ]
   },
   {
    "ko": "양의 상순",
    "en": "positive (abc) sequence",
    "abbr": "",
    "def": "\\(\\mathbf V_b\\)가 \\(\\mathbf V_a\\)보다 120°, \\(\\mathbf V_c\\)가 240° 늦는 abc 순서.",
    "chapters": [
     "three-phase#balanced"
    ]
   },
   {
    "ko": "양쪽 스펙트럼",
    "en": "two-sided spectrum",
    "abbr": "",
    "def": "양과 음의 진동수 모두에 \\(c_n\\)을 그린 스펙트럼. 실수 신호면 진폭은 좌우 대칭, 위상은 원점 대칭이다.",
    "chapters": [
     "fourier#complex"
    ]
   },
   {
    "ko": "어드미턴스",
    "en": "admittance",
    "abbr": "",
    "def": "임피던스의 역수 \\(\\mathbf Y = 1/\\mathbf Z = \\mathbf I/\\mathbf V = G + jB\\). 단위는 지멘스(S). 병렬 연결에서는 어드미턴스가 더해진다.",
    "chapters": [
     "phasors#impedance"
    ]
   },
   {
    "ko": "어드미턴스 행렬",
    "en": "admittance matrix",
    "abbr": "",
    "def": "페이저 마디 방정식 \\(\\mathbf Y\\mathbf V = \\mathbf I\\)의 복소 계수 행렬. 수동 회로면 대칭이고, 종속 전원이 있으면 대칭이 깨질 수 있다.",
    "chapters": [
     "ac-analysis#ac-nodal"
    ]
   },
   {
    "ko": "에너지 스펙트럼 밀도",
    "en": "energy spectral density",
    "abbr": "",
    "def": "\\(|F(\\omega)|^2\\). 진동수 구간마다 신호 에너지가 얼마나 들어 있는지 나타낸다.",
    "chapters": [
     "fourier#transform"
    ]
   },
   {
    "ko": "에일리어싱",
    "en": "aliasing",
    "abbr": "",
    "def": "\\(f_s/2\\)보다 높은 성분이 표본화 뒤 \\(|f - kf_s|\\)의 낮은 진동수로 겹쳐 보이는 현상.",
    "chapters": [
     "frequency-response#active"
    ]
   },
   {
    "ko": "엘모어 지연",
    "en": "Elmore delay",
    "abbr": "",
    "def": "RC 망의 시정수 어림값 \\(\\tau_D = \\sum_k R_kC_{k}\\). 각 저항에 그 아래쪽(하류)의 모든 커패시턴스를 곱해 더한다.",
    "chapters": [
     "first-order#switching-pulses"
    ]
   },
   {
    "ko": "역라플라스 변환",
    "en": "inverse Laplace transform",
    "abbr": "",
    "def": "\\(F(s)\\)에서 원래 시간 함수 \\(f(t)\\)를 되찾는 연산 \\(\\mathcal{L}^{-1}\\). 회로에서는 보통 부분 분수와 변환 표로 구한다.",
    "chapters": [
     "laplace#definition"
    ]
   },
   {
    "ko": "역률",
    "en": "power factor, pf",
    "abbr": "",
    "def": "평균 전력과 피상 전력의 비 \\(\\text{pf} = P/S\\). 정현파에서는 \\(\\cos(\\theta_v - \\theta_i)\\)이며 0과 1 사이다.",
    "chapters": [
     "ac-power#power-factor"
    ]
   },
   {
    "ko": "역률 개선",
    "en": "power factor correction",
    "abbr": "",
    "def": "유도성 부하와 병렬로 커패시터를 달아 선로가 나르는 무효 전력을 줄이는 일. 필요한 용량은 \\(Q_C = P(\\tan\\theta_1 - \\tan\\theta_2)\\), \\(C = Q_C/(\\omega V_{\\text{rms}}^2)\\).",
    "chapters": [
     "ac-power#pf-correction"
    ]
   },
   {
    "ko": "역률각",
    "en": "power factor angle",
    "abbr": "",
    "def": "전압과 전류의 위상 차 \\(\\theta = \\theta_v - \\theta_i\\). 수동 부하에서는 부하 임피던스의 각과 같다.",
    "chapters": [
     "ac-power#power-factor"
    ]
   },
   {
    "ko": "역푸리에 변환",
    "en": "inverse Fourier transform",
    "abbr": "",
    "def": "스펙트럼에서 시간 함수를 되찾는 식 \\(f(t) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} F(\\omega)e^{j\\omega t}d\\omega\\).",
    "chapters": [
     "fourier#transform"
    ]
   },
   {
    "ko": "연산 증폭기",
    "en": "operational amplifier (op amp)",
    "abbr": "",
    "def": "두 입력 전압의 차를 아주 크게 증폭해 출력하는 고이득 차동 증폭기 집적 회로. 선형 모형은 \\(v_o = A(v_+ - v_-)\\)이고, 되먹임 저항으로 이득을 정해 쓴다.",
    "chapters": [
     "op-amps#model"
    ]
   },
   {
    "ko": "연산자 a",
    "en": "operator a",
    "abbr": "",
    "def": "\\(a = 1\\angle 120^\\circ\\). 곱하면 페이저를 120° 돌린다. \\(1 + a + a^2 = 0\\)이고 \\(a^3 = 1\\)이다.",
    "chapters": [
     "three-phase#balanced"
    ]
   },
   {
    "ko": "연속 스펙트럼",
    "en": "continuous spectrum",
    "abbr": "",
    "def": "비주기 신호의 스펙트럼. 선이 아니라 모든 진동수에 걸친 연속 함수 \\(F(\\omega)\\)다.",
    "chapters": [
     "fourier#transform"
    ]
   },
   {
    "ko": "연속법",
    "en": "continuation method (homotopy)",
    "abbr": "",
    "def": "풀기 쉬운 문제에서 원래 문제로 매개변수를 조금씩 옮기며 해의 경로를 따라가는 방법. GMIN 스테핑과 소스 스테핑이 그 예다.",
    "chapters": [
     "circuit-simulation#newton"
    ]
   },
   {
    "ko": "영상태 응답",
    "en": "zero-state response",
    "abbr": "",
    "def": "초기 조건을 모두 0으로 두고 입력만으로 생기는 응답. \\(H(s)X(s)\\)의 역변환이다.",
    "chapters": [
     "laplace#ode"
    ]
   },
   {
    "ko": "영위법",
    "en": "null method",
    "abbr": "",
    "def": "측정 대상과 기준을 비교해 차이가 0이 되도록 맞추는 측정법. 검출기의 눈금 정확도가 결과에 들어가지 않는다.",
    "chapters": [
     "resistive-circuits#ydelta-bridge"
    ]
   },
   {
    "ko": "영입력 응답",
    "en": "zero-input response",
    "abbr": "",
    "def": "입력을 0으로 두고 초기 저장 에너지(초기 조건)만으로 생기는 응답. \\(s\\) 영역에서는 초기 조건이 들어간 분자 항이다.",
    "chapters": [
     "laplace#ode"
    ]
   },
   {
    "ko": "영점",
    "en": "zero",
    "abbr": "",
    "def": "전달 함수의 분자를 0으로 만드는 \\(s\\) 값. 그 복소 진동수의 입력은 출력에 나타나지 않으며, \\(j\\omega\\)축 위에 있으면 그 진동수의 정현파 출력이 0이 된다.",
    "chapters": [
     "frequency-response#transfer"
    ]
   },
   {
    "ko": "오버샘플링",
    "en": "oversampling",
    "abbr": "",
    "def": "신호 대역보다 훨씬 높은 진동수로 표본화하는 것. 앤티에일리어싱 필터의 전이 대역을 넓혀 낮은 차수로도 충분하게 한다.",
    "chapters": [
     "frequency-response#active"
    ]
   },
   {
    "ko": "오버슈트",
    "en": "overshoot",
    "abbr": "",
    "def": "계단 응답이 최종값을 넘어선 최대 크기를 최종 변화량에 대한 백분율로 나타낸 값. 영 초기 조건의 2차 회로에서 \\(100e^{-\\pi\\zeta/\\sqrt{1-\\zeta^2}}\\)%이다.",
    "chapters": [
     "second-order#step"
    ]
   },
   {
    "ko": "오일러 공식",
    "en": "Euler's formula",
    "abbr": "",
    "def": "\\(e^{j\\theta} = \\cos\\theta + j\\sin\\theta\\). 정현파를 복소 지수의 실수부로 나타내게 해 준다.",
    "chapters": [
     "phasors#complex"
    ]
   },
   {
    "ko": "옥타브",
    "en": "octave",
    "abbr": "",
    "def": "진동수가 2배 바뀌는 간격. 20 dB/dec는 약 6 dB/oct이다.",
    "chapters": [
     "frequency-response#bode"
    ]
   },
   {
    "ko": "온도 계수",
    "en": "temperature coefficient",
    "abbr": "",
    "def": "온도가 1 K 오를 때 값이 변하는 비율. 저항·커패시터에서는 보통 ppm/K(백만분율)로 적는다.",
    "chapters": [
     "formulas-data#color"
    ]
   },
   {
    "ko": "옴의 법칙",
    "en": "Ohm's law",
    "abbr": "",
    "def": "선형 저항의 전압이 전류에 비례한다는 관계. 수동 부호 규약으로 \\(v = iR\\).",
    "chapters": [
     "circuit-variables#resistance"
    ]
   },
   {
    "ko": "완전 응답",
    "en": "complete response",
    "abbr": "",
    "def": "초기 상태와 입력을 모두 반영한 전체 응답. 1차 회로에서는 \\(x(\\infty) + [x(0^+) - x(\\infty)]e^{-t/\\tau}\\).",
    "chapters": [
     "first-order#step-response"
    ]
   },
   {
    "ko": "완전제곱식",
    "en": "completing the square",
    "abbr": "",
    "def": "2차식을 \\((s + \\alpha)^2 + \\omega^2\\) 꼴로 고친 것. 켤레 복소 극을 \\(e^{-\\alpha t}\\cos\\omega t\\), \\(e^{-\\alpha t}\\sin\\omega t\\) 표 항으로 바로 바꿀 때 쓴다.",
    "chapters": [
     "laplace#inverse"
    ]
   },
   {
    "ko": "왜곡 역률",
    "en": "distortion power factor",
    "abbr": "",
    "def": "전류 왜곡 때문에 생기는 역률 감소분 \\(I_1/I_{\\mathrm{rms}} = 1/\\sqrt{1 + \\mathrm{THD}_i^2}\\). 전체 역률은 변위 역률과 왜곡 역률의 곱이다.",
    "chapters": [
     "fourier#power"
    ]
   },
   {
    "ko": "왜형률",
    "en": "distortion factor",
    "abbr": "",
    "def": "전류의 기본파 실횻값과 전체 실횻값의 비 \\(I_1/I_{\\text{rms}} = 1/\\sqrt{1 + \\text{THD}^2}\\). 고조파가 클수록 작아진다.",
    "chapters": [
     "ac-power#metering"
    ]
   },
   {
    "ko": "용량 비교 브리지",
    "en": "capacitance comparison bridge",
    "abbr": "",
    "def": "미지 커패시터(\\(R_x + C_x\\) 직렬)를 표준 \\(R_s + C_s\\)와 비교하는 브리지. 평형에서 \\(C_x = C_sR_1/R_2\\), \\(R_x = R_sR_2/R_1\\).",
    "chapters": [
     "ac-analysis#ac-bridge"
    ]
   },
   {
    "ko": "용량성 리액턴스",
    "en": "capacitive reactance",
    "abbr": "",
    "def": "커패시터의 리액턴스 \\(X_C = -1/(\\omega C)\\). 크기가 진동수에 반비례한다.",
    "chapters": [
     "phasors#impedance"
    ]
   },
   {
    "ko": "우세 극",
    "en": "dominant pole",
    "abbr": "",
    "def": "허축에 가장 가까워 가장 천천히 사라지는 극. 다른 극이 충분히 멀면 응답의 모양을 거의 혼자 정한다.",
    "chapters": [
     "s-domain#poles-time"
    ]
   },
   {
    "ko": "우함수",
    "en": "even function",
    "abbr": "",
    "def": "\\(f(-t) = f(t)\\)인 함수. 푸리에 급수에 코사인 항만 있다(\\(b_n = 0\\)).",
    "chapters": [
     "fourier#symmetry"
    ]
   },
   {
    "ko": "위상",
    "en": "phase",
    "abbr": "",
    "def": "\\(V_m\\cos(\\omega t + \\phi)\\)의 \\(\\phi\\). 기준 \\(\\cos\\omega t\\)에 대해 파형이 시간축에서 얼마나 당겨져 있는지를 각으로 나타낸다.",
    "chapters": [
     "phasors#sinusoids"
    ]
   },
   {
    "ko": "위상 민감 검출",
    "en": "phase-sensitive detection",
    "abbr": "",
    "def": "기준 신호와 곱한 뒤 저역 통과(평균)해 같은 진동수 성분의 크기와 위상을 뽑아내는 검출 방식. \\(X = \\frac A2\\cos\\phi\\), \\(Y = \\frac A2\\sin\\phi\\).",
    "chapters": [
     "ac-analysis#phasor-diagram"
    ]
   },
   {
    "ko": "위상 스펙트럼",
    "en": "phase spectrum",
    "abbr": "",
    "def": "고조파 차수(진동수)에 대해 위상 \\(\\phi_n\\)을 그린 그림. 시간 이동은 위상 스펙트럼만 바꾼다.",
    "chapters": [
     "fourier#spectrum"
    ]
   },
   {
    "ko": "위상 여유",
    "en": "phase margin",
    "abbr": "",
    "def": "루프 이득의 크기가 1인 주파수에서 위상이 \\(-180^\\circ\\)까지 남은 각도. 클수록 폐루프 극의 감쇠가 크다.",
    "chapters": [
     "s-domain#feedback"
    ]
   },
   {
    "ko": "위상 응답",
    "en": "phase response",
    "abbr": "",
    "def": "전달 함수의 각 \\(\\angle\\mathbf H(j\\omega)\\)를 진동수의 함수로 본 것. 출력이 입력보다 얼마나 앞서거나 뒤지는지 알려 준다.",
    "chapters": [
     "frequency-response#transfer"
    ]
   },
   {
    "ko": "위상 천이기",
    "en": "phase shifter",
    "abbr": "",
    "def": "신호의 크기는 거의 그대로 두고 위상만 정해진 만큼 옮기는 회로. 연산 증폭기 전역 통과 회로가 대표적이다.",
    "chapters": [
     "ac-analysis#ac-opamp"
    ]
   },
   {
    "ko": "위상 평면",
    "en": "phase plane",
    "abbr": "",
    "def": "두 상태 변수(예: \\(v_C\\)와 \\(i_L\\))를 가로·세로축으로 하는 평면. 회로의 상태는 이 평면 위의 한 점이다.",
    "chapters": [
     "second-order#state"
    ]
   },
   {
    "ko": "유도성 리액턴스",
    "en": "inductive reactance",
    "abbr": "",
    "def": "인덕터의 리액턴스 \\(X_L = \\omega L\\). 진동수에 비례해 커진다.",
    "chapters": [
     "phasors#impedance"
    ]
   },
   {
    "ko": "유도성 킥",
    "en": "inductive kick",
    "abbr": "",
    "def": "전류가 흐르는 인덕터를 갑자기 끊을 때 \\(v = L\\,di/dt\\)로 생기는 큰 전압 스파이크.",
    "chapters": [
     "capacitors-inductors#inductor"
    ]
   },
   {
    "ko": "유동 속도",
    "en": "drift velocity",
    "abbr": "",
    "def": "전기장 아래에서 전하 운반자가 평균적으로 나아가는 속도 \\(v_d = J/(ne)\\). 구리 도선에서는 mm/s 이하로 느리다.",
    "chapters": [
     "circuit-variables#current"
    ]
   },
   {
    "ko": "유리 함수",
    "en": "rational function",
    "abbr": "",
    "def": "두 다항식의 비 \\(N(s)/D(s)\\). 집중 소자 회로의 변환은 모두 이 꼴이다.",
    "chapters": [
     "laplace#inverse"
    ]
   },
   {
    "ko": "유수",
    "en": "residue",
    "abbr": "",
    "def": "부분 분수 전개에서 극 \\(p\\)에 붙는 계수 \\(K\\). 단순 극이면 \\(K = [(s - p)F(s)]_{s = p}\\).",
    "chapters": [
     "laplace#inverse"
    ]
   },
   {
    "ko": "유전율",
    "en": "permittivity",
    "abbr": "",
    "def": "물질이 전기장 안에서 분극해 전하를 더 담게 하는 정도. \\(\\varepsilon = \\varepsilon_r\\varepsilon_0\\), \\(\\varepsilon_0 = 8.854\\times10^{-12}\\) F/m.",
    "chapters": [
     "capacitors-inductors#capacitor"
    ]
   },
   {
    "ko": "유전체",
    "en": "dielectric",
    "abbr": "",
    "def": "커패시터의 두 전극 사이에 넣는 절연 물질. 비유전율이 클수록 같은 크기에서 용량이 커진다.",
    "chapters": [
     "capacitors-inductors#capacitor"
    ]
   },
   {
    "ko": "유전체 등급",
    "en": "dielectric class",
    "abbr": "",
    "def": "세라믹 커패시터 유전체의 온도 특성 분류(EIA-198). 등급 I(C0G 등)은 온도·전압에 거의 변하지 않고, 등급 II(X7R·X5R 등)는 용량이 크지만 사용 온도 범위에서 용량이 정해진 비율만큼 변한다.",
    "chapters": [
     "formulas-data#codes"
    ]
   },
   {
    "ko": "유효 전력",
    "en": "active power, real power",
    "abbr": "",
    "def": "실제로 일이나 열로 바뀌는 전력. 평균 전력과 같으며 복소 전력의 실수부 \\(P = \\text{Re}\\{\\mathbf V\\mathbf I^*\\}\\)다.",
    "chapters": [
     "ac-power#average"
    ]
   },
   {
    "ko": "음되먹임",
    "en": "negative feedback",
    "abbr": "",
    "def": "출력의 일부를 반전 입력으로 되돌려 출력 변화를 스스로 줄이는 되먹임. 이득을 저항비로 정하고 \\(v_d\\)를 0 가까이 붙잡는다. 부궤환이라고도 한다.",
    "chapters": [
     "op-amps#ideal"
    ]
   },
   {
    "ko": "음의 상순",
    "en": "negative (acb) sequence",
    "abbr": "",
    "def": "\\(\\mathbf V_c\\)가 \\(\\mathbf V_a\\)보다 120° 늦는 acb 순서. 두 선을 맞바꾸면 양의 상순이 음의 상순으로 바뀐다.",
    "chapters": [
     "three-phase#balanced"
    ]
   },
   {
    "ko": "음의 저항",
    "en": "negative resistance",
    "abbr": "",
    "def": "단자 전압과 전류의 비 \\(v_T/i_T\\)가 음수인 등가 저항. 종속 전원이 에너지를 공급할 때만 나타나며, 단자에 전력을 되돌려 준다.",
    "chapters": [
     "circuit-theorems#dependent"
    ]
   },
   {
    "ko": "이득 대역폭 곱",
    "en": "gain-bandwidth product (GBW)",
    "abbr": "",
    "def": "주파수에 따라 줄어드는 개루프 이득과 그 주파수의 곱으로, 1극 연산 증폭기에서는 거의 일정하다. 폐루프 대역폭은 대략 GBW를 잡음 이득으로 나눈 값이다.",
    "chapters": [
     "op-amps#nonideal"
    ]
   },
   {
    "ko": "이득–대역폭 곱",
    "en": "gain–bandwidth product (GBW)",
    "abbr": "",
    "def": "연산 증폭기의 이득과 대역폭의 곱. 1차 극 하나로 모형화한 연산 증폭기에서는 일정하며, 단위 이득 진동수와 같다.",
    "chapters": [
     "frequency-response#bode"
    ]
   },
   {
    "ko": "이산 푸리에 변환",
    "en": "discrete Fourier transform",
    "abbr": "",
    "def": "DFT. 표본 \\(N\\)개 \\(x_m\\)을 \\(X_k = \\sum_{m=0}^{N-1} x_m e^{-j2\\pi km/N}\\)로 바꾼 것. 칸 간격은 \\(f_s/N\\)이다.",
    "chapters": [
     "fourier#transform"
    ]
   },
   {
    "ko": "이상 도선",
    "en": "ideal wire",
    "abbr": "",
    "def": "저항·길이·모양의 효과가 없는 연결선. 이상 도선으로 이어진 모든 점은 같은 전압이다.",
    "chapters": [
     "circuit-variables#lumped"
    ]
   },
   {
    "ko": "이상 독립 전류원",
    "en": "ideal independent current source",
    "abbr": "",
    "def": "단자 전압과 관계없이 정해진 전류 \\(i_s\\)를 흘리는 소자. 전압은 외부 회로가 정한다.",
    "chapters": [
     "circuit-variables#sources"
    ]
   },
   {
    "ko": "이상 독립 전압원",
    "en": "ideal independent voltage source",
    "abbr": "",
    "def": "흐르는 전류와 관계없이 단자 전압을 정해진 값 \\(v_s\\)로 유지하는 소자. 전류는 외부 회로가 정한다.",
    "chapters": [
     "circuit-variables#sources"
    ]
   },
   {
    "ko": "이상 변압기",
    "en": "ideal transformer",
    "abbr": "",
    "def": "\\(k = 1\\), 인덕턴스 무한대, 손실 0인 극한의 변압기. \\(\\mathbf V_2 = n\\mathbf V_1\\), \\(\\mathbf I_2 = -\\mathbf I_1/n\\)이고 전력을 그대로 넘긴다.",
    "chapters": [
     "magnetic-coupling#ideal-xfmr"
    ]
   },
   {
    "ko": "이상 연산 증폭기",
    "en": "ideal op amp",
    "abbr": "",
    "def": "개루프 이득 \\(A \\to \\infty\\), 입력 저항 \\(R_{in} \\to \\infty\\), 출력 저항 \\(R_o \\to 0\\)인 극한 모형. 음되먹임이 걸려 있으면 입력 전류 0과 \\(v_+ = v_-\\) 두 규칙으로 회로를 푼다.",
    "chapters": [
     "op-amps#ideal"
    ]
   },
   {
    "ko": "인과 시스템",
    "en": "causal system",
    "abbr": "",
    "def": "출력이 현재와 과거의 입력에만 의존하는 시스템. 임펄스 응답이 \\(t \\lt 0\\)에서 0이다.",
    "chapters": [
     "laplace#convolution"
    ]
   },
   {
    "ko": "인덕터",
    "en": "inductor",
    "abbr": "",
    "def": "도선을 감아 전류가 만드는 자기장에 에너지를 저장하는 소자. 소자 법칙은 \\(v = L\\,di/dt\\)이다.",
    "chapters": [
     "capacitors-inductors#inductor"
    ]
   },
   {
    "ko": "인덕턴스",
    "en": "inductance",
    "abbr": "",
    "def": "자속 쇄교와 전류의 비 \\(L = \\lambda/i\\). 긴 솔레노이드에서는 \\(L = \\mu N^2A/\\ell\\)이다.",
    "chapters": [
     "capacitors-inductors#inductor"
    ]
   },
   {
    "ko": "일렉트로마이그레이션",
    "en": "electromigration",
    "abbr": "",
    "def": "높은 전류 밀도에서 전자가 금속 원자를 밀어 옮겨 배선에 보이드와 힐록을 만드는 현상. 칩 배선의 허용 전류 밀도를 정한다.",
    "chapters": [
     "circuit-variables#current"
    ]
   },
   {
    "ko": "일방향 라플라스 변환",
    "en": "unilateral (one-sided) Laplace transform",
    "abbr": "",
    "def": "적분 구간을 \\(0^-\\)부터 잡는 라플라스 변환. \\(t \\lt 0\\)의 이력은 초기 조건 \\(f(0^-)\\) 등으로만 들어온다. 회로 해석의 표준이다.",
    "chapters": [
     "laplace#definition"
    ]
   },
   {
    "ko": "임계 감쇠",
    "en": "critically damped",
    "abbr": "",
    "def": "\\(\\zeta = 1\\)이라 특성근이 중근 \\(-\\alpha\\)인 경우. 응답 \\((A_1 + A_2t)e^{-\\alpha t}\\)는 오버슈트 없이 가장 빨리 가라앉는다.",
    "chapters": [
     "second-order#series"
    ]
   },
   {
    "ko": "임계 저항",
    "en": "critical resistance",
    "abbr": "",
    "def": "RLC 회로가 임계 감쇠(\\(\\zeta = 1\\))가 되는 저항. 직렬은 \\(2\\sqrt{L/C}\\), 병렬은 \\(\\tfrac12\\sqrt{L/C}\\)이다.",
    "chapters": [
     "second-order#series"
    ]
   },
   {
    "ko": "임펄스 응답",
    "en": "impulse response",
    "abbr": "",
    "def": "초기 에너지가 없는 시스템에 단위 임펄스 \\(\\delta(t)\\)를 넣었을 때의 출력 \\(h(t)\\). 변환하면 전달 함수 \\(H(s)\\)가 된다.",
    "chapters": [
     "laplace#convolution"
    ]
   },
   {
    "ko": "임피던스",
    "en": "impedance",
    "abbr": "",
    "def": "페이저 전압과 페이저 전류의 비 \\(\\mathbf Z = \\mathbf V/\\mathbf I = R + jX\\). 단위는 Ω. 저항 \\(R\\), 인덕터 \\(j\\omega L\\), 커패시터 \\(1/(j\\omega C)\\).",
    "chapters": [
     "phasors#impedance"
    ]
   },
   {
    "ko": "임피던스 삼각형",
    "en": "impedance triangle",
    "abbr": "",
    "def": "\\(R\\)을 밑변, \\(X\\)를 높이로 하는 직각삼각형. 빗변이 \\(|\\mathbf Z|\\), 밑변과 빗변 사이 각이 임피던스 각 \\(\\theta\\)다.",
    "chapters": [
     "phasors#impedance"
    ]
   },
   {
    "ko": "임피던스 정합",
    "en": "impedance matching",
    "abbr": "",
    "def": "부하가 전원에서 최대 전력을 받도록 전원에서 본 부하 임피던스를 전원 임피던스의 켤레와 같게 만드는 것. 이상 변압기로는 \\(n = \\sqrt{R_L/R_s}\\)로 맞춘다.",
    "chapters": [
     "magnetic-coupling#matching"
    ]
   },
   {
    "ko": "입력 바이어스 전류",
    "en": "input bias current",
    "abbr": "",
    "def": "연산 증폭기 입력 단자로 흘러드는 작은 직류 전류 \\(I_B\\). 큰 되먹임 저항에서 \\(I_BR_f\\)의 출력 오차를 만든다.",
    "chapters": [
     "op-amps#nonideal"
    ]
   },
   {
    "ko": "입력 오프셋 전압",
    "en": "input offset voltage",
    "abbr": "",
    "def": "출력을 0으로 만들려고 두 입력 사이에 걸어야 하는 작은 직류 전압 \\(V_{OS}\\). 입력 트랜지스터 부정합에서 생기며 출력에는 \\((1 + R_f/R_1)V_{OS}\\)로 나타난다.",
    "chapters": [
     "op-amps#nonideal"
    ]
   },
   {
    "ko": "입력 임피던스",
    "en": "input impedance",
    "abbr": "",
    "def": "부하를 단 2포트의 입력 포트에서 본 임피던스. 예: \\(Z_{in} = z_{11} - z_{12}z_{21}/(z_{22} + Z_L)\\).",
    "chapters": [
     "two-port#connect"
    ]
   },
   {
    "ko": "입사파",
    "en": "incident wave",
    "abbr": "",
    "def": "기준 임피던스 \\(Z_0\\)의 선로에서 포트로 들어가는 파동 \\(a = (V + Z_0I)/2\\sqrt{Z_0}\\).",
    "chapters": [
     "two-port#sparams"
    ]
   },
   {
    "ko": "자기 공진 주파수",
    "en": "self-resonant frequency, SRF",
    "abbr": "",
    "def": "실제 부품의 기생 성분과 본래 소자가 공진하는 주파수 \\(f_0 = 1/2\\pi\\sqrt{LC}\\). 커패시터는 이 위에서 인덕터처럼, 인덕터는 커패시터처럼 보인다.",
    "chapters": [
     "capacitors-inductors#real-components"
    ]
   },
   {
    "ko": "자기 어드미턴스",
    "en": "self-admittance",
    "abbr": "",
    "def": "마디 방정식에서 마디 \\(k\\)의 대각 원소 \\(\\mathbf Y_{kk}\\). 마디 \\(k\\)에 붙은 모든 가지 어드미턴스의 합이다.",
    "chapters": [
     "ac-analysis#ac-nodal"
    ]
   },
   {
    "ko": "자기 유도 전압",
    "en": "self-induced voltage",
    "abbr": "",
    "def": "코일 자신의 전류 변화가 만드는 전압 \\(L\\,di/dt\\). 부호는 수동 부호 규약을 따른다.",
    "chapters": [
     "magnetic-coupling#mutual"
    ]
   },
   {
    "ko": "자기 인덕턴스",
    "en": "self-inductance",
    "abbr": "",
    "def": "코일 자신의 전류가 자신에 만드는 자속 쇄교의 비 \\(L = \\lambda/i\\). 보통 그냥 인덕턴스라 부른다.",
    "chapters": [
     "magnetic-coupling#mutual"
    ]
   },
   {
    "ko": "자기 임피던스",
    "en": "self-impedance",
    "abbr": "",
    "def": "메시 방정식의 대각 원소 \\(\\mathbf Z_{kk}\\). 메시 \\(k\\)를 한 바퀴 도는 길 위의 모든 임피던스의 합이다.",
    "chapters": [
     "ac-analysis#ac-mesh"
    ]
   },
   {
    "ko": "자기 컨덕턴스",
    "en": "self-conductance",
    "abbr": "",
    "def": "컨덕턴스 행렬의 대각 성분 \\(G_{kk}\\). 마디 \\(k\\)에 붙은 모든 컨덕턴스의 합이다.",
    "chapters": [
     "analysis-methods#nodal"
    ]
   },
   {
    "ko": "자동 역률 조정기",
    "en": "automatic power factor controller",
    "abbr": "",
    "def": "역률을 재며 커패시터 뱅크를 단계별로 넣고 빼서 부하가 바뀌어도 목표 역률을 유지하는 장치.",
    "chapters": [
     "ac-power#pf-correction"
    ]
   },
   {
    "ko": "자동 평형 브리지",
    "en": "auto-balancing bridge",
    "abbr": "",
    "def": "LCR 미터와 임피던스 분석기의 측정 방식. 연산 증폭기 되먹임으로 측정 소자의 낮은 쪽 단자를 가상 접지로 유지하고 전압·전류 페이저를 재어 \\(\\mathbf Z\\)를 계산한다.",
    "chapters": [
     "ac-analysis#ac-bridge"
    ]
   },
   {
    "ko": "자속 쇄교",
    "en": "flux linkage",
    "abbr": "",
    "def": "코일의 각 감김을 지나는 자속을 모두 더한 양 \\(\\lambda = N\\Phi\\). 그 변화율이 유도 전압 \\(v = d\\lambda/dt\\)이다.",
    "chapters": [
     "capacitors-inductors#inductor"
    ]
   },
   {
    "ko": "자연 응답",
    "en": "natural response",
    "abbr": "",
    "def": "외부 입력 없이 저장 소자의 초기 에너지만으로 생기는 응답. 1차 회로에서는 \\(x(0)e^{-t/\\tau}\\) 꼴이다.",
    "chapters": [
     "first-order#source-free-rc"
    ]
   },
   {
    "ko": "자연 진동수",
    "en": "natural frequencies",
    "abbr": "",
    "def": "특성 방정식의 근 \\(s_{1,2} = -\\alpha \\pm \\sqrt{\\alpha^2 - \\omega_0^2}\\). 실수이거나 켤레 복소수이며, 회로 안의 어느 전압·전류에서나 같다.",
    "chapters": [
     "second-order#series"
    ]
   },
   {
    "ko": "자화 인덕턴스",
    "en": "magnetizing inductance",
    "abbr": "",
    "def": "철심을 자화하는 데 필요한 전류를 나타내는 병렬 인덕턴스 \\(L_m\\). 유한하면 저주파 응답이 떨어진다.",
    "chapters": [
     "magnetic-coupling#real-xfmr"
    ]
   },
   {
    "ko": "잡음 이득",
    "en": "noise gain",
    "abbr": "",
    "def": "되먹임 계수의 역수 \\(1/\\beta = 1 + R_f/R_1\\). 입력 오프셋이나 연산 증폭기 입력 잡음이 출력에 나타나는 배율로, 반전 증폭기에서도 \\(R_f/R_1\\)이 아니라 이 값이다.",
    "chapters": [
     "op-amps#nonideal"
    ]
   },
   {
    "ko": "저역 통과 필터",
    "en": "low-pass filter",
    "abbr": "",
    "def": "차단 주파수보다 낮은 진동수를 통과시키고 높은 진동수를 감쇠시키는 필터. 직렬 RC에서 커패시터 양단을 출력으로 한다.",
    "chapters": [
     "frequency-response#passive"
    ]
   },
   {
    "ko": "저지 대역",
    "en": "stopband",
    "abbr": "",
    "def": "필터가 신호를 크게 감쇠시키는 진동수 범위.",
    "chapters": [
     "frequency-response#passive"
    ]
   },
   {
    "ko": "저항",
    "en": "resistance",
    "abbr": "",
    "def": "전류의 흐름을 방해하는 정도, 또는 그 성질을 가진 소자. 균일한 도체에서 \\(R = \\rho L/A\\), 단위 옴(Ω = V/A).",
    "chapters": [
     "circuit-variables#resistance"
    ]
   },
   {
    "ko": "저항 행렬",
    "en": "resistance matrix",
    "abbr": "",
    "def": "메시 방정식 \\(\\mathbf R\\mathbf i = \\mathbf v\\)의 계수 행렬. 대각은 메시를 이루는 저항의 합, 비대각은 두 메시가 공유하는 저항의 음수다.",
    "chapters": [
     "analysis-methods#mesh"
    ]
   },
   {
    "ko": "저항계",
    "en": "ohmmeter",
    "abbr": "",
    "def": "내장 전원으로 알려진 전류를 흘리고 전압을 재어 저항을 구하는 계기. 전원이 꺼진 회로에서만 쓴다.",
    "chapters": [
     "resistive-circuits#meters"
    ]
   },
   {
    "ko": "저항률",
    "en": "resistivity",
    "abbr": "",
    "def": "재료 고유의 전류 방해 정도 \\(\\rho\\)(Ω·m). 모양과 무관하며 온도와 도핑에 따라 바뀐다.",
    "chapters": [
     "circuit-variables#resistance"
    ]
   },
   {
    "ko": "적분기",
    "en": "integrator",
    "abbr": "",
    "def": "반전 증폭기의 되먹임 소자를 커패시터로 바꾸어 \\(v_o = -\\frac{1}{RC}\\int v_i\\,dt\\)를 내는 연산 증폭기 회로. 실용 회로에는 \\(C\\)에 병렬 저항이나 리셋 스위치를 둔다.",
    "chapters": [
     "capacitors-inductors#integrator"
    ]
   },
   {
    "ko": "적층 세라믹 커패시터",
    "en": "multilayer ceramic capacitor, MLCC",
    "abbr": "",
    "def": "얇은 세라믹 유전층과 금속 전극을 수백 층 번갈아 쌓아 작은 부피에 큰 용량을 얻는 칩 커패시터. 디커플링에 가장 많이 쓴다.",
    "chapters": [
     "capacitors-inductors#capacitor"
    ]
   },
   {
    "ko": "전고조파 왜곡",
    "en": "total harmonic distortion",
    "abbr": "",
    "def": "THD. 고조파 실횻값을 모두 모아 기본파 실횻값으로 나눈 비 \\(\\mathrm{THD} = \\sqrt{\\sum_{n\\ge2} V_n^2}/V_1\\). 정현파면 0이다.",
    "chapters": [
     "fourier#power"
    ]
   },
   {
    "ko": "전기 회로",
    "en": "electric circuit",
    "abbr": "",
    "def": "전기 소자들을 이어 전하가 흐를 닫힌 길을 만든 것. 회로 이론은 이를 이상 소자와 이상 도선의 모형으로 다룬다.",
    "chapters": [
     "circuit-variables#lumped"
    ]
   },
   {
    "ko": "전달 임피던스",
    "en": "transfer impedance",
    "abbr": "",
    "def": "한 포트의 전류 입력에 대한 다른 포트의 전압 출력의 비 \\(V_2(s)/I_1(s)\\).",
    "chapters": [
     "s-domain#tf"
    ]
   },
   {
    "ko": "전달 함수",
    "en": "transfer function",
    "abbr": "",
    "def": "초기 조건이 0일 때 출력과 입력의 비. 페이저로는 \\(\\mathbf H(j\\omega) = \\mathbf Y/\\mathbf X\\), 라플라스 변환으로는 \\(H(s) = Y(s)/X(s)\\)이며 선형 회로에서는 \\(s\\)의 유리 함수다.",
    "chapters": [
     "frequency-response"
    ]
   },
   {
    "ko": "전도도",
    "en": "conductivity",
    "abbr": "",
    "def": "저항률의 역수 \\(\\sigma = 1/\\rho\\)(S/m). 재료가 전류를 얼마나 잘 통하는지 나타낸다.",
    "chapters": [
     "circuit-variables#resistance"
    ]
   },
   {
    "ko": "전력",
    "en": "power",
    "abbr": "",
    "def": "에너지가 전달되는 빠르기 \\(p = dw/dt = vi\\). 단위는 와트(W = J/s = V·A).",
    "chapters": [
     "circuit-variables#power"
    ]
   },
   {
    "ko": "전력 분배망",
    "en": "power distribution network, PDN",
    "abbr": "",
    "def": "전압 조정기에서 보드·패키지를 거쳐 칩까지 전원을 나르는 도체와 커패시터 전체. 칩에서 본 임피던스가 넓은 대역에서 작아야 한다.",
    "chapters": [
     "capacitors-inductors#real-components"
    ]
   },
   {
    "ko": "전력 삼각형",
    "en": "power triangle",
    "abbr": "",
    "def": "\\(P\\), \\(Q\\), \\(|\\mathbf S|\\)가 이루는 직각삼각형. 임피던스 삼각형의 각 변에 \\(|\\mathbf I|^2\\)을 곱한 닮은꼴이다.",
    "chapters": [
     "ac-power#complex-power"
    ]
   },
   {
    "ko": "전력계",
    "en": "wattmeter",
    "abbr": "",
    "def": "평균 전력을 재는 계기. 전류 코일을 부하와 직렬로, 전압 코일을 병렬로 연결하며 읽음은 \\(\\text{Re}\\{\\mathbf V\\mathbf I^*\\}\\)이다.",
    "chapters": [
     "ac-power#metering"
    ]
   },
   {
    "ko": "전력량",
    "en": "electric energy",
    "abbr": "",
    "def": "일정 시간 동안 소비한 에너지 \\(W = \\int p\\,dt\\). 전기 요금은 kWh(\\(= 3.6\\) MJ) 단위의 전력량으로 매긴다.",
    "chapters": [
     "ac-power#metering"
    ]
   },
   {
    "ko": "전류",
    "en": "electric current",
    "abbr": "",
    "def": "어떤 단면을 지나는 전하의 시간 변화율 \\(i = dq/dt\\). 단위는 암페어(A = C/s).",
    "chapters": [
     "circuit-variables#current"
    ]
   },
   {
    "ko": "전류 밀도",
    "en": "current density",
    "abbr": "",
    "def": "단위 단면적당 흐르는 전류 \\(J = I/A\\). 단위 A/m²(흔히 A/mm², MA/cm²).",
    "chapters": [
     "circuit-variables#current"
    ]
   },
   {
    "ko": "전류 분배 법칙",
    "en": "current-division principle",
    "abbr": "",
    "def": "병렬 가지로 흐르는 전류는 컨덕턴스에 비례해 나뉜다는 관계. 두 가지라면 다른 쪽 저항에 비례한다.",
    "chapters": [
     "resistive-circuits#dividers"
    ]
   },
   {
    "ko": "전류 연속성",
    "en": "continuity of inductor current",
    "abbr": "",
    "def": "유한한 전압으로는 인덕터 전류가 순간적으로 바뀔 수 없다는 성질. \\(i_L(0^+) = i_L(0^-)\\).",
    "chapters": [
     "capacitors-inductors#inductor"
    ]
   },
   {
    "ko": "전류 이득 차단 주파수",
    "en": "unity current-gain frequency",
    "abbr": "",
    "def": "출력을 단락했을 때 트랜지스터의 전류 이득 \\(|h_{21}|\\)이 1로 떨어지는 진동수 \\(f_T\\). 단순 모형에서 \\(f_T \\approx g_m/2\\pi(C_{gs} + C_{gd})\\).",
    "chapters": [
     "two-port#y-params"
    ]
   },
   {
    "ko": "전류 제어 전류원",
    "en": "current-controlled current source, CCCS",
    "abbr": "",
    "def": "출력 전류가 다른 곳의 전류에 비례하는 종속 전원 \\(i = \\beta i_x\\). \\(\\beta\\)는 전류 이득(A/A).",
    "chapters": [
     "circuit-variables#sources"
    ]
   },
   {
    "ko": "전류 제어 전압원",
    "en": "current-controlled voltage source, CCVS",
    "abbr": "",
    "def": "출력 전압이 다른 곳의 전류에 비례하는 종속 전원 \\(v = r i_x\\). \\(r\\)은 전달 저항(Ω).",
    "chapters": [
     "circuit-variables#sources"
    ]
   },
   {
    "ko": "전류 코일",
    "en": "current coil",
    "abbr": "",
    "def": "전력계에서 부하와 직렬로 넣어 부하 전류를 흘리는 굵고 감은 수가 적은 코일.",
    "chapters": [
     "ac-power#metering"
    ]
   },
   {
    "ko": "전류 확대",
    "en": "current magnification",
    "abbr": "",
    "def": "병렬 공진에서 인덕터·커패시터 전류가 전원 전류의 \\(Q\\)배가 되는 현상.",
    "chapters": [
     "frequency-response#parallel-res"
    ]
   },
   {
    "ko": "전류–전압 특성",
    "en": "current–voltage characteristic",
    "abbr": "",
    "def": "두 단자 소자가 허용하는 \\((v, i)\\) 쌍을 \\(i\\)–\\(v\\) 평면에 그린 곡선. 소자의 성질을 모두 담는다.",
    "chapters": [
     "circuit-variables#sources"
    ]
   },
   {
    "ko": "전류계",
    "en": "ammeter",
    "abbr": "",
    "def": "가지를 흐르는 전류를 재는 계기. 직렬로 끼워 넣으며 내부 저항이 작을수록 좋다.",
    "chapters": [
     "resistive-circuits#meters"
    ]
   },
   {
    "ko": "전송 파라미터",
    "en": "transmission parameters",
    "abbr": "",
    "def": "입력 쪽 \\((\\mathbf V_1, \\mathbf I_1)\\)을 출력 쪽 \\((\\mathbf V_2, -\\mathbf I_2)\\)로 나타내는 계수 A, B, C, D. 종속 연결에서 행렬을 곱하기만 하면 된다.",
    "chapters": [
     "two-port#abcd"
    ]
   },
   {
    "ko": "전압",
    "en": "voltage",
    "abbr": "",
    "def": "단위 전하를 한 점에서 다른 점으로 옮기는 데 드는 에너지, 곧 두 점의 전위차 \\(v_{ab} = v_a - v_b = dw/dq\\). 단위는 볼트(V = J/C).",
    "chapters": [
     "circuit-variables#voltage"
    ]
   },
   {
    "ko": "전압 분배 법칙",
    "en": "voltage-division principle",
    "abbr": "",
    "def": "직렬 저항들에 걸리는 전압은 저항값에 비례해 나뉜다는 관계. v_k = v·R_k/ΣR.",
    "chapters": [
     "resistive-circuits#dividers"
    ]
   },
   {
    "ko": "전압 연속성",
    "en": "continuity of capacitor voltage",
    "abbr": "",
    "def": "유한한 전류로는 커패시터 전압이 순간적으로 바뀔 수 없다는 성질. \\(v_C(0^+) = v_C(0^-)\\).",
    "chapters": [
     "capacitors-inductors#capacitor"
    ]
   },
   {
    "ko": "전압 제어 전류원",
    "en": "voltage-controlled current source, VCCS",
    "abbr": "",
    "def": "출력 전류가 다른 곳의 전압에 비례하는 종속 전원 \\(i = g v_x\\). \\(g\\)는 전달 컨덕턴스(S)로, MOSFET 소신호 모형의 \\(g_m\\)이 대표적이다.",
    "chapters": [
     "circuit-variables#sources"
    ]
   },
   {
    "ko": "전압 제어 전압원",
    "en": "voltage-controlled voltage source, VCVS",
    "abbr": "",
    "def": "출력 전압이 다른 곳의 전압에 비례하는 종속 전원 \\(v = \\mu v_x\\). \\(\\mu\\)는 전압 이득(V/V).",
    "chapters": [
     "circuit-variables#sources"
    ]
   },
   {
    "ko": "전압 코일",
    "en": "potential coil",
    "abbr": "",
    "def": "전력계에서 부하와 병렬로 걸어 부하 전압에 비례하는 작은 전류를 흘리는 가늘고 감은 수가 많은 코일.",
    "chapters": [
     "ac-power#metering"
    ]
   },
   {
    "ko": "전압 폴로어",
    "en": "voltage follower",
    "abbr": "",
    "def": "출력을 반전 입력에 바로 이은 이득 1의 비반전 증폭기. \\(v_o = v_{in}\\)이고 입력 저항은 무한대, 출력 저항은 0이다.",
    "chapters": [
     "op-amps#basic-amps"
    ]
   },
   {
    "ko": "전압 확대",
    "en": "voltage magnification",
    "abbr": "",
    "def": "직렬 공진에서 인덕터·커패시터 전압이 전원 전압의 \\(Q\\)배가 되는 현상.",
    "chapters": [
     "frequency-response#series-res"
    ]
   },
   {
    "ko": "전압–초 균형",
    "en": "volt-second balance",
    "abbr": "",
    "def": "주기 정상 상태에서 인덕터 전압의 한 주기 적분이 0이라는 규칙 \\(\\int_0^T v_L\\,dt = 0\\). 스위칭 전원의 출력 전압을 구할 때 쓴다.",
    "chapters": [
     "capacitors-inductors#inductor"
    ]
   },
   {
    "ko": "전압계",
    "en": "voltmeter",
    "abbr": "",
    "def": "두 점 사이의 전압을 재는 계기. 병렬로 연결하며 입력 저항이 클수록 회로를 덜 건드린다.",
    "chapters": [
     "resistive-circuits#meters"
    ]
   },
   {
    "ko": "전역 통과 회로",
    "en": "all-pass circuit",
    "abbr": "",
    "def": "모든 진동수에서 이득 크기가 1이고 위상만 바뀌는 회로. 1차 회로의 전달 함수는 \\((1 - j\\omega RC)/(1 + j\\omega RC)\\), 위상 \\(-2\\arctan\\omega RC\\).",
    "chapters": [
     "ac-analysis#ac-opamp"
    ]
   },
   {
    "ko": "전원 변환",
    "en": "source transformation",
    "abbr": "",
    "def": "전압원 \\(v_s\\)와 직렬 저항 \\(R\\)을 전류원 \\(i_s = v_s/R\\)와 병렬 저항 \\(R\\)로(또는 그 반대로) 바꾸는 것. 단자에서 본 전압·전류는 같지만 내부 저항이 쓰는 전력은 다르다.",
    "chapters": [
     "circuit-theorems#source-transform"
    ]
   },
   {
    "ko": "전원 분배망",
    "en": "power delivery network, PDN",
    "abbr": "",
    "def": "전압 조정기에서 보드 전원면, 패키지, 범프·본드 와이어를 거쳐 다이의 트랜지스터까지 전원을 전달하는 경로 전체. 인덕턴스와 디커플링 커패시턴스가 2차 회로를 이룬다.",
    "chapters": [
     "second-order#ringing"
    ]
   },
   {
    "ko": "전원 처짐",
    "en": "supply droop",
    "abbr": "",
    "def": "부하 전류가 갑자기 늘 때 전원 경로의 인덕턴스 때문에 다이 전원 전압이 순간적으로 내려가는 현상. 크기는 대략 \\(\\Delta I\\sqrt{L/C}\\)이다.",
    "chapters": [
     "second-order#ringing"
    ]
   },
   {
    "ko": "전원망",
    "en": "power delivery network, PDN",
    "abbr": "",
    "def": "칩 위층 금속을 격자로 엮어 패드의 전원 전압을 모든 셀에 나르는 배선망(PDN). 해석하면 큰 희소 마디 방정식이 된다.",
    "chapters": [
     "analysis-methods#mna"
    ]
   },
   {
    "ko": "전위차계",
    "en": "potentiometer",
    "abbr": "",
    "def": "저항체 위를 미끄러지는 와이퍼로 분압비를 연속으로 바꾸는 3단자 가변 저항.",
    "chapters": [
     "resistive-circuits#dividers"
    ]
   },
   {
    "ko": "전자식 전력량계",
    "en": "electronic watt-hour meter",
    "abbr": "",
    "def": "전압과 전류를 빠르게 표본화해 곱을 평균하고 누적하는 계량기. 정현파가 아닌 전류에서도 참 평균 전력을 잰다.",
    "chapters": [
     "ac-power#metering"
    ]
   },
   {
    "ko": "전파 지연",
    "en": "propagation delay",
    "abbr": "",
    "def": "입력이 50 %를 지난 때부터 출력이 50 %를 지날 때까지의 시간. 1차 응답에서는 \\(0.69\\tau\\).",
    "chapters": [
     "first-order#switching-pulses"
    ]
   },
   {
    "ko": "전하",
    "en": "electric charge",
    "abbr": "",
    "def": "전기 현상의 근원이 되는 보존량. 단위는 쿨롬(C), 전자 하나의 전하는 \\(-1.602\\times10^{-19}\\) C이다.",
    "chapters": [
     "circuit-variables#current"
    ]
   },
   {
    "ko": "전하 나눔",
    "en": "charge sharing",
    "abbr": "",
    "def": "충전된 커패시터를 다른 커패시터에 연결해 전하가 나뉘고 전압이 같아지는 현상. 처음 에너지의 \\(C_2/(C_1 + C_2)\\)가 저항에서 사라진다.",
    "chapters": [
     "capacitors-inductors#energy"
    ]
   },
   {
    "ko": "절연 변압기",
    "en": "isolation transformer",
    "abbr": "",
    "def": "권선비가 1 : 1이고 전압 변환보다 두 회로를 전기적으로 분리하려고 쓰는 변압기.",
    "chapters": [
     "magnetic-coupling#ideal-xfmr"
    ]
   },
   {
    "ko": "점 규약",
    "en": "dot convention",
    "abbr": "",
    "def": "결합 코일의 감는 방향을 점으로 표시하는 약속. 전류가 한 코일의 점으로 들어가면 다른 코일의 점 단자가 상호 유도 전압의 + 쪽이다.",
    "chapters": [
     "magnetic-coupling#mutual"
    ]
   },
   {
    "ko": "접지",
    "en": "ground",
    "abbr": "",
    "def": "마디 전압의 기준(0 V)으로 정한 마디. ⏚ 기호로 표시하며 실제 땅과 이어질 필요는 없다.",
    "chapters": [
     "circuit-variables#voltage"
    ]
   },
   {
    "ko": "접지 루프",
    "en": "ground loop",
    "abbr": "",
    "def": "두 장비의 접지가 여러 경로로 이어져 생기는 고리. 고리를 지나는 자속이나 접지 전위차로 원치 않는 전류와 잡음이 생긴다.",
    "chapters": [
     "magnetic-coupling#matching"
    ]
   },
   {
    "ko": "접지 바운스",
    "en": "ground bounce",
    "abbr": "",
    "def": "여러 출력이 동시에 바뀔 때 공통 접지 경로의 인덕턴스에 걸리는 \\(L\\,di/dt\\) 때문에 칩 안 접지 전위가 보드 접지에 대해 튀어 오르는 현상.",
    "chapters": [
     "second-order#ringing"
    ]
   },
   {
    "ko": "접촉 저항",
    "en": "contact resistance",
    "abbr": "",
    "def": "탐침이나 단자가 시료와 맞닿는 계면에 생기는 저항. 작은 저항을 잴 때 큰 오차가 된다.",
    "chapters": [
     "resistive-circuits#meters"
    ]
   },
   {
    "ko": "접합 전압 제한",
    "en": "junction voltage limiting (pnjlim)",
    "abbr": "",
    "def": "뉴턴 반복에서 다이오드 접합 전압의 갱신량이 \\(2V_T\\)보다 크면 로그로 줄이는 장치(pnjlim). 지수 함수의 넘침과 느린 수렴을 막는다.",
    "chapters": [
     "circuit-simulation#newton"
    ]
   },
   {
    "ko": "정격 전력",
    "en": "power rating",
    "abbr": "",
    "def": "부품이 과열 없이 계속 견딜 수 있는 최대 소비 전력. 저항기는 1/16 W부터 수 W까지 다양하다.",
    "chapters": [
     "circuit-variables#resistance"
    ]
   },
   {
    "ko": "정격 전압",
    "en": "rated voltage",
    "abbr": "",
    "def": "부품이 정해진 온도 범위에서 계속 견딜 수 있도록 제조사가 보증하는 최대 직류(또는 교류 실횻값) 전압. 커패시터에는 1H(50 V)처럼 코드로 찍히기도 한다.",
    "chapters": [
     "formulas-data#codes"
    ]
   },
   {
    "ko": "정상 상태 응답",
    "en": "steady-state response",
    "abbr": "",
    "def": "과도 성분이 사라진 뒤 남는 응답. 직류 입력이면 커패시터는 개방, 인덕터는 단락으로 보고 구한다.",
    "chapters": [
     "first-order#step-response"
    ]
   },
   {
    "ko": "정전 용량",
    "en": "capacitance",
    "abbr": "",
    "def": "도체에 담긴 전하와 두 도체 사이 전압의 비 \\(C = q/v\\). 평행판에서는 \\(C = \\varepsilon A/d\\)로 구조에서 정해진다.",
    "chapters": [
     "capacitors-inductors#capacitor"
    ]
   },
   {
    "ko": "정착 시간",
    "en": "settling time",
    "abbr": "",
    "def": "응답이 최종값의 ±2%(또는 ±5%) 띠 안에 들어와 다시 나가지 않게 되는 시간. 부족 감쇠에서 대략 \\(t_s \\approx 4/\\alpha\\)이다.",
    "chapters": [
     "second-order#step"
    ]
   },
   {
    "ko": "정현파",
    "en": "sinusoid",
    "abbr": "",
    "def": "\\(v(t) = V_m\\cos(\\omega t + \\phi)\\)처럼 사인·코사인 꼴로 시간에 따라 바뀌는 신호. 진폭, 각진동수, 위상 세 값으로 정해진다.",
    "chapters": [
     "phasors#sinusoids"
    ]
   },
   {
    "ko": "정현파 정상 상태",
    "en": "sinusoidal steady state",
    "abbr": "",
    "def": "정현파 전원으로 구동되는 선형 회로에서 과도 응답이 사라진 뒤의 상태. 모든 전압·전류가 전원과 같은 진동수의 정현파가 된다.",
    "chapters": [
     "phasors#sinusoids"
    ]
   },
   {
    "ko": "제어 변수",
    "en": "controlling variable",
    "abbr": "",
    "def": "종속 전원의 값을 정하는 회로 안의 전압이나 전류(\\(v_x\\), \\(i_x\\)). 마디·메시 해석에서는 미지수로 표현해 대입한다.",
    "chapters": [
     "analysis-methods#dependent"
    ]
   },
   {
    "ko": "종단된 2포트",
    "en": "terminated two-port",
    "abbr": "",
    "def": "입력에 내부 임피던스 \\(Z_s\\)를 가진 전원, 출력에 부하 \\(Z_L\\)를 단 2포트. 입력·출력 임피던스와 전압·전류 이득으로 기술한다.",
    "chapters": [
     "two-port#connect"
    ]
   },
   {
    "ko": "종속 연결",
    "en": "cascade connection",
    "abbr": "",
    "def": "앞 단의 출력 포트를 뒤 단의 입력 포트에 이은 연결. 전체 ABCD 행렬은 각 단 ABCD 행렬의 곱 \\(\\mathbf T = \\mathbf T_a\\mathbf T_b\\)다.",
    "chapters": [
     "two-port#connect"
    ]
   },
   {
    "ko": "종속 전원",
    "en": "dependent source",
    "abbr": "",
    "def": "출력 전압이나 전류가 회로 다른 곳의 전압·전류에 비례하는 전원. VCVS, CCVS, VCCS, CCCS의 네 가지가 있다.",
    "chapters": [
     "circuit-variables#sources"
    ]
   },
   {
    "ko": "주극 보상",
    "en": "dominant-pole compensation",
    "abbr": "",
    "def": "연산 증폭기 안에 아주 낮은 주파수의 극 하나를 일부러 만들어, 다른 극에 닿기 전에 루프 이득이 1 아래로 떨어지게 하는 보상.",
    "chapters": [
     "s-domain#feedback"
    ]
   },
   {
    "ko": "주기",
    "en": "period",
    "abbr": "",
    "def": "정현파가 한 번 되풀이되는 시간 \\(T = 1/f = 2\\pi/\\omega\\).",
    "chapters": [
     "phasors#sinusoids"
    ]
   },
   {
    "ko": "주기 정상 상태",
    "en": "periodic steady state",
    "abbr": "",
    "def": "주기 입력을 오래 넣은 뒤 응답이 매 주기 같은 모양을 되풀이하는 상태. RC 회로에서는 \\(V_H = V(1 - e^{-T_1/\\tau})/(1 - e^{-T/\\tau})\\), \\(V_L = V_He^{-T_2/\\tau}\\).",
    "chapters": [
     "first-order#switching-pulses"
    ]
   },
   {
    "ko": "주파수 미분 성질",
    "en": "frequency-differentiation property",
    "abbr": "",
    "def": "\\(\\mathcal{L}\\{tf(t)\\} = -dF/ds\\). 시간 \\(t\\)를 곱하면 \\(s\\)에 대한 미분이 되며, 중복 극의 \\(te^{-at}\\) 항이 여기서 나온다.",
    "chapters": [
     "laplace#properties"
    ]
   },
   {
    "ko": "주파수 응답",
    "en": "frequency response",
    "abbr": "",
    "def": "정현파 입력의 진동수를 바꿔 가며 본 회로의 정상 상태 응답. 전달 함수의 크기와 위상을 진동수의 함수로 나타낸다.",
    "chapters": [
     "frequency-response"
    ]
   },
   {
    "ko": "줄 열",
    "en": "Joule heating",
    "abbr": "",
    "def": "저항이 흡수한 전기 에너지가 열로 바뀌는 것. 발열률은 \\(p = i^2R = v^2/R\\).",
    "chapters": [
     "circuit-variables#resistance"
    ]
   },
   {
    "ko": "중복 극",
    "en": "repeated (multiple) pole",
    "abbr": "",
    "def": "분모에 \\((s - p)^m\\) (\\(m \\ge 2\\))으로 여러 번 나타나는 극. 시간 응답에 \\(te^{pt}\\), \\(t^2e^{pt}\\) 같은 항이 생긴다.",
    "chapters": [
     "laplace#inverse"
    ]
   },
   {
    "ko": "중성선",
    "en": "neutral conductor",
    "abbr": "",
    "def": "전원의 중성점 \\(n\\)과 부하의 중성점 \\(N\\)을 잇는 도체. 불평형일 때 귀환 전류를 흘려 상전압을 붙잡아 둔다.",
    "chapters": [
     "three-phase#wye"
    ]
   },
   {
    "ko": "중성점",
    "en": "neutral point",
    "abbr": "",
    "def": "Y 결선에서 세 상이 한데 묶인 공통 마디. 전원 쪽은 \\(n\\), 부하 쪽은 \\(N\\)으로 적는다.",
    "chapters": [
     "three-phase#balanced"
    ]
   },
   {
    "ko": "중성점 이동",
    "en": "neutral shift",
    "abbr": "",
    "def": "중성선이 없는 불평형 Y 부하에서 부하 중성점 \\(N\\)의 전위가 전원 중성점 \\(n\\)에서 벗어나는 현상. 일부 상에 과전압이 걸린다.",
    "chapters": [
     "three-phase#unbalanced"
    ]
   },
   {
    "ko": "중첩의 원리",
    "en": "superposition principle",
    "abbr": "",
    "def": "독립 전원이 여럿인 선형 회로의 전압·전류는 각 독립 전원만 켜고 나머지를 끈(전압원은 단락, 전류원은 개방) 응답의 합이라는 원리. 진동수가 다른 전원은 따로 풀어 시간 영역에서 더하며, 전력은 중첩되지 않는다.",
    "chapters": [
     "circuit-theorems#linearity"
    ]
   },
   {
    "ko": "증폭 인자",
    "en": "amplification factor",
    "abbr": "",
    "def": "시험 방정식 \\(x' = \\lambda x\\)에 적분법을 쓰면 한 걸음마다 \\(x_{n+1} = R(z)x_n\\), \\(z = h\\lambda\\)가 된다. 이 \\(R(z)\\)이며, \\(|R| \\le 1\\)이어야 안정하다.",
    "chapters": [
     "circuit-simulation#transient"
    ]
   },
   {
    "ko": "지수 차수",
    "en": "exponential order",
    "abbr": "",
    "def": "어떤 \\(M\\), \\(\\sigma_0\\)에 대해 \\(|f(t)| \\le Me^{\\sigma_0 t}\\)인 함수. 지수보다 빨리 자라지 않으므로 라플라스 변환이 존재한다.",
    "chapters": [
     "laplace#definition"
    ]
   },
   {
    "ko": "지수 푸리에 급수",
    "en": "exponential Fourier series",
    "abbr": "",
    "def": "복소 푸리에 급수의 다른 이름. 실수 신호에서는 \\(c_{-n} = c_n^*\\), \\(|c_n| = A_n/2\\)다.",
    "chapters": [
     "fourier#complex"
    ]
   },
   {
    "ko": "지수형",
    "en": "exponential form",
    "abbr": "",
    "def": "오일러 공식을 써서 복소수를 \\(z = re^{j\\phi}\\)로 쓰는 꼴. 극형식과 같은 내용이다.",
    "chapters": [
     "phasors#complex"
    ]
   },
   {
    "ko": "직각형",
    "en": "rectangular form",
    "abbr": "",
    "def": "복소수를 실수부와 허수부로 쓰는 꼴 \\(z = x + jy\\). 덧셈·뺄셈에 편하다.",
    "chapters": [
     "phasors#complex"
    ]
   },
   {
    "ko": "직교성",
    "en": "orthogonality",
    "abbr": "",
    "def": "서로 다른 고조파의 곱을 한 주기 적분하면 0이 되는 성질. 이 덕분에 각 계수를 따로따로 구할 수 있다.",
    "chapters": [
     "fourier#series"
    ]
   },
   {
    "ko": "직렬",
    "en": "series",
    "abbr": "",
    "def": "두 소자가 다른 가지 없이 한 마디만을 공유해 같은 전류가 흐르는 연결.",
    "chapters": [
     "resistive-circuits#topology"
    ]
   },
   {
    "ko": "직렬 연결",
    "en": "series connection",
    "abbr": "",
    "def": "두 2포트의 입력끼리, 출력끼리 직렬로 이은 연결. 포트 전류가 같고 전압이 더해지므로 z 행렬이 더해진다.",
    "chapters": [
     "two-port#connect"
    ]
   },
   {
    "ko": "직렬–직렬 보상",
    "en": "series–series compensation",
    "abbr": "",
    "def": "무선 전력 전송에서 송·수신 코일 각각에 직렬 커패시터를 달아 같은 진동수에서 공진시키는 방식. 공진에서 반사 임피던스가 순저항 \\((\\omega_0M)^2/R_{22}\\)이 된다.",
    "chapters": [
     "magnetic-coupling#linear-xfmr"
    ]
   },
   {
    "ko": "직류",
    "en": "direct current, dc",
    "abbr": "",
    "def": "크기와 방향이 시간에 따라 변하지 않는 전류나 전압. 대문자 \\(I, V\\)로 쓴다.",
    "chapters": [
     "circuit-variables#current"
    ]
   },
   {
    "ko": "직류 바이어스 특성",
    "en": "DC bias characteristic",
    "abbr": "",
    "def": "등급 II 세라믹 커패시터에 직류 전압을 걸면 실제 용량이 줄어드는 현상. 작은 크기에 높은 용량을 넣은 부품일수록 심해 정격 전압 근처에서 표시값의 절반 아래로 떨어지기도 한다.",
    "chapters": [
     "formulas-data#codes"
    ]
   },
   {
    "ko": "직류 성분",
    "en": "dc component",
    "abbr": "",
    "def": "푸리에 급수의 상수항 \\(a_0 = \\frac{1}{T}\\int_0^T f\\,dt\\), 곧 한 주기 평균값.",
    "chapters": [
     "fourier#series"
    ]
   },
   {
    "ko": "직류 저항",
    "en": "dc resistance, DCR",
    "abbr": "",
    "def": "인덕터 도선의 저항. 인덕터 모형에서 이상 \\(L\\)에 직렬로 붙으며 직류 전력 손실 \\(I^2R\\)을 만든다.",
    "chapters": [
     "capacitors-inductors#real-components"
    ]
   },
   {
    "ko": "직류 정상 상태",
    "en": "dc steady state",
    "abbr": "",
    "def": "모든 전압과 전류가 일정해진 상태. 커패시터는 개방, 인덕터는 단락으로 보고 저항 회로처럼 푼다.",
    "chapters": [
     "capacitors-inductors#energy"
    ]
   },
   {
    "ko": "진동수 스케일링",
    "en": "frequency scaling",
    "abbr": "",
    "def": "응답을 진동수 축에서 \\(K_f\\)배 옮기는 것: \\(R\\) 그대로, \\(L \\to L/K_f\\), \\(C \\to C/K_f\\). 곡선 모양은 그대로다.",
    "chapters": [
     "frequency-response#scaling"
    ]
   },
   {
    "ko": "진유리 함수",
    "en": "strictly proper rational function",
    "abbr": "",
    "def": "분자의 차수가 분모의 차수보다 낮은 유리 함수. 부분 분수 전개를 바로 할 수 있다.",
    "chapters": [
     "laplace#inverse"
    ]
   },
   {
    "ko": "진폭",
    "en": "amplitude",
    "abbr": "",
    "def": "정현파가 0에서 벗어나는 최댓값 \\(V_m\\). 봉우리 값(peak value)이라고도 한다.",
    "chapters": [
     "phasors#sinusoids"
    ]
   },
   {
    "ko": "진폭 스펙트럼",
    "en": "amplitude spectrum",
    "abbr": "",
    "def": "고조파 차수(진동수)에 대해 진폭 \\(A_n\\) 또는 \\(|c_n|\\)을 막대로 그린 그림.",
    "chapters": [
     "fourier#spectrum"
    ]
   },
   {
    "ko": "진폭–위상 꼴",
    "en": "amplitude-phase form",
    "abbr": "",
    "def": "푸리에 급수를 \\(a_0 + \\sum A_n\\cos(n\\omega_0 t + \\phi_n)\\)로 쓴 것. \\(A_n = \\sqrt{a_n^2 + b_n^2}\\), \\(A_n\\angle\\phi_n = a_n - jb_n\\).",
    "chapters": [
     "fourier#spectrum"
    ]
   },
   {
    "ko": "집중 소자 가정",
    "en": "lumped-element assumption",
    "abbr": "",
    "def": "회로 크기 \\(d\\)가 신호 파장 \\(\\lambda\\)보다 충분히 작아(대략 \\(d \\lesssim \\lambda/10\\)) 신호가 회로 전체에 사실상 동시에 퍼진다고 보는 가정. 소자의 성질이 한 점에 모여 있다고 본다.",
    "chapters": [
     "circuit-variables#lumped"
    ]
   },
   {
    "ko": "차단 주파수",
    "en": "cutoff frequency",
    "abbr": "",
    "def": "크기 응답이 통과 대역 값의 \\(1/\\sqrt2\\)(−3 dB)가 되는 진동수. 1차 RC 회로에서는 \\(f_c = 1/2\\pi RC\\).",
    "chapters": [
     "frequency-response#transfer"
    ]
   },
   {
    "ko": "차동 모드 전압",
    "en": "differential-mode voltage",
    "abbr": "",
    "def": "두 입력 전압의 차 \\(v_{dm} = v_2 - v_1\\). 센서 신호는 대개 이 성분에 실린다.",
    "chapters": [
     "op-amps#sum-diff"
    ]
   },
   {
    "ko": "차동 증폭기",
    "en": "difference amplifier",
    "abbr": "",
    "def": "두 입력의 차를 증폭하는 연산 증폭기 회로. \\(R_4/R_3 = R_2/R_1\\)이면 \\(v_o = (R_2/R_1)(v_2 - v_1)\\)이다.",
    "chapters": [
     "op-amps#sum-diff"
    ]
   },
   {
    "ko": "참 실횻값 계기",
    "en": "true-RMS meter",
    "abbr": "",
    "def": "파형과 무관하게 제곱 평균의 제곱근을 계산해 실횻값을 보이는 계기. 평균값 응답형 계기는 정현파가 아니면 틀린 값을 보인다.",
    "chapters": [
     "ac-power#average"
    ]
   },
   {
    "ko": "참 역률",
    "en": "true power factor",
    "abbr": "",
    "def": "파형과 무관하게 정의한 역률 \\(P/(V_{\\text{rms}}I_{\\text{rms}})\\). 변위 역률과 왜형률의 곱이다.",
    "chapters": [
     "ac-power#metering"
    ]
   },
   {
    "ko": "창 함수",
    "en": "window function",
    "abbr": "",
    "def": "누설을 줄이려고 기록 양끝을 부드럽게 0으로 줄이는 가중 함수(예: 해닝 창). 바닥은 낮아지지만 선은 넓어진다.",
    "chapters": [
     "fourier#transform"
    ]
   },
   {
    "ko": "채움",
    "en": "fill-in",
    "abbr": "",
    "def": "가우스 소거(LU 분해) 중에 0이던 칸이 0이 아니게 되는 것. 그래프로는 소거하는 마디의 이웃들이 서로 이어지는 것이다.",
    "chapters": [
     "circuit-simulation#sparse"
    ]
   },
   {
    "ko": "채터링",
    "en": "chattering",
    "abbr": "",
    "def": "입력이 문턱 근처를 천천히 지날 때 잡음 때문에 비교기 출력이 여러 번 뒤집히는 현상.",
    "chapters": [
     "op-amps#comparator"
    ]
   },
   {
    "ko": "척도 변경 성질",
    "en": "time-scaling property",
    "abbr": "",
    "def": "\\(\\mathcal{L}\\{f(at)\\} = \\frac{1}{a}F(s/a)\\) (\\(a \\gt 0\\)). 시간을 압축하면 \\(s\\) 영역은 늘어난다.",
    "chapters": [
     "laplace#properties"
    ]
   },
   {
    "ko": "철손",
    "en": "core loss",
    "abbr": "",
    "def": "철심의 히스테리시스와 와전류로 생기는 손실. 등가 회로에서 병렬 저항 \\(R_c\\)로 나타낸다.",
    "chapters": [
     "magnetic-coupling#real-xfmr"
    ]
   },
   {
    "ko": "첨가 행렬",
    "en": "augmented matrix",
    "abbr": "",
    "def": "계수 행렬 오른쪽에 우변 벡터를 붙인 행렬 \\([\\mathbf A\\,|\\,\\mathbf b]\\). 가우스 소거는 이 행렬에 행 연산을 한다.",
    "chapters": [
     "analysis-methods#mna"
    ]
   },
   {
    "ko": "첨두 시간",
    "en": "peak time",
    "abbr": "",
    "def": "부족 감쇠 계단 응답이 첫 최댓값에 이르는 시간 \\(t_p = \\pi/\\omega_d\\).",
    "chapters": [
     "second-order#step"
    ]
   },
   {
    "ko": "초기 조건",
    "en": "initial condition",
    "abbr": "",
    "def": "미분 방정식의 해를 정하는 \\(t = 0^+\\)의 값. 2차 회로에는 \\(x(0^+)\\)와 \\(dx/dt(0^+)\\) 두 개가 필요하며, \\(v_C\\)와 \\(i_L\\)이 연속이라는 사실에서 구한다.",
    "chapters": [
     "second-order#init"
    ]
   },
   {
    "ko": "초기 조건 전원",
    "en": "initial-condition source",
    "abbr": "",
    "def": "s 영역 모형에서 \\(0^-\\)의 저장 에너지를 대신하는 전원. 인덕터는 직렬 전압원 \\(Li_L(0^-)\\) 또는 병렬 전류원 \\(i_L(0^-)/s\\), 커패시터는 직렬 전압원 \\(v_C(0^-)/s\\) 또는 병렬 전류원 \\(Cv_C(0^-)\\)이다.",
    "chapters": [
     "s-domain#models"
    ]
   },
   {
    "ko": "초기값",
    "en": "initial value",
    "abbr": "",
    "def": "스위칭 직후 \\(t = 0^+\\)의 값 \\(x(0^+)\\). 커패시터 전압과 인덕터 전류의 연속성으로 구한다.",
    "chapters": [
     "first-order#step-response"
    ]
   },
   {
    "ko": "초기값 정리",
    "en": "initial-value theorem",
    "abbr": "",
    "def": "\\(f(0^+) = \\lim_{s \\to \\infty} sF(s)\\). \\(F(s)\\)가 진유리 함수일 때 역변환 없이 \\(t = 0^+\\)의 값을 준다.",
    "chapters": [
     "laplace#limits"
    ]
   },
   {
    "ko": "초마디",
    "en": "supernode",
    "abbr": "",
    "def": "떠 있는 전압원과 그 두 끝 마디를 둘러싼 닫힌 면. 이 면에 KCL을 쓰면 전압원 전류가 나타나지 않으며, 구속식 \\(v_a - v_b = V_s\\)를 더해 푼다.",
    "chapters": [
     "analysis-methods#supernode"
    ]
   },
   {
    "ko": "초메시",
    "en": "supermesh",
    "abbr": "",
    "def": "두 메시가 공유하는 전류원 가지를 빼고 두 메시를 합친 큰 고리. 이 고리의 KVL에 구속식(메시 전류의 차 = 전류원 전류)을 더해 푼다.",
    "chapters": [
     "analysis-methods#supermesh"
    ]
   },
   {
    "ko": "최대 수요 전력",
    "en": "maximum demand",
    "abbr": "",
    "def": "일정 기간 동안 15분 평균 전력의 최댓값(kW). 산업용 기본요금의 기준이 된다.",
    "chapters": [
     "ac-power#metering"
    ]
   },
   {
    "ko": "최대 전력 전달",
    "en": "maximum power transfer",
    "abbr": "",
    "def": "테브난 등가가 \\(V_{th}\\), \\(R_{th}\\)인 회로에서 부하가 받는 전력은 \\(R_L = R_{th}\\)일 때 최대 \\(P_{max} = V_{th}^2/(4R_{th})\\)라는 정리. 이때 효율은 50 %이다.",
    "chapters": [
     "circuit-theorems#max-power"
    ]
   },
   {
    "ko": "최대 평탄",
    "en": "maximally flat",
    "abbr": "",
    "def": "\\(|\\mathbf H|^2\\)의 도함수가 \\(\\omega = 0\\)에서 가능한 한 높은 차수까지 0인 성질. 통과 대역에 봉우리나 물결이 없다.",
    "chapters": [
     "frequency-response#active"
    ]
   },
   {
    "ko": "최소 차수 순서",
    "en": "minimum degree ordering",
    "abbr": "",
    "def": "남은 그래프에서 이웃이 가장 적은 마디부터 소거하도록 순서를 정해 채움을 줄이는 방법.",
    "chapters": [
     "circuit-simulation#sparse"
    ]
   },
   {
    "ko": "최종값",
    "en": "final value",
    "abbr": "",
    "def": "충분히 오래 지난 뒤의 값 \\(x(\\infty)\\). 직류 정상 상태 회로에서 구한다.",
    "chapters": [
     "first-order#step-response"
    ]
   },
   {
    "ko": "최종값 정리",
    "en": "final-value theorem",
    "abbr": "",
    "def": "\\(f(\\infty) = \\lim_{s \\to 0} sF(s)\\). \\(sF(s)\\)의 극이 모두 왼쪽 반평면에 있을 때만 성립한다.",
    "chapters": [
     "laplace#limits"
    ]
   },
   {
    "ko": "축약 결합 행렬",
    "en": "reduced incidence matrix",
    "abbr": "",
    "def": "결합 행렬에서 기준(접지) 마디의 행을 지운 것 \\(\\mathbf A\\). KCL은 \\(\\mathbf A\\mathbf i = \\mathbf 0\\), KVL은 \\(\\mathbf v_b = \\mathbf A^{\\mathsf T}\\mathbf v\\)이고 마디 컨덕턴스 행렬은 \\(\\mathbf G = \\mathbf A\\mathbf Y\\mathbf A^{\\mathsf T}\\)다.",
    "chapters": [
     "circuit-simulation#netlist"
    ]
   },
   {
    "ko": "출력 임피던스",
    "en": "output impedance",
    "abbr": "",
    "def": "입력 전원을 끄고(내부 임피던스 \\(Z_s\\)만 남기고) 출력 포트에서 본 임피던스. 예: \\(Z_{out} = z_{22} - z_{12}z_{21}/(z_{11} + Z_s)\\).",
    "chapters": [
     "two-port#connect"
    ]
   },
   {
    "ko": "출력 저항",
    "en": "output resistance",
    "abbr": "",
    "def": "회로의 출력 단자에서 본 테브난 저항. 부하 전류가 \\(\\Delta i\\) 바뀔 때 출력 전압이 \\(R_{out}\\Delta i\\)만큼 처진다.",
    "chapters": [
     "circuit-theorems#thevenin"
    ]
   },
   {
    "ko": "커패시터",
    "en": "capacitor",
    "abbr": "",
    "def": "절연체를 사이에 둔 두 도체에 전하를 나누어 담아 전기장에 에너지를 저장하는 소자. 소자 법칙은 \\(i = C\\,dv/dt\\)이다.",
    "chapters": [
     "capacitors-inductors#capacitor"
    ]
   },
   {
    "ko": "컨덕턴스",
    "en": "conductance",
    "abbr": "",
    "def": "저항의 역수 \\(G = 1/R\\). 단위는 지멘스(S = A/V)이며 \\(i = Gv\\). 교류에서는 어드미턴스의 실수부 \\(G = \\operatorname{Re}\\{\\mathbf Y\\}\\)를 뜻한다.",
    "chapters": [
     "circuit-variables#resistance"
    ]
   },
   {
    "ko": "컨덕턴스 행렬",
    "en": "conductance matrix",
    "abbr": "",
    "def": "저항과 전류원 회로의 마디 방정식 \\(\\mathbf G\\mathbf v = \\mathbf i\\)의 계수 행렬. 대각은 마디에 붙은 컨덕턴스의 합, 비대각은 두 마디 사이 컨덕턴스의 음수로, 대칭이고 대각 우세다.",
    "chapters": [
     "analysis-methods#nodal"
    ]
   },
   {
    "ko": "컨벌루션",
    "en": "convolution",
    "abbr": "",
    "def": "두 함수를 뒤집고 밀며 곱해 적분하는 연산 \\(x * h\\). \\(s\\) 영역에서는 곱 \\(X(s)H(s)\\)가 된다.",
    "chapters": [
     "laplace#convolution"
    ]
   },
   {
    "ko": "컨벌루션 적분",
    "en": "convolution integral",
    "abbr": "",
    "def": "\\(y(t) = \\int_{0^-}^{t} x(\\tau)h(t - \\tau)\\,d\\tau\\). 선형 시불변 시스템의 영상태 출력을 임펄스 응답으로 나타낸다.",
    "chapters": [
     "laplace#convolution"
    ]
   },
   {
    "ko": "켈빈 측정",
    "en": "Kelvin sensing",
    "abbr": "",
    "def": "4단자 측정의 다른 이름. 전류 경로와 전압 감지 경로를 분리해 작은 저항을 정확히 잰다.",
    "chapters": [
     "resistive-circuits#meters"
    ]
   },
   {
    "ko": "켤레 복소수",
    "en": "complex conjugate",
    "abbr": "",
    "def": "허수부의 부호를 바꾼 복소수 \\(z^* = x - jy = r\\angle{-\\phi}\\). \\(zz^* = |z|^2\\).",
    "chapters": [
     "phasors#complex"
    ]
   },
   {
    "ko": "켤레 정합",
    "en": "conjugate matching",
    "abbr": "",
    "def": "부하 임피던스를 전원 내부 임피던스의 켤레 \\(\\mathbf Z_{th}^*\\)로 맞추는 일. 리액턴스가 상쇄되어 부하 전력이 최대가 되고 효율은 50 %다.",
    "chapters": [
     "ac-power#max-power"
    ]
   },
   {
    "ko": "코어리스 변압기",
    "en": "coreless transformer",
    "abbr": "",
    "def": "철심 없이 칩이나 기판 위 평면 코일로 만든 변압기. 디지털 아이솔레이터와 게이트 드라이버에 쓴다.",
    "chapters": [
     "magnetic-coupling#matching"
    ]
   },
   {
    "ko": "코히런트 샘플링",
    "en": "coherent sampling",
    "abbr": "",
    "def": "기록 안에 신호 주기가 정확히 정수 개 들어가도록 표본화하는 것. 누설이 없어 각 고조파가 한 칸에만 선다.",
    "chapters": [
     "fourier#transform"
    ]
   },
   {
    "ko": "크기 스케일링",
    "en": "magnitude scaling",
    "abbr": "",
    "def": "모든 임피던스를 \\(K_m\\)배 하는 것: \\(R \\to K_mR\\), \\(L \\to K_mL\\), \\(C \\to C/K_m\\). 전압 전달 함수는 변하지 않는다.",
    "chapters": [
     "frequency-response#scaling"
    ]
   },
   {
    "ko": "크기 응답",
    "en": "magnitude response",
    "abbr": "",
    "def": "전달 함수의 크기 \\(|\\mathbf H(j\\omega)|\\)를 진동수의 함수로 본 것. 출력 진폭이 입력의 몇 배인지 알려 준다.",
    "chapters": [
     "frequency-response#transfer"
    ]
   },
   {
    "ko": "크라메르 공식",
    "en": "Cramer's rule",
    "abbr": "",
    "def": "연립 일차 방정식의 해를 행렬식의 비로 쓰는 공식. 2×2에서는 \\(v_1 = (i_1G_{22} - G_{12}i_2)/\\det\\mathbf G\\)처럼 가장 빠르다.",
    "chapters": [
     "analysis-methods#mna"
    ]
   },
   {
    "ko": "키르히호프 전류 법칙",
    "en": "Kirchhoff's current law, KCL",
    "abbr": "",
    "def": "한 마디나 닫힌 경계면으로 들어오는 전류의 대수합은 0이라는 법칙. 전하 보존에서 나온다.",
    "chapters": [
     "resistive-circuits#kcl"
    ]
   },
   {
    "ko": "키르히호프 전압 법칙",
    "en": "Kirchhoff's voltage law, KVL",
    "abbr": "",
    "def": "닫힌 경로를 한 바퀴 돌 때 만나는 전압의 대수합은 0이라는 법칙. 전위가 위치만의 함수라는 데서 나온다.",
    "chapters": [
     "resistive-circuits#kvl"
    ]
   },
   {
    "ko": "탱크 회로",
    "en": "tank circuit",
    "abbr": "",
    "def": "인덕터와 커패시터를 병렬로 연결한 공진 회로. 공진에서 에너지가 두 소자 사이를 오가며 임피던스가 최대가 된다.",
    "chapters": [
     "frequency-response#parallel-res"
    ]
   },
   {
    "ko": "테브난 등가 회로",
    "en": "Thévenin equivalent circuit",
    "abbr": "",
    "def": "전압원 \\(V_{th}\\)와 직렬 저항 \\(R_{th}\\)로 이루어진, 원래 회로망과 단자 특성이 같은 등가 회로. 교류에서는 \\(\\mathbf V_{th}\\)와 \\(\\mathbf Z_{th}\\)로 쓰며 한 진동수에서만 성립한다.",
    "chapters": [
     "circuit-theorems#thevenin"
    ]
   },
   {
    "ko": "테브난 저항",
    "en": "Thévenin resistance",
    "abbr": "",
    "def": "테브난 등가 회로의 직렬 저항 \\(R_{th}\\). 독립 전원을 끄고 단자에서 본 저항이며 \\(v_{oc}/i_{sc}\\)로도 구한다.",
    "chapters": [
     "circuit-theorems#thevenin"
    ]
   },
   {
    "ko": "테브난 전압",
    "en": "Thévenin voltage",
    "abbr": "",
    "def": "테브난 등가 회로의 전압원 값 \\(V_{th}\\). 단자의 개방 전압 \\(v_{oc}\\)와 같다.",
    "chapters": [
     "circuit-theorems#thevenin"
    ]
   },
   {
    "ko": "테브난 정리",
    "en": "Thévenin's theorem",
    "abbr": "",
    "def": "두 단자에서 본 선형 회로망은 전압원 \\(V_{th}\\)와 직렬 저항 \\(R_{th}\\) 하나로 바꿀 수 있다는 정리. \\(V_{th}\\)는 개방 전압, \\(R_{th}\\)는 독립 전원을 끄고 본 저항(또는 \\(v_{oc}/i_{sc}\\))이다.",
    "chapters": [
     "circuit-theorems#thevenin"
    ]
   },
   {
    "ko": "텔레겐 정리",
    "en": "Tellegen's theorem",
    "abbr": "",
    "def": "키르히호프 법칙을 만족하는 회로에서 같은 부호 규약으로 쓴 모든 소자의 전력 합이 0이라는 정리: \\(\\sum_k v_k i_k = 0\\). 교류에서는 \\(\\sum_k\\mathbf V_k\\mathbf I_k^* = 0\\)이 되어 복소 전력 보존의 근거가 된다.",
    "chapters": [
     "circuit-variables#power"
    ]
   },
   {
    "ko": "통과 대역",
    "en": "passband",
    "abbr": "",
    "def": "필터가 신호를 거의 감쇠 없이 통과시키는 진동수 범위.",
    "chapters": [
     "frequency-response#passive"
    ]
   },
   {
    "ko": "투자율",
    "en": "permeability",
    "abbr": "",
    "def": "물질이 자기장을 얼마나 잘 통하게 하는지 나타내는 상수. \\(\\mu = \\mu_r\\mu_0\\), \\(\\mu_0 = 4\\pi\\times10^{-7}\\) H/m.",
    "chapters": [
     "capacitors-inductors#inductor"
    ]
   },
   {
    "ko": "트랜스임피던스 증폭기",
    "en": "transimpedance amplifier (TIA)",
    "abbr": "",
    "def": "입력 전류를 가상 접지로 받아 되먹임 저항에 흘려 전압으로 바꾸는 회로. \\(v_o = -i_sR_f\\)이고 센서 양단 전압을 0으로 묶는다.",
    "chapters": [
     "op-amps#inamp-tia"
    ]
   },
   {
    "ko": "특성 방정식",
    "en": "characteristic equation",
    "abbr": "",
    "def": "미분 방정식에 \\(e^{st}\\)를 넣어 얻는 \\(s\\)에 대한 대수 방정식. 1차 회로에서는 \\(s = -1/\\tau\\)를 준다.",
    "chapters": [
     "first-order#source-free-rc"
    ]
   },
   {
    "ko": "특성 임피던스",
    "en": "characteristic impedance",
    "abbr": "",
    "def": "LC 회로에서 \\(Z_0 = \\sqrt{L/C}\\). 전류 계단에 대한 전압 출렁임의 크기를 정하고, 직렬 고리의 감쇠비는 \\(\\zeta = R/2Z_0\\)이다.",
    "chapters": [
     "second-order#ringing"
    ]
   },
   {
    "ko": "특이 함수",
    "en": "singularity function",
    "abbr": "",
    "def": "불연속이거나 불연속인 도함수를 갖는 함수들. 단위 계단 \\(u(t)\\), 단위 임펄스 \\(\\delta(t)\\), 단위 램프 \\(r(t)\\)가 있다.",
    "chapters": [
     "first-order#singularity"
    ]
   },
   {
    "ko": "특이 행렬",
    "en": "singular matrix",
    "abbr": "",
    "def": "행렬식이 0이어서 역행렬이 없는 행렬. 회로 방정식이 특이하면 해가 없거나 무수히 많다(떠 있는 마디, 전압원 고리, 강한 양의 되먹임).",
    "chapters": [
     "analysis-methods#dependent"
    ]
   },
   {
    "ko": "파고율",
    "en": "crest factor",
    "abbr": "",
    "def": "주기 파형의 봉우리 값과 실횻값의 비. 정현파 \\(\\sqrt2\\), 구형파 1, 삼각파 \\(\\sqrt3\\).",
    "chapters": [
     "ac-power#average"
    ]
   },
   {
    "ko": "파시발 정리",
    "en": "Parseval's theorem",
    "abbr": "",
    "def": "주기 신호의 평균 전력(제곱 평균)이 각 성분 전력의 합이라는 정리: \\(\\frac{1}{T}\\int_0^T f^2 dt = a_0^2 + \\sum \\tfrac{1}{2}A_n^2 = \\sum |c_n|^2\\).",
    "chapters": [
     "fourier#power"
    ]
   },
   {
    "ko": "파워온 리셋",
    "en": "power-on reset, POR",
    "abbr": "",
    "def": "전원을 켠 뒤 전압이 안정될 때까지 회로를 리셋 상태로 붙잡아 두는 기능. 가장 간단한 것은 RC가 문턱 \\(V_T\\)에 이르는 시간 \\(RC\\ln[V_{DD}/(V_{DD} - V_T)]\\)을 쓴다.",
    "chapters": [
     "first-order#step-response"
    ]
   },
   {
    "ko": "패럿",
    "en": "farad, F",
    "abbr": "",
    "def": "정전 용량의 SI 단위. 1 V에서 1 C의 전하를 담는 용량이 1 F이며, 실제 부품은 pF–mF 범위가 많다.",
    "chapters": [
     "capacitors-inductors#capacitor"
    ]
   },
   {
    "ko": "펄스 응답",
    "en": "pulse response",
    "abbr": "",
    "def": "유한한 폭의 펄스 입력에 대한 출력. 디지털 링크에서 한 비트가 수신단에 만드는 파형이다.",
    "chapters": [
     "laplace#convolution"
    ]
   },
   {
    "ko": "펄스열",
    "en": "pulse train",
    "abbr": "",
    "def": "같은 모양의 펄스가 주기 \\(T\\)로 되풀이되는 신호.",
    "chapters": [
     "first-order#switching-pulses"
    ]
   },
   {
    "ko": "페이저",
    "en": "phasor",
    "abbr": "",
    "def": "정현파 \\(V_m\\cos(\\omega t + \\phi)\\)의 진폭과 위상을 담은 복소수 \\(\\mathbf V = V_m\\angle\\phi\\). 진동수는 회로 전체에 공통이라 따로 적지 않는다.",
    "chapters": [
     "phasors#phasor"
    ]
   },
   {
    "ko": "페이저 변환",
    "en": "phasor transform",
    "abbr": "",
    "def": "시간 영역 정현파를 페이저로 바꾸는 대응 \\(V_m\\cos(\\omega t + \\phi) \\leftrightarrow V_m\\angle\\phi\\). 미분은 \\(j\\omega\\) 곱하기, 적분은 \\(j\\omega\\) 나누기가 된다.",
    "chapters": [
     "phasors#phasor"
    ]
   },
   {
    "ko": "페이저 영역",
    "en": "phasor domain, frequency domain",
    "abbr": "",
    "def": "전압·전류를 페이저 \\(\\mathbf V\\), \\(\\mathbf I\\)로, 소자를 임피던스로 다루는 관점. 미분 방정식이 복소수 대수 방정식이 된다.",
    "chapters": [
     "phasors#phasor"
    ]
   },
   {
    "ko": "페이저도",
    "en": "phasor diagram",
    "abbr": "",
    "def": "회로의 전압·전류 페이저를 복소 평면 위 화살표로 그린 그림. KVL·KCL은 화살표가 머리–꼬리로 닫힌 다각형이 되는 것으로 나타난다.",
    "chapters": [
     "phasors#kirchhoff"
    ]
   },
   {
    "ko": "평균 전력",
    "en": "average power",
    "abbr": "",
    "def": "순시 전력의 한 주기 평균 \\(P = \\frac1T\\int_0^T p\\,dt = V_{\\text{rms}}I_{\\text{rms}}\\cos(\\theta_v - \\theta_i)\\). 단위는 W.",
    "chapters": [
     "ac-power#average"
    ]
   },
   {
    "ko": "평면 회로",
    "en": "planar circuit",
    "abbr": "",
    "def": "가지가 서로 건너지 않게 평면 위에 그릴 수 있는 회로. 메시 해석은 평면 회로에만 쓸 수 있다.",
    "chapters": [
     "analysis-methods#mesh"
    ]
   },
   {
    "ko": "평형 3상 전압",
    "en": "balanced three-phase voltages",
    "abbr": "",
    "def": "크기가 같고 위상이 서로 120°씩 다른 세 전압. 페이저 합과 순간값 합이 늘 0이다.",
    "chapters": [
     "three-phase#balanced"
    ]
   },
   {
    "ko": "평형 부하",
    "en": "balanced load",
    "abbr": "",
    "def": "세 상의 임피던스가 크기와 각도까지 모두 같은 부하. 평형 전원에 연결하면 세 상의 전류도 평형이 된다.",
    "chapters": [
     "three-phase#wye"
    ]
   },
   {
    "ko": "평형 브리지",
    "en": "balanced bridge",
    "abbr": "",
    "def": "두 중간점의 전압이 같아 검출기에 전류가 흐르지 않는 상태의 브리지. R1·Rx = R2·R3가 성립한다.",
    "chapters": [
     "resistive-circuits#ydelta-bridge"
    ]
   },
   {
    "ko": "평형점",
    "en": "equilibrium point",
    "abbr": "",
    "def": "상태 변수의 시간 변화율이 모두 0인 점. 안정한 회로의 모든 궤적은 직류 정상 상태에 해당하는 이 점으로 모여든다.",
    "chapters": [
     "second-order#state"
    ]
   },
   {
    "ko": "폐루프 이득",
    "en": "closed-loop gain",
    "abbr": "",
    "def": "되먹임을 건 증폭기 전체의 이득 \\(A/(1 + A\\beta)\\). 루프 이득이 크면 \\(1/\\beta\\)로, 곧 저항비로 정해진다.",
    "chapters": [
     "op-amps#ideal"
    ]
   },
   {
    "ko": "포락선",
    "en": "envelope",
    "abbr": "",
    "def": "선 스펙트럼의 꼭대기들을 잇는 연속 곡선. 펄스열에서는 \\(\\frac{A\\tau}{T}\\mathrm{sinc}(f\\tau)\\)다.",
    "chapters": [
     "fourier#complex"
    ]
   },
   {
    "ko": "포트",
    "en": "port",
    "abbr": "",
    "def": "회로망에 신호가 드나드는 단자 한 쌍. 한 단자로 들어간 전류가 짝 단자로 그대로 나와야 한다(포트 조건).",
    "chapters": [
     "two-port#ports"
    ]
   },
   {
    "ko": "포트 조건",
    "en": "port condition",
    "abbr": "",
    "def": "한 포트의 두 단자에서 들어가는 전류와 나오는 전류가 같다는 조건. 이것이 성립해야 단자 쌍을 포트로 다룰 수 있다.",
    "chapters": [
     "two-port#ports"
    ]
   },
   {
    "ko": "포화",
    "en": "saturation",
    "abbr": "",
    "def": "출력 전압이 전원 범위 안의 한계 \\(\\pm V_{\\text{sat}}\\)에 닿아 입력이 더 커져도 변하지 않는 상태. 이때는 되먹임이 끊겨 가상 단락이 성립하지 않는다.",
    "chapters": [
     "op-amps#model"
    ]
   },
   {
    "ko": "푸리에 계수",
    "en": "Fourier coefficients",
    "abbr": "",
    "def": "푸리에 급수의 \\(a_0, a_n, b_n\\) 또는 \\(c_n\\). 신호와 기준 정현파의 곱을 한 주기 평균해 구한다. 예: \\(b_n = \\frac{2}{T}\\int_0^T f(t)\\sin n\\omega_0 t\\,dt\\).",
    "chapters": [
     "fourier#series"
    ]
   },
   {
    "ko": "푸리에 급수",
    "en": "Fourier series",
    "abbr": "",
    "def": "주기 \\(T\\)인 함수를 직류와 기본 진동수의 정수배 정현파들의 합 \\(f(t) = a_0 + \\sum_{n} (a_n\\cos n\\omega_0 t + b_n\\sin n\\omega_0 t)\\)로 나타낸 것.",
    "chapters": [
     "fourier#series"
    ]
   },
   {
    "ko": "푸리에 변환",
    "en": "Fourier transform",
    "abbr": "",
    "def": "비주기 신호를 연속 진동수 성분으로 나눈 것 \\(F(\\omega) = \\int_{-\\infty}^{\\infty} f(t)e^{-j\\omega t}dt\\). 주기 \\(T \\to \\infty\\)인 복소 푸리에 급수의 극한이다.",
    "chapters": [
     "fourier#transform"
    ]
   },
   {
    "ko": "풀 브리지",
    "en": "full bridge",
    "abbr": "",
    "def": "네 팔 모두가 센서인 브리지. 인장과 압축을 받는 게이지를 짝지어 출력이 4배로 늘고 온도 보상도 된다.",
    "chapters": [
     "resistive-circuits#ydelta-bridge"
    ]
   },
   {
    "ko": "품질 인자",
    "en": "quality factor (Q)",
    "abbr": "",
    "def": "공진의 날카로움을 나타내는 수 \\(Q = \\omega_0/B = 2\\pi\\times\\)(저장 에너지 최댓값)/(한 주기 손실 에너지). 직렬 RLC에서는 \\(\\omega_0L/R\\).",
    "chapters": [
     "frequency-response#series-res"
    ]
   },
   {
    "ko": "플라이백 다이오드",
    "en": "flyback diode",
    "abbr": "",
    "def": "인덕터에 역방향으로 병렬 연결해, 구동을 끊었을 때 인덕터 전류가 돌아 흐를 길을 만들어 유도성 킥을 막는 다이오드.",
    "chapters": [
     "first-order#source-free-rl"
    ]
   },
   {
    "ko": "피벗",
    "en": "pivot",
    "abbr": "",
    "def": "가우스 소거에서 그 열의 아래 성분을 지우는 데 쓰는 대각 성분. 0이나 아주 작은 값이면 행을 바꾼다(부분 피벗).",
    "chapters": [
     "analysis-methods#mna"
    ]
   },
   {
    "ko": "피상 전력",
    "en": "apparent power",
    "abbr": "",
    "def": "전압과 전류 실횻값의 곱 \\(S = V_{\\text{rms}}I_{\\text{rms}} = |\\mathbf S|\\). 단위는 VA이며 변압기·UPS 같은 기기의 용량을 정한다.",
    "chapters": [
     "ac-power#power-factor"
    ]
   },
   {
    "ko": "필터",
    "en": "filter",
    "abbr": "",
    "def": "원하는 진동수 대역의 신호는 통과시키고 나머지는 약하게 하는 회로.",
    "chapters": [
     "frequency-response#passive"
    ]
   },
   {
    "ko": "하이브리드 파라미터",
    "en": "hybrid parameters",
    "abbr": "",
    "def": "입력 전압과 출력 전류를 입력 전류와 출력 전압으로 나타내는 계수. 단위가 섞여 있어 '하이브리드'라 부르며 h 파라미터라고도 한다.",
    "chapters": [
     "two-port#h-params"
    ]
   },
   {
    "ko": "한계 안정",
    "en": "marginally stable",
    "abbr": "",
    "def": "허축 위에 단순 극이 있고 오른쪽 반평면에는 극이 없어, 고유 응답이 줄지도 자라지도 않는 상태.",
    "chapters": [
     "s-domain#stability"
    ]
   },
   {
    "ko": "허용 오차",
    "en": "tolerance",
    "abbr": "",
    "def": "부품의 실제 값이 표시값에서 벗어나도 되는 최대 범위. ±5 %, ±1 %처럼 백분율로, 작은 커패시터는 ±0.25 pF처럼 절대값으로 적는다.",
    "chapters": [
     "formulas-data#eseries"
    ]
   },
   {
    "ko": "헤비사이드 가림법",
    "en": "Heaviside cover-up method",
    "abbr": "",
    "def": "단순 극 \\(p\\)의 유수를 구할 때 분모의 \\((s - p)\\) 인수를 손으로 가리고 나머지에 \\(s = p\\)를 대입하는 방법.",
    "chapters": [
     "laplace#inverse"
    ]
   },
   {
    "ko": "헤이 브리지",
    "en": "Hay bridge",
    "abbr": "",
    "def": "맥스웰 브리지의 \\(R_1 \\parallel C_1\\) 팔을 \\(R_1\\)과 \\(C_1\\)의 직렬로 바꾼 브리지. 품질 인자가 큰 코일(\\(Q > 10\\)) 측정에 알맞다.",
    "chapters": [
     "ac-analysis#ac-bridge"
    ]
   },
   {
    "ko": "헨리",
    "en": "henry, H",
    "abbr": "",
    "def": "인덕턴스의 SI 단위. 전류가 1 A/s로 변할 때 1 V를 유도하는 인덕턴스가 1 H다.",
    "chapters": [
     "capacitors-inductors#inductor"
    ]
   },
   {
    "ko": "환류 다이오드",
    "en": "freewheeling diode",
    "abbr": "",
    "def": "인덕터에 역방향으로 병렬 연결해, 스위치가 열릴 때 코일 전류가 돌아 흐를 길을 주어 전압 스파이크를 막는 다이오드.",
    "chapters": [
     "capacitors-inductors#inductor"
    ]
   },
   {
    "ko": "환산",
    "en": "referring",
    "abbr": "",
    "def": "변압기 한쪽의 소자를 다른 쪽으로 옮겨 그리는 것. 1차로 옮기면 임피던스는 \\(1/n^2\\)배, 전압원은 \\(1/n\\)배가 된다.",
    "chapters": [
     "magnetic-coupling#ideal-xfmr"
    ]
   },
   {
    "ko": "회로 그래프",
    "en": "circuit graph",
    "abbr": "",
    "def": "마디를 꼭짓점, 소자를 방향 있는 가지로 본 그래프. KCL·KVL은 이 그래프의 연결 구조만으로 정해진다.",
    "chapters": [
     "circuit-simulation#netlist"
    ]
   },
   {
    "ko": "회로 소자",
    "en": "circuit element",
    "abbr": "",
    "def": "실제 부품을 두 단자 사이 전압과 전류의 관계 하나로 요약한 이상화된 부품. 저항, 전원, 커패시터, 인덕터 등이 있다.",
    "chapters": [
     "circuit-variables#lumped"
    ]
   },
   {
    "ko": "회로망 위상",
    "en": "network topology",
    "abbr": "",
    "def": "소자의 종류나 값과 상관없이 소자들이 어떻게 이어져 있는지만 보는 회로의 연결 구조. 가지·마디·고리의 수와 관계를 다룬다.",
    "chapters": [
     "resistive-circuits#topology"
    ]
   },
   {
    "ko": "회전 자기장",
    "en": "rotating magnetic field",
    "abbr": "",
    "def": "공간에서 120°씩 떨어진 세 코일에 평형 3상 전류를 흘릴 때 생기는, 크기가 일정하고 동기 속도로 도는 합성 자기장.",
    "chapters": [
     "three-phase#balanced"
    ]
   },
   {
    "ko": "회전 페이저",
    "en": "rotating phasor, sinor",
    "abbr": "",
    "def": "복소 평면에서 각진동수 \\(\\omega\\)로 도는 화살표 \\(\\mathbf V e^{j\\omega t}\\). 그 실수축 그림자가 정현파 \\(v(t)\\)다.",
    "chapters": [
     "phasors#phasor"
    ]
   },
   {
    "ko": "효율",
    "en": "efficiency",
    "abbr": "",
    "def": "전원이 내는 전력 가운데 부하에 전달되는 비율. 테브난 등가 회로에서는 \\(\\eta = R_L/(R_{th} + R_L)\\).",
    "chapters": [
     "circuit-theorems#max-power"
    ]
   },
   {
    "ko": "후방 오일러",
    "en": "backward Euler (BE)",
    "abbr": "",
    "def": "\\(x_{n+1} = x_n + h\\,f(x_{n+1})\\)인 1차 암시적 적분법. 커패시터의 동반 모형은 \\(G_{eq} = C/h\\), \\(I_{eq} = -(C/h)v_n\\)이다.",
    "chapters": [
     "circuit-simulation#transient"
    ]
   },
   {
    "ko": "휘트스톤 브리지",
    "en": "Wheatstone bridge",
    "abbr": "",
    "def": "네 저항과 검출기로 이루어진 브리지. 출력이 0이 되도록 맞추어 미지 저항을 비로 잰다.",
    "chapters": [
     "resistive-circuits#ydelta-bridge"
    ]
   },
   {
    "ko": "희소 행렬",
    "en": "sparse matrix",
    "abbr": "",
    "def": "성분 대부분이 0인 행렬. 큰 회로나 격자의 마디 행렬은 한 행에 이웃 수만큼만 0이 아니어서, 0을 저장·계산하지 않는 전용 해법으로 푼다.",
    "chapters": [
     "analysis-methods#mna"
    ]
   },
   {
    "ko": "히스테리시스",
    "en": "hysteresis",
    "abbr": "",
    "def": "같은 입력에서 출력이 지나온 경로에 따라 다른 값을 갖는 성질. 슈미트 트리거에서는 두 문턱의 차 \\(V_H = V_{TH} - V_{TL}\\)로 나타난다.",
    "chapters": [
     "op-amps#comparator"
    ]
   }
  ]
 }
});
