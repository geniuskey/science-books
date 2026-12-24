/* 생성 파일 — course.json을 고치고 python3 tools/build.py 를 실행하세요. */
SB.registerCourse({
 "id": "solid-state",
 "title": "고체물리",
 "en": "Solid State Physics",
 "field": "physics",
 "level": "대학 3학년 · 반도체 기초",
 "status": "published",
 "description": "결정 구조와 X선 회절, 결합과 변형, 결함, 포논과 열, 자유 전자와 띠 구조, 캐리어 통계·수송·재결합, 접합과 계면, 유전체·자성·나노 구조까지 — 실리콘 웨이퍼 위에서 일어나는 일을 원자 배열부터 직접 계산하고 만지며 익히는 인터랙티브 교과서.",
 "accent": {
  "light": "#0e7490",
  "dark": "#22d3ee",
  "light2": "#b45309",
  "dark2": "#fbbf24"
 },
 "mark": "<path d=\"M9 11.5 16 7.5 23 11.5 23 20.5 16 24.5 9 20.5Z\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/><path d=\"M9 11.5 16 15.5 23 11.5M16 15.5V24.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/><circle cx=\"16\" cy=\"7.5\" r=\"2\" fill=\"#fff\"/><circle cx=\"9\" cy=\"11.5\" r=\"2\" fill=\"#fff\"/><circle cx=\"23\" cy=\"11.5\" r=\"2\" fill=\"#fff\"/><circle cx=\"16\" cy=\"15.5\" r=\"2\" fill=\"#fff\"/><circle cx=\"9\" cy=\"20.5\" r=\"2\" fill=\"#fff\"/><circle cx=\"23\" cy=\"20.5\" r=\"2\" fill=\"#fff\"/><circle cx=\"16\" cy=\"24.5\" r=\"2\" fill=\"#fff\"/>",
 "parts": [
  {
   "title": "제1부 결정",
   "chapters": [
    {
     "slug": "crystal-structure",
     "num": "01",
     "title": "결정 구조",
     "en": "Crystal Structure",
     "desc": "격자와 기저, 단위 셀, 14가지 브라베 격자, 단순·체심·면심 입방과 육방 조밀, 다이아몬드·섬아연석·암염 구조, 밀러 지수와 면 밀도 — 웨이퍼 방위 (100)·(110)·(111)과 노치.",
     "tags": [
      "브라베 격자",
      "밀러 지수"
     ]
    },
    {
     "slug": "reciprocal-diffraction",
     "num": "02",
     "title": "역격자와 X선 회절",
     "en": "Reciprocal Lattice and Diffraction",
     "desc": "브래그 법칙과 라우에 조건, 역격자와 에발트 구, 브릴루앙 영역, 구조 인자와 소멸 규칙, 분말 회절과 셰러 식, 고분해능 XRD 로킹 곡선 — SiGe 에피층의 조성과 변형 측정.",
     "tags": [
      "역격자",
      "XRD"
     ]
    },
    {
     "slug": "bonding-elasticity",
     "num": "03",
     "title": "결합과 탄성",
     "en": "Bonding and Elasticity",
     "desc": "이온·공유·금속·반데르발스 결합, 레너드–존스 퍼텐셜과 응집 에너지, 마델룽 상수, 응력·변형 텐서, 입방정 탄성 상수와 영률의 방향 의존, 격자 불일치와 임계 두께 — 변형 실리콘 채널.",
     "tags": [
      "응집 에너지",
      "탄성 상수"
     ]
    },
    {
     "slug": "crystal-defects",
     "num": "04",
     "title": "결정 결함",
     "en": "Crystal Defects",
     "desc": "공공과 격자간 원자의 평형 농도, 프렌켈·쇼트키 결함, 고체 속 확산과 픽 법칙, 전위와 버거스 벡터, 적층 결함과 결정립계, 결함 준위 — 웨이퍼의 COP, 슬립, 게터링.",
     "tags": [
      "점결함",
      "전위"
     ]
    }
   ]
  },
  {
   "title": "제2부 격자 진동과 열",
   "chapters": [
    {
     "slug": "phonons",
     "num": "05",
     "title": "격자 진동과 포논",
     "en": "Lattice Vibrations and Phonons",
     "desc": "단원자 사슬의 분산 관계, 군속도와 음속, 이원자 사슬의 음향·광학 가지, 3차원 포논과 편광, 포논의 양자화와 운동량, 중성자·라만 산란 — 라만 분광으로 실리콘 응력 재기.",
     "tags": [
      "분산 관계",
      "라만"
     ]
    },
    {
     "slug": "thermal-properties",
     "num": "06",
     "title": "고체의 열적 성질",
     "en": "Thermal Properties of Solids",
     "desc": "뒬롱–프티 법칙, 아인슈타인·디바이 비열, 포논 상태 밀도, 비조화성과 열팽창, 포논 열전도와 움클랍 산란, 나노 구조의 열저항 — 트랜지스터 자체 발열과 열 예산.",
     "tags": [
      "디바이 모형",
      "열전도"
     ]
    }
   ]
  },
  {
   "title": "제3부 결정 속 전자",
   "chapters": [
    {
     "slug": "free-electron",
     "num": "07",
     "title": "자유 전자 모형",
     "en": "The Free Electron Model",
     "desc": "드루드 모형과 옴의 법칙, 조머펠트 모형, 페르미 구와 페르미 면, 전자 비열, 일함수와 열전자 방출, 비데만–프란츠 법칙, 얇은 금속선의 크기 효과 — 구리 배선 저항이 커지는 이유.",
     "tags": [
      "드루드",
      "페르미 면"
     ]
    },
    {
     "slug": "band-structure",
     "num": "08",
     "title": "띠 구조",
     "en": "Band Structure",
     "desc": "거의 자유 전자 모형과 띠 간격, 축소 영역 그림, 강결합 띠(1차원·2차원·그래핀), 실리콘·저마늄·GaAs의 띠 구조, 등에너지면과 골짜기, 유효 질량 텐서, 변형에 따른 띠 변화.",
     "tags": [
      "띠 간격",
      "유효 질량"
     ]
    },
    {
     "slug": "electron-dynamics",
     "num": "09",
     "title": "결정 속 전자의 운동",
     "en": "Electron Dynamics in Crystals",
     "desc": "파속과 군속도, 준고전 운동 방정식과 결정 운동량, 블로흐 진동, 채워진 띠와 정공, 사이클로트론 운동과 공명, 홀 효과와 홀 이동도 — 웨이퍼 홀 측정과 반 데르 포 방법.",
     "tags": [
      "정공",
      "홀 효과"
     ]
    }
   ]
  },
  {
   "title": "제4부 반도체",
   "chapters": [
    {
     "slug": "carrier-statistics",
     "num": "10",
     "title": "반도체의 캐리어 통계",
     "en": "Carrier Statistics in Semiconductors",
     "desc": "진성 캐리어 농도, 도너·억셉터와 이온화 에너지, 전하 중성 조건과 페르미 준위, 동결·외인성·진성 영역, 보상, 축퇴 도핑과 띠 간격 축소 — 도핑 농도에서 면저항까지.",
     "tags": [
      "페르미 준위",
      "도핑"
     ]
    },
    {
     "slug": "carrier-transport",
     "num": "11",
     "title": "캐리어 수송",
     "en": "Carrier Transport",
     "desc": "표류와 이동도, 격자·이온화 불순물 산란과 마티센 규칙, 도핑·온도 의존 이동도, 고전기장과 속도 포화, 확산과 아인슈타인 관계, 표류–확산 방정식, 4탐침 저항 측정 — 변형으로 이동도 높이기.",
     "tags": [
      "이동도",
      "확산"
     ]
    },
    {
     "slug": "recombination",
     "num": "12",
     "title": "생성과 재결합",
     "en": "Generation and Recombination",
     "desc": "비평형과 의사 페르미 준위, 직접·복사 재결합, 결함을 통한 SRH 재결합, 오제 재결합, 표면 재결합 속도, 연속 방정식과 확산 길이, 광전도 감쇠 — 소수 캐리어 수명과 웨이퍼 오염 관리.",
     "tags": [
      "SRH",
      "수명"
     ]
    },
    {
     "slug": "junctions",
     "num": "13",
     "title": "접합과 계면",
     "en": "Junctions and Interfaces",
     "desc": "pn 접합의 띠 그림과 내부 전위, 공핍층과 전기장, 금속–반도체 접합과 쇼트키 장벽, 페르미 준위 고정, 옴 접촉과 접촉 비저항, 이종 접합과 띠 어긋남, MOS 계면의 띠 굽음.",
     "tags": [
      "pn 접합",
      "쇼트키"
     ]
    }
   ]
  },
  {
   "title": "제5부 물질의 응답과 나노 구조",
   "chapters": [
    {
     "slug": "dielectric-optical",
     "num": "14",
     "title": "유전체와 광학적 성질",
     "en": "Dielectric and Optical Properties",
     "desc": "분극의 종류와 국소장, 클라우지우스–모소티 식, 로런츠 진동자와 복소 유전 함수, 굴절률과 흡수, 금속의 플라스마 진동수, 엑시톤, 강유전체 — high-k·low-k 절연막과 강유전 메모리.",
     "tags": [
      "유전 함수",
      "high-k"
     ]
    },
    {
     "slug": "magnetism",
     "num": "15",
     "title": "자성",
     "en": "Magnetism",
     "desc": "반자성과 상자성, 브릴루앙 함수와 퀴리 법칙, 교환 상호작용과 평균장 이론, 강자성·반강자성, 자구와 히스테리시스, 자기 이방성, 스핀 분극 터널링과 TMR — MRAM 셀의 물리.",
     "tags": [
      "강자성",
      "TMR"
     ]
    },
    {
     "slug": "nanostructures",
     "num": "16",
     "title": "저차원 계와 나노 수송",
     "en": "Low-Dimensional Systems and Nanoscale Transport",
     "desc": "2·1·0차원 상태 밀도와 부띠, 2차원 전자 기체, 그래핀과 2차원 반도체, 탄도 수송과 란다우어 식, 양자 전도도, 단전자 효과, 양자 홀 효과 — 나노시트 채널과 차세대 소자.",
     "tags": [
      "양자 전도도",
      "2차원 물질"
     ]
    }
   ]
  },
  {
   "title": "부록",
   "appendix": true,
   "chapters": [
    {
     "slug": "materials-data",
     "num": "A",
     "title": "고체 물성 자료",
     "en": "Materials Data",
     "desc": "주요 원소·화합물 반도체와 금속·절연막의 격자 상수, 결정 구조, 띠 간격, 유효 질량, 이동도, 탄성 상수, 디바이 온도, 열전도도를 계산기와 함께 찾는다.",
     "tags": [
      "부록",
      "데이터"
     ]
    },
    {
     "slug": "glossary",
     "num": "B",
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
  "crystal-structure": {
   "problems": 15,
   "examples": 8,
   "sims": 4,
   "figures": 13,
   "drills": 2,
   "minis": 6,
   "tangles": 4,
   "steps": 3,
   "predicts": 4,
   "hero": 1
  },
  "reciprocal-diffraction": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 12,
   "drills": 2,
   "minis": 6,
   "tangles": 4,
   "steps": 3,
   "predicts": 4,
   "hero": 1
  },
  "bonding-elasticity": {
   "problems": 16,
   "examples": 7,
   "sims": 4,
   "figures": 9,
   "drills": 3,
   "minis": 4,
   "tangles": 4,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "crystal-defects": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 13,
   "drills": 2,
   "minis": 7,
   "tangles": 5,
   "steps": 3,
   "predicts": 3,
   "hero": 1
  },
  "phonons": {
   "problems": 15,
   "examples": 8,
   "sims": 4,
   "figures": 12,
   "drills": 2,
   "minis": 6,
   "tangles": 3,
   "steps": 3,
   "predicts": 2,
   "hero": 1
  },
  "thermal-properties": {
   "problems": 15,
   "examples": 9,
   "sims": 6,
   "figures": 12,
   "drills": 2,
   "minis": 6,
   "tangles": 5,
   "steps": 3,
   "predicts": 3,
   "hero": 1
  },
  "free-electron": {
   "problems": 15,
   "examples": 7,
   "sims": 5,
   "figures": 11,
   "drills": 2,
   "minis": 5,
   "tangles": 4,
   "steps": 3,
   "predicts": 3,
   "hero": 1
  },
  "band-structure": {
   "problems": 15,
   "examples": 7,
   "sims": 5,
   "figures": 9,
   "drills": 2,
   "minis": 4,
   "tangles": 5,
   "steps": 2,
   "predicts": 4,
   "hero": 1
  },
  "electron-dynamics": {
   "problems": 15,
   "examples": 7,
   "sims": 4,
   "figures": 11,
   "drills": 2,
   "minis": 4,
   "tangles": 5,
   "steps": 2,
   "predicts": 4,
   "hero": 1
  },
  "carrier-statistics": {
   "problems": 15,
   "examples": 8,
   "sims": 4,
   "figures": 10,
   "drills": 2,
   "minis": 5,
   "tangles": 5,
   "steps": 2,
   "predicts": 3,
   "hero": 1
  },
  "carrier-transport": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 10,
   "drills": 2,
   "minis": 4,
   "tangles": 4,
   "steps": 3,
   "predicts": 5,
   "hero": 1
  },
  "recombination": {
   "problems": 15,
   "examples": 8,
   "sims": 4,
   "figures": 11,
   "drills": 2,
   "minis": 4,
   "tangles": 6,
   "steps": 4,
   "predicts": 3,
   "hero": 1
  },
  "junctions": {
   "problems": 15,
   "examples": 8,
   "sims": 6,
   "figures": 10,
   "drills": 2,
   "minis": 4,
   "tangles": 3,
   "steps": 3,
   "predicts": 3,
   "hero": 1
  },
  "dielectric-optical": {
   "problems": 15,
   "examples": 8,
   "sims": 5,
   "figures": 12,
   "drills": 2,
   "minis": 6,
   "tangles": 5,
   "steps": 3,
   "predicts": 3,
   "hero": 1
  },
  "magnetism": {
   "problems": 15,
   "examples": 8,
   "sims": 4,
   "figures": 16,
   "drills": 2,
   "minis": 9,
   "tangles": 4,
   "steps": 4,
   "predicts": 4,
   "hero": 1
  },
  "nanostructures": {
   "problems": 15,
   "examples": 7,
   "sims": 5,
   "figures": 11,
   "drills": 2,
   "minis": 4,
   "tangles": 4,
   "steps": 4,
   "predicts": 3,
   "hero": 1
  },
  "materials-data": {
   "problems": 8,
   "examples": 0,
   "sims": 6,
   "figures": 0,
   "drills": 1,
   "minis": 0,
   "tangles": 3,
   "steps": 0,
   "predicts": 0,
   "hero": 0
  },
  "glossary": {
   "problems": 60,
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
 "published": 18,
 "total": 18,
 "url": "https://science.euiyun.com/solid-state/",
 "glossary": {
  "version": 1,
  "terms": [
   {
    "ko": "2차원 전자 기체",
    "en": "two-dimensional electron gas",
    "abbr": "",
    "def": "계면의 삼각형 퍼텐셜 우물에 갇혀 두께 방향 운동이 양자화되고 면 방향으로만 자유롭게 움직이는 전자들.",
    "chapters": [
     "junctions#hetero"
    ]
   },
   {
    "ko": "2축 변형",
    "en": "biaxial strain",
    "abbr": "",
    "def": "면 안의 두 방향이 같은 양만큼 늘거나 준 변형. (001) 막에서는 두께 방향 변형 \\(\\varepsilon_\\perp = -2(C_{12}/C_{11})\\varepsilon_\\parallel\\)이 따라온다.",
    "chapters": [
     "bonding-elasticity#strained"
    ]
   },
   {
    "ko": "4탐침법",
    "en": "four-point probe",
    "abbr": "",
    "def": "바깥 두 탐침으로 전류를 흘리고 안쪽 두 탐침으로 전압을 재어 접촉 저항 없이 비저항·면저항을 재는 방법. 두꺼운 시료 \\(\\rho = 2\\pi sV/I\\), 얇은 막 \\(R_s = 4.532\\,V/I\\).",
    "chapters": [
     "carrier-transport#measure"
    ]
   },
   {
    "ko": "Γ점",
    "en": "Gamma point",
    "abbr": "",
    "def": "브릴루앙 영역의 중심 \\(\\vec k = 0\\). 모든 반도체의 가전자대 꼭대기와 GaAs 전도대 바닥이 이곳에 있다.",
    "chapters": [
     "reciprocal-diffraction#brillouin"
    ]
   },
   {
    "ko": "Δ2 계곡",
    "en": "Δ2 valleys",
    "abbr": "",
    "def": "Si (100) 계면에 수직인 축을 가진 전도대 골짜기 두 개. 구속 방향 질량이 무거운 \\(m_l\\)이라 부띠가 가장 낮고, 판 안에서는 가벼운 \\(m_t\\)로 움직인다.",
    "chapters": [
     "nanostructures#two-deg"
    ]
   },
   {
    "ko": "θ–2θ 주사",
    "en": "θ–2θ scan",
    "abbr": "",
    "def": "시료를 \\(\\theta\\), 검출기를 \\(2\\theta\\)만큼 함께 돌리며 시료 표면에 평행한 원자면의 반사를 차례로 기록하는 회절 측정법. 분말·다결정 박막의 상 분석에 쓴다.",
    "chapters": [
     "reciprocal-diffraction#powder"
    ]
   },
   {
    "ko": "BMD",
    "en": "bulk micro defect",
    "abbr": "",
    "def": "웨이퍼 벌크의 산소 석출물과 그에 딸린 전위·적층 결함. 금속 오염을 붙잡는 진성 게터링 자리가 된다.",
    "chapters": [
     "crystal-defects#planar"
    ]
   },
   {
    "ko": "COP",
    "en": "crystal originated particle",
    "abbr": "",
    "def": "결정 성장 중 공공이 뭉쳐 생긴 팔면체 공동이 웨이퍼 표면에 드러난 구멍. 게이트 산화막 결함의 원인이 된다.",
    "chapters": [
     "crystal-defects#planar"
    ]
   },
   {
    "ko": "Cu Kα1",
    "en": "Cu Kα1 line",
    "abbr": "",
    "def": "구리 표적 X선관에서 나오는 가장 강한 특성 X선으로 파장 0.15406 nm. 실험실 X선 회절계의 표준 광원이다.",
    "chapters": [
     "reciprocal-diffraction#bragg"
    ]
   },
   {
    "ko": "C–V 도핑 프로파일 측정",
    "en": "C–V profiling",
    "abbr": "",
    "def": "\\(1/C^2\\)–\\(V\\) 곡선의 국소 기울기 \\(N(W) = 2/[q\\varepsilon_s|d(1/C^2)/dV|]\\)로 공핍층 끝 깊이의 도핑을 재는 방법.",
    "chapters": [
     "junctions#bias"
    ]
   },
   {
    "ko": "HEMT",
    "en": "high-electron-mobility transistor",
    "abbr": "",
    "def": "변조 도핑 이종 접합 계면의 고이동도 2차원 전자 기체를 채널로 쓰는 고전자 이동도 트랜지스터. GaAs·GaN 계열이 RF·전력 소자에 쓰인다.",
    "chapters": [
     "junctions#hetero"
    ]
   },
   {
    "ko": "MIS 접촉",
    "en": "metal–insulator–semiconductor contact",
    "abbr": "",
    "def": "금속과 반도체 사이에 1 nm 안팎의 절연막을 끼워 금속 유도 간격 상태를 줄이고 페르미 준위 고정을 완화한 접촉.",
    "chapters": [
     "junctions#ohmic"
    ]
   },
   {
    "ko": "MOS 구조",
    "en": "metal–oxide–semiconductor",
    "abbr": "",
    "def": "금속(또는 다결정 실리콘)–산화막–반도체를 쌓은 구조. 게이트 전압으로 반도체 표면의 띠 굽음과 전하를 조절한다.",
    "chapters": [
     "junctions#mos"
    ]
   },
   {
    "ko": "SRH 재결합",
    "en": "Shockley–Read–Hall recombination",
    "abbr": "",
    "def": "띠 간격 안 결함 준위가 전자와 정공을 차례로 포획해 일어나는 재결합. \\(U = (np-n_i^2)/[\\tau_{p0}(n+n_1)+\\tau_{n0}(p+p_1)]\\)로 기술한다.",
    "chapters": [
     "recombination#srh"
    ]
   },
   {
    "ko": "h-BN",
    "en": "hexagonal boron nitride",
    "abbr": "",
    "def": "붕소와 질소가 벌집 격자에 번갈아 놓인 2차원 절연체. 간격 약 6 eV이고 원자 수준으로 평평해 2D 소자의 기판·절연막으로 쓰인다.",
    "chapters": [
     "nanostructures#two-d-materials"
    ]
   },
   {
    "ko": "k 공간",
    "en": "k-space",
    "abbr": "",
    "def": "파수 벡터 \\(\\vec k\\)를 좌표로 하는 공간. 자유 전자의 허용 상태는 간격 \\(2\\pi/L\\)인 격자점이다.",
    "chapters": [
     "free-electron#sommerfeld"
    ]
   },
   {
    "ko": "pn 접합",
    "en": "pn junction",
    "abbr": "",
    "def": "한 결정 안에서 p형과 n형 영역이 맞닿은 구조. 열평형에서 페르미 준위가 같아지도록 띠가 굽어 내부 전위와 공핍층이 생긴다.",
    "chapters": [
     "junctions#pn-bands"
    ]
   },
   {
    "ko": "sp³ 혼성 오비탈",
    "en": "sp³ hybrid orbital",
    "abbr": "",
    "def": "s 오비탈 하나와 p 오비탈 셋을 섞어 만든, 정사면체 꼭짓점을 향하는 같은 에너지의 오비탈 넷. 다이아몬드 구조의 109.47° 결합을 만든다.",
    "chapters": [
     "bonding-elasticity#covalent"
    ]
   },
   {
    "ko": "가벼운 정공",
    "en": "light hole",
    "abbr": "",
    "def": "가전자대 꼭대기(Γ)에서 만나는 띠 가운데 곡률이 큰 띠의 정공. Si 약 \\(0.16\\), Ge 약 \\(0.043\\,m_e\\).",
    "chapters": [
     "band-structure#semiconductors"
    ]
   },
   {
    "ko": "가지",
    "en": "branch",
    "abbr": "",
    "def": "분산 관계에서 한 파수마다 나오는 여러 진동수 해 각각이 이루는 곡선. 세포당 원자 \\(p\\)개인 3차원 결정에는 \\(3p\\)개가 있다.",
    "chapters": [
     "phonons#diatomic"
    ]
   },
   {
    "ko": "간접 띠 간격",
    "en": "indirect band gap",
    "abbr": "",
    "def": "전도대 바닥과 가전자대 꼭대기의 \\(\\vec k\\)가 달라 광학 전이에 포논이 필요한 띠 간격. Si와 Ge가 이에 해당한다.",
    "chapters": [
     "band-structure#semiconductors"
    ]
   },
   {
    "ko": "강유전체",
    "en": "ferroelectric",
    "abbr": "",
    "def": "자발 분극을 가지고, 그 방향을 외부 전기장으로 뒤집을 수 있는 물질(BaTiO₃, PZT, 도핑 HfO₂).",
    "chapters": [
     "dielectric-optical#ferroelectrics"
    ]
   },
   {
    "ko": "강자성",
    "en": "ferromagnetism",
    "abbr": "",
    "def": "교환 상호작용으로 이웃 스핀이 나란히 정렬해 외부 자기장 없이도 자화(자발 자화)를 갖는 성질.",
    "chapters": [
     "magnetism#exchange"
    ]
   },
   {
    "ko": "거대 자기 저항",
    "en": "giant magnetoresistance, GMR",
    "abbr": "",
    "def": "비자성 금속으로 띄운 두 강자성층의 자화가 나란할 때와 반대일 때 저항이 크게 다른 현상. 두 전류 모형으로 설명된다.",
    "chapters": [
     "magnetism#spintronics"
    ]
   },
   {
    "ko": "건 효과",
    "en": "Gunn effect",
    "abbr": "",
    "def": "음미분 이동도를 가진 시료에서 고전계 도메인이 생겨 흐르며 전류가 주기 \\(L/v_d\\)로 진동하는 현상. 마이크로파 발진에 쓰인다.",
    "chapters": [
     "carrier-transport#highfield"
    ]
   },
   {
    "ko": "격자",
    "en": "lattice",
    "abbr": "",
    "def": "되풀이 규칙만 담은 점들의 무한 집합. 격자점은 기본 벡터의 정수 조합 \\(\\vec R = n_1\\vec a_1 + n_2\\vec a_2 + n_3\\vec a_3\\)로 주어진다.",
    "chapters": [
     "crystal-structure#lattice"
    ]
   },
   {
    "ko": "격자 불일치",
    "en": "lattice mismatch",
    "abbr": "",
    "def": "막과 기판의 격자 상수 차이를 기판 격자 상수로 나눈 \\(f = (a_\\text{막} - a_\\text{기판})/a_\\text{기판}\\). Si 위 Ge는 4.2%.",
    "chapters": [
     "bonding-elasticity#strained"
    ]
   },
   {
    "ko": "격자 상수",
    "en": "lattice constant",
    "abbr": "",
    "def": "관용 단위 셀 모서리의 길이. 실리콘은 \\(a = 0.5431\\) nm이다.",
    "chapters": [
     "crystal-structure#lattice"
    ]
   },
   {
    "ko": "격자 에너지",
    "en": "lattice energy",
    "abbr": "",
    "def": "이온 결정을 무한히 떨어진 기체 이온으로 떼어 내는 데 드는 에너지. 보른–마이어 식 \\(-(NMq^2/4\\pi\\varepsilon_0R_0)(1-\\rho/R_0)\\)로 어림한다.",
    "chapters": [
     "bonding-elasticity#ionic"
    ]
   },
   {
    "ko": "격자 정합",
    "en": "lattice matching",
    "abbr": "",
    "def": "에피층과 기판의 격자 상수가 같아 변형이나 미스핏 전위 없이 두껍게 기를 수 있는 상태. 예: InP 위 In\\(_{0.53}\\)Ga\\(_{0.47}\\)As.",
    "chapters": [
     "materials-data#epi"
    ]
   },
   {
    "ko": "격자간 기구",
    "en": "interstitial mechanism",
    "abbr": "",
    "def": "작은 원자가 격자간 자리에서 격자간 자리로 바로 뛰며 확산하는 기구. 활성화 에너지는 \\(E_a = E_m\\)이라 빠르다.",
    "chapters": [
     "crystal-defects#diffusion"
    ]
   },
   {
    "ko": "격자간 불순물",
    "en": "interstitial impurity",
    "abbr": "",
    "def": "다른 원소의 원자가 격자점 사이의 틈에 들어간 점결함. 실리콘 속 구리·철·산소가 예다.",
    "chapters": [
     "crystal-defects#point-defects"
    ]
   },
   {
    "ko": "결정",
    "en": "crystal",
    "abbr": "",
    "def": "원자 배열이 3차원으로 주기적으로 되풀이되는 고체. 결정 구조는 브라베 격자에 기저를 붙여 기술한다.",
    "chapters": [
     "crystal-structure#lattice"
    ]
   },
   {
    "ko": "결정 운동량",
    "en": "crystal momentum",
    "abbr": "",
    "def": "포논이나 블로흐 전자의 \\(\\hbar\\vec k\\). 진짜 운동량은 아니지만 충돌에서 역격자 벡터 \\(\\hbar\\vec G\\)만큼의 차이를 허용하며 보존된다.",
    "chapters": [
     "phonons#quantum"
    ]
   },
   {
    "ko": "결정계",
    "en": "crystal system",
    "abbr": "",
    "def": "셀 변 길이 \\(a, b, c\\)와 사잇각 \\(\\alpha, \\beta, \\gamma\\)의 대칭 조건으로 나눈 7가지 분류: 삼사·단사·사방·정방·삼방·육방·입방정.",
    "chapters": [
     "crystal-structure#bravais"
    ]
   },
   {
    "ko": "결정립계",
    "en": "grain boundary",
    "abbr": "",
    "def": "결정 방향이 다른 두 결정립이 맞닿은 면. 방위 차이가 작으면 간격 \\(D = b/\\theta\\)의 전위 배열이다.",
    "chapters": [
     "crystal-defects#planar"
    ]
   },
   {
    "ko": "결함 준위",
    "en": "defect level",
    "abbr": "",
    "def": "결함 근처의 국소 전자 상태가 띠 간격 안에 만드는 에너지 준위.",
    "chapters": [
     "crystal-defects#levels"
    ]
   },
   {
    "ko": "결합 상태 밀도",
    "en": "joint density of states",
    "abbr": "",
    "def": "광자 에너지 \\(\\hbar\\omega\\)만큼 떨어진 가전자대·전도대 상태 쌍의 밀도. 3차원 직접 띠 간격에서 \\(\\sqrt{\\hbar\\omega - E_g}\\)에 비례한다.",
    "chapters": [
     "dielectric-optical#absorption-edge"
    ]
   },
   {
    "ko": "경계 산란",
    "en": "boundary scattering",
    "abbr": "",
    "def": "포논이 시료 표면·결정립계·막의 경계에서 산란되는 것. 저온이나 나노 구조에서 평균 자유 행로를 시료 크기로 제한한다.",
    "chapters": [
     "thermal-properties#conduction"
    ]
   },
   {
    "ko": "경면 반사율",
    "en": "specularity",
    "abbr": "",
    "def": "표면에 닿은 전자가 운동량의 평행 성분을 유지한 채 거울처럼 반사될 확률 \\(p\\). \\(p = 0\\)이면 완전 확산 반사다.",
    "chapters": [
     "free-electron#size-effect"
    ]
   },
   {
    "ko": "경험적 의사퍼텐셜 방법",
    "en": "empirical pseudopotential method, EPM",
    "abbr": "",
    "def": "의사퍼텐셜의 푸리에 성분(형상 인자) 몇 개를 실험값에 맞춰 정하고 평면파 해밀토니언을 대각화해 띠 구조를 계산하는 방법(코언–버그스트레서, 1966).",
    "chapters": [
     "band-structure#semiconductors"
    ]
   },
   {
    "ko": "계단 접합",
    "en": "abrupt junction",
    "abbr": "",
    "def": "접합면에서 도핑이 \\(N_A\\)에서 \\(N_D\\)로 갑자기 바뀐다고 보는 pn 접합 모형.",
    "chapters": [
     "junctions#pn-bands"
    ]
   },
   {
    "ko": "계면 상태",
    "en": "interface states",
    "abbr": "",
    "def": "계면에서 띠 간격 안에 생기는 전자 상태. 끊어진 결합과 금속 파동 함수가 스며든 금속 유도 간격 상태가 원인이다.",
    "chapters": [
     "junctions#schottky"
    ]
   },
   {
    "ko": "계면 열저항",
    "en": "thermal boundary resistance",
    "abbr": "",
    "def": "두 물질 경계에서 열유속 \\(q\\)가 지날 때 생기는 온도 불연속 \\(\\Delta T\\)의 비 \\(R_K = \\Delta T/q\\). 상온 고체 계면은 대략 \\(10^{-9}\\)–\\(10^{-8}\\) m²·K/W이다.",
    "chapters": [
     "thermal-properties#nanoscale"
    ]
   },
   {
    "ko": "계면 트랩",
    "en": "interface trap",
    "abbr": "",
    "def": "반도체 표면이나 절연막 계면의 댕글링 본드 등이 띠 간격 안에 만드는 준위. 표면 재결합과 MOS 계면 특성을 정한다.",
    "chapters": [
     "recombination#surface"
    ]
   },
   {
    "ko": "고분해능 X선 회절",
    "en": "high-resolution XRD",
    "abbr": "",
    "def": "단결정 분광기로 빔의 파장 퍼짐과 발산을 수 각초로 줄인 X선 회절. 에피층과 기판 봉우리의 미세한 각도 차이로 조성·변형·두께를 잰다.",
    "chapters": [
     "reciprocal-diffraction#hrxrd"
    ]
   },
   {
    "ko": "고용도",
    "en": "solid solubility",
    "abbr": "",
    "def": "주어진 온도에서 결정이 석출 없이 녹여 받을 수 있는 불순물의 최대 농도. 실리콘의 B는 약 \\(6\\times10^{20}\\), P는 약 \\(10^{21}\\ \\text{cm}^{-3}\\).",
    "chapters": [
     "materials-data#silicon"
    ]
   },
   {
    "ko": "고유 벡터",
    "en": "eigenvector",
    "abbr": "",
    "def": "정규 모드에서 세포 안 각 원자의 진폭과 위상을 나타내는 벡터. 이원자 사슬의 \\(k = 0\\) 광학 모드에서는 진폭비가 \\(-M_1/M_2\\)이다.",
    "chapters": [
     "phonons#diatomic"
    ]
   },
   {
    "ko": "고정 계수",
    "en": "pinning factor",
    "abbr": "",
    "def": "금속 일함수에 대한 장벽 높이의 기울기 \\(S = d\\phi_B/d\\phi_m\\). 1이면 쇼트키–모트, 0이면 완전 고정. Si는 약 0.1–0.3.",
    "chapters": [
     "junctions#schottky"
    ]
   },
   {
    "ko": "고주입",
    "en": "high-level injection",
    "abbr": "",
    "def": "과잉 캐리어 농도가 도핑 농도보다 큰 상태(\\(\\Delta n \\gg N\\)). 전자와 정공 농도가 거의 같아진다.",
    "chapters": [
     "recombination#nonequilibrium"
    ]
   },
   {
    "ko": "고체 확산",
    "en": "solid-state diffusion",
    "abbr": "",
    "def": "결정 속 원자가 열적으로 무작위하게 자리를 옮기며 퍼지는 현상. 평균 제곱 변위가 시간에 비례한다.",
    "chapters": [
     "crystal-defects#diffusion"
    ]
   },
   {
    "ko": "골짜기",
    "en": "valley",
    "abbr": "",
    "def": "띠 끝(주로 전도대 바닥) 근처의 에너지 극소 영역. 대칭으로 동등한 골짜기가 여럿 있을 수 있다(Si 6개, Ge 4개, GaAs 1개).",
    "chapters": [
     "band-structure#semiconductors"
    ]
   },
   {
    "ko": "골짜기 갈라짐",
    "en": "valley splitting",
    "abbr": "",
    "def": "변형이 결정 대칭을 깨뜨려 원래 같은 에너지였던 전도띠 골짜기들의 에너지가 갈라지는 현상. 2축 인장 Si에서 Δ2가 내려가고 Δ4가 올라간다.",
    "chapters": [
     "carrier-transport#measure"
    ]
   },
   {
    "ko": "골짜기 분리",
    "en": "valley splitting",
    "abbr": "",
    "def": "대칭을 깨는 변형이나 양자 구속 때문에 원래 같은 에너지였던 골짜기들이 서로 다른 에너지로 갈라지는 것.",
    "chapters": [
     "band-structure#strain"
    ]
   },
   {
    "ko": "골짜기 사이 전이",
    "en": "intervalley transfer",
    "abbr": "",
    "def": "뜨거운 전자가 에너지가 더 높은 다른 전도띠 골짜기로 옮겨 가는 현상. GaAs에서는 가벼운 Γ 골짜기에서 무거운 L 골짜기로 옮겨 속도가 줄어든다.",
    "chapters": [
     "carrier-transport#highfield"
    ]
   },
   {
    "ko": "공공",
    "en": "vacancy",
    "abbr": "",
    "def": "원자가 있어야 할 격자점이 비어 있는 점결함. 열평형 농도는 \\(n/N = e^{S_v/k}e^{-E_f/kT}\\)이다.",
    "chapters": [
     "crystal-defects#point-defects"
    ]
   },
   {
    "ko": "공공 기구",
    "en": "vacancy mechanism",
    "abbr": "",
    "def": "원자가 이웃 공공과 자리를 바꾸며 확산하는 기구. 활성화 에너지는 \\(E_a = E_f + E_m\\)이다.",
    "chapters": [
     "crystal-defects#diffusion"
    ]
   },
   {
    "ko": "공동",
    "en": "void",
    "abbr": "",
    "def": "결정 속의 빈 공간. 실리콘에서는 과잉 공공이 모여 {111}면으로 둘러싸인 팔면체 공동이 된다.",
    "chapters": [
     "crystal-defects#planar"
    ]
   },
   {
    "ko": "공유 결합",
    "en": "covalent bond",
    "abbr": "",
    "def": "이웃한 두 원자가 전자쌍을 나눠 가져 생기는 결합. 오비탈이 겹치는 방향으로만 생겨 방향성이 강하다(실리콘의 정사면체 결합).",
    "chapters": [
     "bonding-elasticity#bond-types"
    ]
   },
   {
    "ko": "공핍 근사",
    "en": "depletion approximation",
    "abbr": "",
    "def": "공핍층 안에는 캐리어가 전혀 없고 이온화된 도펀트만 있으며, 밖은 완전히 중성이라고 보는 근사.",
    "chapters": [
     "junctions#depletion"
    ]
   },
   {
    "ko": "공핍 정전 용량",
    "en": "depletion capacitance",
    "abbr": "",
    "def": "역바이어스 접합의 단위 넓이 정전 용량 \\(C = \\varepsilon_s/W\\). 공핍층 가장자리에서 드러나는 이온 전하가 전압에 따라 바뀌어 생긴다.",
    "chapters": [
     "junctions#bias"
    ]
   },
   {
    "ko": "공핍층",
    "en": "depletion region",
    "abbr": "",
    "def": "접합이나 계면 근처에서 캐리어가 빠져나가 이온화된 도펀트의 공간 전하만 남은 영역. 공간 전하 영역이라고도 한다.",
    "chapters": [
     "junctions#depletion"
    ]
   },
   {
    "ko": "공학 전단 변형",
    "en": "engineering shear strain",
    "abbr": "",
    "def": "처음에 직각이던 두 선 사이 각의 감소량 \\(\\gamma_{xy} = 2\\varepsilon_{xy}\\). 포크트 표기의 \\(\\varepsilon_4, \\varepsilon_5, \\varepsilon_6\\)이 이것이다.",
    "chapters": [
     "bonding-elasticity#stress-strain"
    ]
   },
   {
    "ko": "과도 증속 확산",
    "en": "transient enhanced diffusion, TED",
    "abbr": "",
    "def": "이온 주입이 남긴 과잉 자기 격자간 원자 때문에 첫 어닐 동안 붕소·인의 확산이 평형값의 수백–수천 배로 빨라지는 현상.",
    "chapters": [
     "crystal-defects#fick"
    ]
   },
   {
    "ko": "과잉 캐리어",
    "en": "excess carrier",
    "abbr": "",
    "def": "빛이나 전기적 주입으로 평형 농도보다 더 많아진 전자와 정공의 몫 \\(\\Delta n = n - n_0\\), \\(\\Delta p = p - p_0\\). 보통 쌍으로 생겨 \\(\\Delta n = \\Delta p\\)이다.",
    "chapters": [
     "recombination#nonequilibrium"
    ]
   },
   {
    "ko": "관용 단위 셀",
    "en": "conventional unit cell",
    "abbr": "",
    "def": "격자점이 여러 개 들어가더라도 격자의 대칭을 그대로 드러내도록 고른 셀. 입방정의 정육면체가 대표적이다(FCC 4개, BCC 2개).",
    "chapters": [
     "crystal-structure#lattice"
    ]
   },
   {
    "ko": "광생성률",
    "en": "optical generation rate",
    "abbr": "",
    "def": "빛 흡수로 단위 부피·단위 시간에 생기는 전자–정공 쌍의 수 \\(G(x) = \\alpha\\Phi_0(1-R)e^{-\\alpha x}\\).",
    "chapters": [
     "recombination#generation"
    ]
   },
   {
    "ko": "광전도 감쇠",
    "en": "photoconductance decay",
    "abbr": "",
    "def": "빛 펄스로 만든 과잉 캐리어가 줄어들며 전도도가 감쇠하는 모양에서 수명을 재는 방법. μ-PCD와 QSSPC가 대표적이다.",
    "chapters": [
     "recombination#measurement"
    ]
   },
   {
    "ko": "광학 가지",
    "en": "optical branch",
    "abbr": "",
    "def": "\\(k = 0\\)에서도 진동수가 유한한 분산 가지. 세포 안 원자들이 반대 위상으로 진동하며, 이온 결정에서는 적외선과 결합한다.",
    "chapters": [
     "phonons#diatomic"
    ]
   },
   {
    "ko": "광학 유전 상수",
    "en": "high-frequency dielectric constant",
    "abbr": "",
    "def": "포논이 따라오지 못할 만큼 높고 띠 간 전이보다는 낮은 진동수에서의 비유전율 \\(\\varepsilon_\\infty\\). 전자 분극만 남은 값으로, 굴절률의 제곱과 거의 같다.",
    "chapters": [
     "materials-data#semis"
    ]
   },
   {
    "ko": "교환 강성",
    "en": "exchange stiffness",
    "abbr": "",
    "def": "자화 방향이 공간에서 변할 때 드는 교환 에너지의 세기 \\(A\\)(J/m). 에너지 밀도 \\(A(\\nabla\\theta)^2\\).",
    "chapters": [
     "magnetism#domains"
    ]
   },
   {
    "ko": "교환 상호작용",
    "en": "exchange interaction",
    "abbr": "",
    "def": "파울리 원리가 공간 파동 함수를 스핀에 묶어 쿨롱 에너지가 스핀 방향에 따라 달라지는 효과. 유효하게 \\(-2J\\,\\vec S_i\\cdot\\vec S_j\\)로 쓴다.",
    "chapters": [
     "magnetism#exchange"
    ]
   },
   {
    "ko": "구조 인자",
    "en": "structure factor",
    "abbr": "",
    "def": "단위 셀 원자들의 산란파를 위상까지 더한 \\(F_{hkl} = \\sum_j f_j e^{2\\pi i(hx_j+ky_j+lz_j)}\\). 회절 세기는 \\(|F_{hkl}|^2\\)에 비례한다.",
    "chapters": [
     "reciprocal-diffraction#structure"
    ]
   },
   {
    "ko": "국소장",
    "en": "local field",
    "abbr": "",
    "def": "원자 자리에 실제로 걸리는 전기장. 외부 전하와 다른 모든 쌍극자의 장을 합한 것으로, 입방 대칭에서 \\(\\vec E_{loc} = \\vec E + \\vec P/3\\varepsilon_0\\)이다.",
    "chapters": [
     "dielectric-optical#local-field"
    ]
   },
   {
    "ko": "군속도",
    "en": "group velocity",
    "abbr": "",
    "def": "파속의 포락선, 곧 에너지와 정보가 움직이는 속도 \\(v_g = d\\omega/dk\\). 포논은 장파장에서 음속과 같고 영역 경계에서 0이 되며, 띠 전자는 \\(\\vec v = \\hbar^{-1}\\nabla_{\\vec k}E\\)로 등에너지면에 수직이다.",
    "chapters": [
     "phonons#zone"
    ]
   },
   {
    "ko": "궤도 모멘트 소멸",
    "en": "orbital quenching",
    "abbr": "",
    "def": "결정장이 3d 궤도를 실함수 꼴로 고정해 \\(\\langle L_z\\rangle = 0\\)이 되는 현상. 그래서 3d 이온의 모멘트는 스핀만의 값에 가깝다.",
    "chapters": [
     "magnetism#moments"
    ]
   },
   {
    "ko": "그뤼나이젠 매개변수",
    "en": "Grüneisen parameter",
    "abbr": "",
    "def": "부피 변화에 대한 포논 진동수의 민감도 \\(\\gamma = -d\\ln\\omega/d\\ln V\\). 선팽창 계수는 \\(\\alpha = \\gamma C_V/(3BV_m)\\)이다.",
    "chapters": [
     "thermal-properties#expansion"
    ]
   },
   {
    "ko": "금속 결합",
    "en": "metallic bond",
    "abbr": "",
    "def": "바깥 전자가 결정 전체로 퍼져 양이온들을 함께 묶는 결합. 방향성이 없고 전기·열 전도가 좋다.",
    "chapters": [
     "bonding-elasticity#bond-types"
    ]
   },
   {
    "ko": "기본 단위 셀",
    "en": "primitive unit cell",
    "abbr": "",
    "def": "기본 벡터가 만드는 평행육면체로, 격자점이 정확히 하나 들어 있고 부피는 \\(|\\vec a_1\\cdot(\\vec a_2\\times\\vec a_3)|\\)이다. FCC의 기본 셀 부피는 \\(a^3/4\\)이다.",
    "chapters": [
     "crystal-structure#lattice"
    ]
   },
   {
    "ko": "기본 벡터",
    "en": "primitive vectors",
    "abbr": "",
    "def": "정수 조합으로 모든 격자점에 닿게 하는 세 벡터 \\(\\vec a_1, \\vec a_2, \\vec a_3\\). 고르는 방법은 여럿이지만 만드는 셀의 부피는 같다.",
    "chapters": [
     "crystal-structure#lattice"
    ]
   },
   {
    "ko": "기저",
    "en": "basis",
    "abbr": "",
    "def": "각 격자점에 똑같이 붙는 원자 또는 원자 묶음. 결정 구조 = 격자 + 기저이며, 실리콘은 FCC 격자에 원자 2개짜리 기저를 붙인 것이다.",
    "chapters": [
     "crystal-structure#lattice"
    ]
   },
   {
    "ko": "깊은 준위",
    "en": "deep level",
    "abbr": "",
    "def": "띠 끝에서 \\(k_BT\\)보다 훨씬 멀리, 띠 간격 가운데 가까이 놓인 불순물·결함 준위. 캐리어를 거의 내놓지 않고 함정이나 SRH 재결합·생성 중심이 되어 수명을 줄인다(예: Si의 Fe, Au).",
    "chapters": [
     "crystal-defects#levels"
    ]
   },
   {
    "ko": "깎은 팔면체",
    "en": "truncated octahedron",
    "abbr": "",
    "def": "정팔면체의 꼭짓점 여섯 개를 잘라 낸 다면체로 정사각형 면 6개와 정육각형 면 8개를 가진다. fcc 결정(Si, Ge, GaAs, Cu)의 제1 브릴루앙 영역 모양이다.",
    "chapters": [
     "reciprocal-diffraction#brillouin"
    ]
   },
   {
    "ko": "나사 전위",
    "en": "screw dislocation",
    "abbr": "",
    "def": "버거스 벡터가 전위선에 나란한 전위. 원자면이 전위선을 축으로 나선 계단을 이룬다.",
    "chapters": [
     "crystal-defects#dislocations"
    ]
   },
   {
    "ko": "내부 전위",
    "en": "built-in potential",
    "abbr": "",
    "def": "평형 pn 접합의 n쪽과 p쪽 중성 영역 사이 전위 차 \\(V_{bi} = (k_BT/q)\\ln(N_AN_D/n_i^2)\\). 떼어 놓았을 때 두 페르미 준위의 차이와 같다.",
    "chapters": [
     "junctions#pn-bands"
    ]
   },
   {
    "ko": "내인성 적층 결함",
    "en": "intrinsic stacking fault",
    "abbr": "",
    "def": "쌓기 순서에서 원자층 하나가 빠진 적층 결함. 공공이 면에 모여 무너지면 생긴다.",
    "chapters": [
     "crystal-defects#planar"
    ]
   },
   {
    "ko": "넬 온도",
    "en": "Néel temperature",
    "abbr": "",
    "def": "반강자성(또는 페리자성) 질서가 사라지는 온도 \\(T_N\\). MnO 116 K, NiO 525 K.",
    "chapters": [
     "magnetism#order"
    ]
   },
   {
    "ko": "노치",
    "en": "notch",
    "abbr": "",
    "def": "300 mm 웨이퍼 가장자리에 판 작은 V자 홈으로, (100) 웨이퍼에서는 ⟨110⟩ 방향을 표시해 노광·다이 배열의 기준이 된다.",
    "chapters": [
     "crystal-structure#planes"
    ]
   },
   {
    "ko": "다이아몬드 구조",
    "en": "diamond structure",
    "abbr": "",
    "def": "FCC 격자에 기저 \\(\\{(0,0,0), (\\tfrac14,\\tfrac14,\\tfrac14)a\\}\\)를 붙인 구조로, FCC 두 벌을 몸대각선 ¼만큼 어긋나게 겹친 것이다. 셀당 8원자, 정사면체 결합. C, Si, Ge.",
    "chapters": [
     "crystal-structure#compounds"
    ]
   },
   {
    "ko": "다중도",
    "en": "multiplicity",
    "abbr": "",
    "def": "같은 면 간격을 가진 등가 면 \\(\\{hkl\\}\\)의 수. 입방정에서 {100} 6, {110} 12, {111} 8, {311} 24이며, 분말 회절 세기에 곱해진다.",
    "chapters": [
     "reciprocal-diffraction#powder"
    ]
   },
   {
    "ko": "단순 입방",
    "en": "simple cubic",
    "abbr": "",
    "def": "정육면체 꼭짓점에만 격자점이 있는 입방 격자. 셀당 1개, 배위수 6, 채움률 52%이며 원소로는 폴로늄뿐이다.",
    "chapters": [
     "crystal-structure#cubic"
    ]
   },
   {
    "ko": "단원자 사슬",
    "en": "monatomic chain",
    "abbr": "",
    "def": "같은 질량의 원자가 일정한 간격으로 늘어서 이웃끼리 용수철로 이어진 1차원 결정 모형. 분산 관계는 \\(\\omega = 2\\sqrt{C/M}\\,|\\sin(ka/2)|\\)이다.",
    "chapters": [
     "phonons#chain"
    ]
   },
   {
    "ko": "단전자 트랜지스터",
    "en": "single-electron transistor, SET",
    "abbr": "",
    "def": "두 터널 장벽 사이의 섬에 게이트를 붙여 전자를 하나씩 통과시키는 트랜지스터. 게이트 전압 \\(e/C_g\\)마다 전류 봉우리가 생긴다.",
    "chapters": [
     "nanostructures#single-electron"
    ]
   },
   {
    "ko": "단측 접합",
    "en": "one-sided junction",
    "abbr": "",
    "def": "한쪽 도핑이 다른 쪽보다 훨씬 높은 접합(p⁺n, n⁺p). 공핍층과 전압 강하가 거의 모두 낮은 도핑 쪽에 생긴다.",
    "chapters": [
     "junctions#depletion"
    ]
   },
   {
    "ko": "대칭점",
    "en": "high-symmetry point",
    "abbr": "",
    "def": "브릴루앙 영역 안의 대칭이 높은 점. fcc 영역의 Γ, X, L, K, U, W처럼 기호로 부르고 띠 구조도의 가로축 눈금이 된다.",
    "chapters": [
     "band-structure#semiconductors"
    ]
   },
   {
    "ko": "도너",
    "en": "donor",
    "abbr": "",
    "def": "반도체에 전자를 내놓는 불순물(주개). 실리콘에서는 P·As·Sb 같은 5족 원소로, 전도대 바로 아래에 준위를 만든다.",
    "chapters": [
     "carrier-statistics#dopants"
    ]
   },
   {
    "ko": "동결 영역",
    "en": "freeze-out region",
    "abbr": "",
    "def": "온도가 낮아 도너(억셉터)가 캐리어를 다시 붙잡아 \\(n \\ll N_D\\)인 영역. 아레니우스 기울기가 \\(E_d/2\\)(보상 시 \\(E_d\\))다.",
    "chapters": [
     "carrier-statistics#regimes"
    ]
   },
   {
    "ko": "드루드 모형",
    "en": "Drude model",
    "abbr": "",
    "def": "금속의 전도 전자를 이온 사이를 날아다니며 평균 시간 \\(\\tau\\)마다 충돌하는 고전 기체로 보는 1900년의 모형. 옴의 법칙 \\(\\sigma = ne^2\\tau/m\\)을 설명한다.",
    "chapters": [
     "free-electron#drude"
    ]
   },
   {
    "ko": "드루드 유전 함수",
    "en": "Drude dielectric function",
    "abbr": "",
    "def": "자유 전자의 유전 함수 \\(\\varepsilon = \\varepsilon_\\infty - \\omega_p^2/(\\omega^2 + i\\gamma\\omega)\\). 로런츠 모형에서 복원력을 0으로 둔 것이다.",
    "chapters": [
     "dielectric-optical#metals"
    ]
   },
   {
    "ko": "등가 산화막 두께",
    "en": "equivalent oxide thickness, EOT",
    "abbr": "",
    "def": "high-k 막과 같은 단위 면적 정전 용량을 주는 SiO₂ 두께 \\(\\text{EOT} = t_{hk}(3.9/\\varepsilon_{hk})\\). 계면층이 있으면 그 두께를 더한다.",
    "chapters": [
     "dielectric-optical#polarization"
    ]
   },
   {
    "ko": "등가면",
    "en": "equivalent planes",
    "abbr": "",
    "def": "결정의 대칭 조작으로 서로 겹치는 면들의 집합으로, 중괄호 \\(\\{hkl\\}\\)로 쓴다. 입방정 {100}은 (100), (010), (001)과 그 반대면이다.",
    "chapters": [
     "crystal-structure#miller"
    ]
   },
   {
    "ko": "등분배 정리",
    "en": "equipartition theorem",
    "abbr": "",
    "def": "고전 열평형에서 에너지의 제곱항 하나마다 평균 \\(\\tfrac12 k_BT\\)가 배분된다는 정리. 고체 원자 하나는 제곱항 6개로 \\(3k_BT\\)를 가진다.",
    "chapters": [
     "thermal-properties#dulong-petit"
    ]
   },
   {
    "ko": "등에너지선",
    "en": "constant-energy contour",
    "abbr": "",
    "def": "2차원 \\(\\vec k\\) 공간에서 에너지가 같은 점들을 이은 선. 3차원에서는 등에너지면이 된다.",
    "chapters": [
     "band-structure#tight-binding"
    ]
   },
   {
    "ko": "디랙 원뿔",
    "en": "Dirac cone",
    "abbr": "",
    "def": "두 띠가 한 점에서 만나 에너지가 \\(E = \\pm\\hbar v_F|\\vec q|\\)로 거리에 정비례하는 원뿔 모양의 분산. 그래핀의 K, K′ 근처에서 나타난다.",
    "chapters": [
     "band-structure#graphene"
    ]
   },
   {
    "ko": "디랙점",
    "en": "Dirac point",
    "abbr": "",
    "def": "디랙 원뿔의 꼭짓점, 곧 두 띠가 간격 없이 만나는 \\(\\vec k\\)점. 그래핀에서는 브릴루앙 영역 꼭짓점 K, K′이다.",
    "chapters": [
     "band-structure#graphene"
    ]
   },
   {
    "ko": "디바이 온도",
    "en": "Debye temperature",
    "abbr": "",
    "def": "디바이 차단 진동수를 온도로 나타낸 값 \\(\\Theta_D = \\hbar\\omega_D/k_B\\). Si 645 K, Cu 343 K, 다이아몬드 2230 K로, 이보다 낮은 온도에서 비열이 고전 값보다 작아진다.",
    "chapters": [
     "thermal-properties#debye"
    ]
   },
   {
    "ko": "디바이 차단 진동수",
    "en": "Debye cutoff frequency",
    "abbr": "",
    "def": "디바이 모형에서 포논 진동수의 최댓값 \\(\\omega_D = vk_D\\). 그 위로는 모드가 없다고 본다.",
    "chapters": [
     "thermal-properties#debye"
    ]
   },
   {
    "ko": "디바이 파수",
    "en": "Debye wave number",
    "abbr": "",
    "def": "모드 수가 원자 수와 같아지도록 k 공간의 구를 자르는 반지름 \\(k_D = (6\\pi^2 n)^{1/3}\\).",
    "chapters": [
     "thermal-properties#debye"
    ]
   },
   {
    "ko": "디바이–월러 인자",
    "en": "Debye–Waller factor",
    "abbr": "",
    "def": "원자의 열진동이 산란 위상을 흐려 회절 세기를 줄이는 인자 \\(e^{-2Bs^2}\\)(\\(B = 8\\pi^2\\langle u^2\\rangle\\), \\(s = \\sin\\theta/\\lambda\\)). 고각 반사와 고온에서 효과가 크다.",
    "chapters": [
     "reciprocal-diffraction#structure"
    ]
   },
   {
    "ko": "뜨거운 전자",
    "en": "hot electrons",
    "abbr": "",
    "def": "강한 전기장에서 에너지를 얻어 평균 에너지가 격자 열에너지보다 높아진 전자. 그 평균 에너지를 전자 온도 \\(T_e\\)로 나타낸다.",
    "chapters": [
     "carrier-transport#highfield"
    ]
   },
   {
    "ko": "띠 간격 축소",
    "en": "bandgap narrowing",
    "abbr": "",
    "def": "고농도 도핑에서 캐리어 간 교환·상관 에너지와 이온과의 상호작용으로 띠 간격이 줄어드는 현상(BGN). 유효 진성 농도를 \\(n_{i,\\text{eff}}^2 = n_i^2e^{\\Delta E_g/kT}\\)로 키운다.",
    "chapters": [
     "carrier-statistics#degenerate"
    ]
   },
   {
    "ko": "띠 어긋남",
    "en": "band offset",
    "abbr": "",
    "def": "이종 접합 계면에서 전도대·가전자대 끝의 계단 \\(\\Delta E_c, \\Delta E_v\\). 합이 \\(\\Delta E_g\\)다.",
    "chapters": [
     "junctions#hetero"
    ]
   },
   {
    "ko": "라만 산란",
    "en": "Raman scattering",
    "abbr": "",
    "def": "빛이 물질의 진동(광학 포논 등)을 만들거나 흡수하며 진동수가 바뀌어 산란되는 현상. 광자의 파수가 작아 결정에서는 \\(q \\approx 0\\) 포논만 보인다.",
    "chapters": [
     "phonons#scattering"
    ]
   },
   {
    "ko": "라만 이동",
    "en": "Raman shift",
    "abbr": "",
    "def": "입사광과 산란광의 진동수 차이를 파수(cm⁻¹)로 나타낸 값. 실리콘의 Γ점 광학 포논은 상온에서 520.7 cm⁻¹이다.",
    "chapters": [
     "phonons#scattering"
    ]
   },
   {
    "ko": "라우에 조건",
    "en": "Laue condition",
    "abbr": "",
    "def": "회절이 일어나는 조건 \\(\\vec k' - \\vec k = \\vec G\\): 산란 벡터가 역격자 벡터와 같아야 한다. 탄성 산란 \\(|\\vec k'| = |\\vec k|\\)와 묶으면 브래그 법칙과 같다.",
    "chapters": [
     "reciprocal-diffraction#reciprocal"
    ]
   },
   {
    "ko": "란다우 이론",
    "en": "Landau theory",
    "abbr": "",
    "def": "자유 에너지를 질서 변수(분극)의 거듭제곱으로 전개해 상전이를 다루는 현상론. \\(F = \\tfrac12\\alpha_0(T - T_c)P^2 + \\tfrac14\\beta P^4 - EP\\).",
    "chapters": [
     "dielectric-optical#ferroelectrics"
    ]
   },
   {
    "ko": "란다우 준위",
    "en": "Landau level",
    "abbr": "",
    "def": "자기장 속 2차원 전자의 양자화된 사이클로트론 에너지 \\(\\hbar\\omega_c(n + \\tfrac12)\\), \\(\\omega_c = eB/m^*\\). 준위 하나가 스핀당 \\(eB/h\\)의 면밀도를 담는다.",
    "chapters": [
     "nanostructures#quantum-hall"
    ]
   },
   {
    "ko": "란다우어 식",
    "en": "Landauer formula",
    "abbr": "",
    "def": "도체의 전도도를 모드별 투과 확률의 합으로 쓰는 식 \\(G = (2e^2/h)\\sum T_n\\).",
    "chapters": [
     "nanostructures#ballistic"
    ]
   },
   {
    "ko": "란데 g 인자",
    "en": "Landé g-factor",
    "abbr": "",
    "def": "총각운동량 \\(J\\)와 자기 모멘트를 잇는 인자 \\(g_J = \\tfrac32 + [S(S+1) - L(L+1)]/2J(J+1)\\). 순수 스핀이면 2, 순수 궤도면 1이다.",
    "chapters": [
     "magnetism#moments"
    ]
   },
   {
    "ko": "레너드–존스 퍼텐셜",
    "en": "Lennard-Jones potential",
    "abbr": "",
    "def": "두 원자 사이 퍼텐셜 \\(U = 4\\varepsilon[(\\sigma/r)^{12} - (\\sigma/r)^6]\\). 평형 거리 \\(2^{1/6}\\sigma\\), 결합 에너지 \\(\\varepsilon\\), 곡률 \\(72\\varepsilon/r_0^2\\).",
    "chapters": [
     "bonding-elasticity#lj"
    ]
   },
   {
    "ko": "로런츠 장",
    "en": "Lorentz field",
    "abbr": "",
    "def": "원자 둘레에 판 가상의 구 벽에 드러난 속박 전하가 구 중심에 만드는 장 \\(\\vec P/3\\varepsilon_0\\).",
    "chapters": [
     "dielectric-optical#local-field"
    ]
   },
   {
    "ko": "로런츠 진동자 모형",
    "en": "Lorentz oscillator model",
    "abbr": "",
    "def": "전하를 용수철(복원 진동수 \\(\\omega_0\\))과 마찰(감쇠 \\(\\gamma\\))에 묶인 입자로 보아 유전 함수 \\(\\varepsilon = \\varepsilon_\\infty + S/(\\omega_0^2 - \\omega^2 - i\\gamma\\omega)\\)를 얻는 모형.",
    "chapters": [
     "dielectric-optical#lorentz"
    ]
   },
   {
    "ko": "로렌츠 수",
    "en": "Lorenz number",
    "abbr": "",
    "def": "비데만–프란츠 법칙의 상수 \\(L = (\\pi^2/3)(k_B/e)^2 = 2.44\\times10^{-8}\\) W·Ω/K².",
    "chapters": [
     "free-electron#transport"
    ]
   },
   {
    "ko": "리댄–삭스–텔러 관계",
    "en": "Lyddane–Sachs–Teller relation",
    "abbr": "",
    "def": "극성 결정의 LO·TO 포논 진동수와 정적·고주파 유전율의 관계 \\(\\omega_{LO}^2/\\omega_{TO}^2 = \\varepsilon_s/\\varepsilon_\\infty\\).",
    "chapters": [
     "dielectric-optical#optical"
    ]
   },
   {
    "ko": "리처드슨 상수",
    "en": "Richardson constant",
    "abbr": "",
    "def": "열전자 방출 식의 앞 인자 \\(A^* = 4\\pi qm^*k_B^2/h^3 = 120(m^*/m)\\) A/(cm²K²). n-Si 약 112.",
    "chapters": [
     "junctions#schottky"
    ]
   },
   {
    "ko": "리처드슨–더시먼 식",
    "en": "Richardson–Dushman equation",
    "abbr": "",
    "def": "열전자 방출 전류 밀도 \\(J = AT^2e^{-W/k_BT}\\), \\(A = 4\\pi mek_B^2/h^3 = 120\\) A/(cm²·K²).",
    "chapters": [
     "free-electron#work-function"
    ]
   },
   {
    "ko": "마델룽 상수",
    "en": "Madelung constant",
    "abbr": "",
    "def": "이온 결정에서 한 이온이 다른 모든 이온과 맺는 쿨롱 에너지를 \\(-Mq^2/4\\pi\\varepsilon_0R\\)로 쓸 때의 구조 상수. NaCl 1.7476, 1차원 사슬 \\(2\\ln2\\).",
    "chapters": [
     "bonding-elasticity#ionic"
    ]
   },
   {
    "ko": "마야다스–샤츠케스 모형",
    "en": "Mayadas–Shatzkes model",
    "abbr": "",
    "def": "간격 \\(D\\)로 늘어선 결정립계가 반사 확률 \\(R\\)로 전자를 되튕길 때 늘어나는 비저항을 계산한 모형.",
    "chapters": [
     "free-electron#size-effect"
    ]
   },
   {
    "ko": "마티센 규칙",
    "en": "Matthiessen's rule",
    "abbr": "",
    "def": "서로 독립인 산란 기구의 충돌률 \\(1/\\tau\\)가 더해진다는 근사. 금속에서는 \\(\\rho = \\rho_0 + \\rho_{ph}(T)\\), 반도체에서는 \\(1/\\mu = \\sum_i 1/\\mu_i\\)로 쓰며, 기구마다 에너지 의존이 다르면 조금 어긋난다.",
    "chapters": [
     "free-electron#transport"
    ]
   },
   {
    "ko": "면 밀도",
    "en": "planar density",
    "abbr": "",
    "def": "단위 넓이당 개수. 결정면에서는 원자층 하나의 넓이당 원자 수(실리콘 (100) 6.78, (110) 9.59, (111) 7.83 ×10¹⁴ cm⁻²), 2차원 전자 기체에서는 넓이당 전자 수 \\(n_s\\)(cm⁻²)를 뜻한다.",
    "chapters": [
     "crystal-structure#planes"
    ]
   },
   {
    "ko": "면간 거리",
    "en": "interplanar spacing",
    "abbr": "",
    "def": "같은 \\((hkl)\\) 족의 이웃한 평행 격자면 사이 거리. 입방정에서 \\(d_{hkl} = a/\\sqrt{h^2+k^2+l^2}\\)이며 브래그 법칙의 \\(d\\)다.",
    "chapters": [
     "crystal-structure#planes"
    ]
   },
   {
    "ko": "면심 입방",
    "en": "face-centered cubic",
    "abbr": "",
    "def": "정육면체 꼭짓점과 여섯 면 중심에 격자점이 있는 입방 격자. 셀당 4개, 배위수 12, 채움률 74%이며 조밀 층의 ABC 쌓기와 같다.",
    "chapters": [
     "crystal-structure#cubic"
    ]
   },
   {
    "ko": "면저항",
    "en": "sheet resistance",
    "abbr": "",
    "def": "얇은 막의 비저항을 두께로 나눈 값 \\(R_s = \\rho/t\\)(단위 Ω/□). 정사각형 한 칸의 저항이라 칸의 크기와 무관하며, 4탐침이나 반 데르 포 방법으로 잰다.",
    "chapters": [
     "electron-dynamics#vdp"
    ]
   },
   {
    "ko": "모트 전이",
    "en": "Mott transition",
    "abbr": "",
    "def": "불순물 농도가 \\(N^{1/3}a_B^* \\approx 0.26\\)을 넘어 불순물 띠가 전도대와 합쳐지며 반도체가 금속성이 되는 금속–절연체 전이. Si:P에서 약 \\(3.7\\times10^{18}\\) cm⁻³.",
    "chapters": [
     "carrier-statistics#degenerate"
    ]
   },
   {
    "ko": "무거운 정공",
    "en": "heavy hole",
    "abbr": "",
    "def": "가전자대 꼭대기(Γ)에서 만나는 띠 가운데 곡률이 작은 띠의 정공. Si에서 평균 약 \\(0.49\\,m_e\\).",
    "chapters": [
     "band-structure#semiconductors"
    ]
   },
   {
    "ko": "문턱 전압",
    "en": "threshold voltage",
    "abbr": "",
    "def": "표면이 강반전(\\(\\psi_s = 2\\phi_F\\))에 이르는 게이트 전압 \\(V_T = V_{FB} + 2\\phi_F + \\sqrt{2\\varepsilon_sqN_A2\\phi_F}/C_{ox}\\).",
    "chapters": [
     "junctions#mos"
    ]
   },
   {
    "ko": "미끄럼 운동",
    "en": "glide",
    "abbr": "",
    "def": "전위가 미끄럼면 안에서 움직이는 것. 원자 확산이 필요 없다.",
    "chapters": [
     "crystal-defects#dislocations"
    ]
   },
   {
    "ko": "미끄럼계",
    "en": "slip system",
    "abbr": "",
    "def": "미끄럼면과 그 안의 미끄럼 방향의 조합. 실리콘은 {111}⟨110⟩ 12개다.",
    "chapters": [
     "crystal-defects#dislocations"
    ]
   },
   {
    "ko": "미끄럼면",
    "en": "slip plane",
    "abbr": "",
    "def": "전위가 쉽게 움직이는 결정면. 원자가 가장 빽빽하고 면 간격이 넓은 면으로, 실리콘은 {111}이다.",
    "chapters": [
     "crystal-defects#dislocations"
    ]
   },
   {
    "ko": "미니띠",
    "en": "miniband",
    "abbr": "",
    "def": "초격자의 우물 사이 터널링으로 생긴 폭 수십 meV 남짓의 좁은 띠.",
    "chapters": [
     "electron-dynamics#bloch"
    ]
   },
   {
    "ko": "밀러 지수",
    "en": "Miller indices",
    "abbr": "",
    "def": "결정면이 세 축을 자르는 절편(셀 길이 단위)의 역수를 가장 작은 정수로 맞춘 \\((hkl)\\). 입방정에서 \\((hkl)\\) 면은 \\([hkl]\\) 방향에 수직이다.",
    "chapters": [
     "crystal-structure#miller"
    ]
   },
   {
    "ko": "밀러–브라베 지수",
    "en": "Miller–Bravais indices",
    "abbr": "",
    "def": "육방정에서 바닥면 세 축 \\(\\vec a_1, \\vec a_2, \\vec a_3\\)과 \\(\\vec c\\)를 써서 면을 \\((hkil)\\), \\(i = -(h+k)\\)로 나타내는 4지수 표기. 대칭으로 같은 면이 같은 숫자의 순열로 보인다.",
    "chapters": [
     "crystal-structure#miller"
    ]
   },
   {
    "ko": "바르시니 식",
    "en": "Varshni equation",
    "abbr": "",
    "def": "띠 간격의 온도 의존을 맞추는 경험식 \\(E_g(T) = E_g(0) - \\alpha T^2/(T+\\beta)\\). 실리콘은 \\(E_g(0) = 1.170\\) eV, \\(\\alpha = 4.73\\times10^{-4}\\) eV/K, \\(\\beta = 636\\) K.",
    "chapters": [
     "carrier-statistics#intrinsic"
    ]
   },
   {
    "ko": "반 데르 포 방법",
    "en": "van der Pauw method",
    "abbr": "",
    "def": "두께가 고른 임의 모양 박막의 가장자리 네 접점으로 \\(e^{-\\pi R_A/R_s} + e^{-\\pi R_B/R_s} = 1\\)을 풀어 면저항을 재고, 대각선 홀 측정으로 면농도와 이동도를 얻는 방법.",
    "chapters": [
     "electron-dynamics#vdp"
    ]
   },
   {
    "ko": "반 채움",
    "en": "half filling",
    "abbr": "",
    "def": "띠 하나에 셀당 전자가 1개(스핀 포함 자리의 절반) 들어 있는 상태. 2차원 정사각 격자 강결합 띠에서는 페르미 선이 마름모가 된다.",
    "chapters": [
     "band-structure#tight-binding"
    ]
   },
   {
    "ko": "반 호프 특이점",
    "en": "van Hove singularity",
    "abbr": "",
    "def": "군속도가 0인 곳에서 상태 밀도가 발산하거나 꺾이는 점. 1차원 사슬에서는 최대 진동수에서 \\(g \\propto 1/\\sqrt{\\omega_m^2-\\omega^2}\\)로 발산한다.",
    "chapters": [
     "thermal-properties#dos"
    ]
   },
   {
    "ko": "반강자성",
    "en": "antiferromagnetism",
    "abbr": "",
    "def": "교환 상수가 음수여서 두 부격자의 스핀이 반대로 정렬해 알짜 자화가 0인 자기 질서.",
    "chapters": [
     "magnetism#order"
    ]
   },
   {
    "ko": "반데르발스 결합",
    "en": "van der Waals bond",
    "abbr": "",
    "def": "순간 쌍극자와 그것이 유도한 쌍극자 사이의 약한 인력(\\(\\propto -1/r^6\\))에 의한 결합. 비활성 기체 결정과 분자 결정을 묶는다.",
    "chapters": [
     "bonding-elasticity#bond-types"
    ]
   },
   {
    "ko": "반복 영역 그림",
    "en": "repeated zone scheme",
    "abbr": "",
    "def": "축소 영역 그림을 역격자 벡터마다 되풀이해 모든 \\(k\\)에 그린 그림. 띠가 \\(k\\)의 주기 함수임을 보여 준다.",
    "chapters": [
     "band-structure#zones"
    ]
   },
   {
    "ko": "반사율",
    "en": "reflectance",
    "abbr": "",
    "def": "입사 세기에 대한 반사 세기의 비. 수직 입사에서 \\(R = ((n-1)^2 + \\kappa^2)/((n+1)^2 + \\kappa^2)\\).",
    "chapters": [
     "dielectric-optical#optical"
    ]
   },
   {
    "ko": "반스토크스 산란",
    "en": "anti-Stokes scattering",
    "abbr": "",
    "def": "산란광이 이미 있던 포논 하나를 흡수해 \\(\\hbar\\omega\\)만큼 에너지를 얻는 라만 산란. 세기는 \\(\\langle n\\rangle\\)에 비례해 저온에서 사라진다.",
    "chapters": [
     "phonons#scattering"
    ]
   },
   {
    "ko": "반자성",
    "en": "diamagnetism",
    "abbr": "",
    "def": "자기장을 켤 때 유도되는 궤도 전류가 자기장과 반대 모멘트를 만들어 \\(\\chi < 0\\)이 되는 성질. 모든 물질에 있다.",
    "chapters": [
     "magnetism#dia-para"
    ]
   },
   {
    "ko": "배열 엔트로피",
    "en": "configurational entropy",
    "abbr": "",
    "def": "결함을 격자 자리에 놓는 방법의 수 \\(W\\)에서 오는 엔트로피 \\(k\\ln W\\). 결함을 열평형에서 존재하게 만드는 원인이다.",
    "chapters": [
     "crystal-defects#equilibrium"
    ]
   },
   {
    "ko": "배위수",
    "en": "coordination number",
    "abbr": "",
    "def": "한 원자를 둘러싼 최근접 원자의 수. SC 6, BCC 8, FCC·HCP 12, 다이아몬드 구조 4다.",
    "chapters": [
     "crystal-structure#cubic"
    ]
   },
   {
    "ko": "버거스 벡터",
    "en": "Burgers vector",
    "abbr": "",
    "def": "버거스 회로가 닫히지 않는 틈의 벡터 \\(\\vec b\\). 전위의 종류와 세기를 나타내며 전위선을 따라 보존된다.",
    "chapters": [
     "crystal-defects#dislocations"
    ]
   },
   {
    "ko": "버거스 회로",
    "en": "Burgers circuit",
    "abbr": "",
    "def": "전위를 둘러싸고 원자에서 원자로 같은 칸 수만큼 오가는 닫힌 경로. 전위를 감싸면 닫히지 않는다.",
    "chapters": [
     "crystal-defects#dislocations"
    ]
   },
   {
    "ko": "벌집 격자",
    "en": "honeycomb lattice",
    "abbr": "",
    "def": "삼각 브라베 격자에 원자 두 개를 기저로 붙인 육각 그물 구조. 그래핀과 h-BN이 이 구조다.",
    "chapters": [
     "band-structure#graphene"
    ]
   },
   {
    "ko": "베가드 법칙",
    "en": "Vegard's law",
    "abbr": "",
    "def": "혼정 \\(A_{1-x}B_x\\)의 격자 상수가 두 끝 물질 값의 조성 가중 평균 \\(a = (1-x)a_A + xa_B\\)이라는 경험 법칙. SiGe는 약간 아래로 휘어 2차 보정항을 더한다.",
    "chapters": [
     "reciprocal-diffraction#hrxrd"
    ]
   },
   {
    "ko": "벽개",
    "en": "cleavage",
    "abbr": "",
    "def": "결정이 특정 결정면을 따라 평평하게 쪼개지는 성질. 실리콘은 끊긴 결합이 가장 적은 {111}, 다음으로 {110}을 따라 쪼개진다.",
    "chapters": [
     "crystal-structure#planes"
    ]
   },
   {
    "ko": "변조 도핑",
    "en": "modulation doping",
    "abbr": "",
    "def": "넓은 간격 층만 도핑해 전자를 도핑하지 않은 좁은 간격 층으로 옮겨, 전자와 이온화 불순물을 공간적으로 떼어 놓는 방법.",
    "chapters": [
     "junctions#hetero"
    ]
   },
   {
    "ko": "변형 텐서",
    "en": "strain tensor",
    "abbr": "",
    "def": "변위 기울기의 대칭 부분 \\(\\varepsilon_{ij} = \\tfrac12(\\partial u_i/\\partial x_j + \\partial u_j/\\partial x_i)\\). 길이와 각도의 변화를 담고 회전은 뺀다.",
    "chapters": [
     "bonding-elasticity#stress-strain"
    ]
   },
   {
    "ko": "변형 퍼텐셜",
    "en": "deformation potential",
    "abbr": "",
    "def": "변형 텐서 한 단위당 띠 끝 에너지의 이동(eV). Si 전도대의 단축 변형 퍼텐셜 \\(\\Xi_u\\)는 약 9 eV다.",
    "chapters": [
     "band-structure#strain"
    ]
   },
   {
    "ko": "보상",
    "en": "compensation",
    "abbr": "",
    "def": "도너와 억셉터가 함께 있어 도너 전자가 억셉터를 먼저 채우고, 순 캐리어가 차이 \\(|N_D - N_A|\\)만 남는 현상.",
    "chapters": [
     "carrier-statistics#compensation"
    ]
   },
   {
    "ko": "보상비",
    "en": "compensation ratio",
    "abbr": "",
    "def": "소수 불순물 농도와 다수 불순물 농도의 비 \\(K = N_A/N_D\\)(n형).",
    "chapters": [
     "carrier-statistics#compensation"
    ]
   },
   {
    "ko": "보스–아인슈타인 점유수",
    "en": "Bose–Einstein occupation",
    "abbr": "",
    "def": "진동수 \\(\\omega\\)인 모드에 들어 있는 평균 포논 수 \\(\\langle n\\rangle = 1/(e^{\\hbar\\omega/k_BT}-1)\\). 포논은 수가 보존되지 않아 화학 퍼텐셜이 0이다.",
    "chapters": [
     "thermal-properties#einstein"
    ]
   },
   {
    "ko": "보어 마그네톤",
    "en": "Bohr magneton",
    "abbr": "",
    "def": "전자 자기 모멘트의 자연 단위 \\(\\mu_B = e\\hbar/2m_e = 9.274\\times10^{-24}\\) J/T.",
    "chapters": [
     "magnetism#moments"
    ]
   },
   {
    "ko": "보자력",
    "en": "coercivity",
    "abbr": "",
    "def": "포화시킨 자성체의 자화를 0으로 되돌리는 데 필요한 반대 방향 자기장 \\(H_c\\).",
    "chapters": [
     "magnetism#domains"
    ]
   },
   {
    "ko": "복사 재결합",
    "en": "radiative recombination",
    "abbr": "",
    "def": "전도대 전자가 가전자대 정공으로 곧장 떨어지며 띠 간격 에너지를 광자로 내놓는 재결합. 직접 띠 간격 반도체에서 빠르다.",
    "chapters": [
     "recombination#radiative"
    ]
   },
   {
    "ko": "복사 재결합 계수",
    "en": "radiative recombination coefficient",
    "abbr": "",
    "def": "복사 재결합률 \\(R = B(np - n_i^2)\\)의 비례 계수 \\(B\\)(cm³/s). Si 약 \\(4.7\\times10^{-15}\\), GaAs 약 \\(7\\times10^{-10}\\)이다.",
    "chapters": [
     "recombination#radiative"
    ]
   },
   {
    "ko": "복소 굴절률",
    "en": "complex refractive index",
    "abbr": "",
    "def": "\\(\\tilde n = n + i\\kappa = \\sqrt{\\varepsilon}\\). 실수부는 위상 속도, 허수부는 감쇠를 정한다.",
    "chapters": [
     "dielectric-optical#optical"
    ]
   },
   {
    "ko": "복소 유전 함수",
    "en": "complex dielectric function",
    "abbr": "",
    "def": "진동수에 따른 유전율 \\(\\varepsilon(\\omega) = \\varepsilon' + i\\varepsilon''\\). 실수부는 전기장과 같은 위상의 분극(굴절), 허수부는 90° 늦은 분극(흡수)을 나타낸다.",
    "chapters": [
     "dielectric-optical#lorentz"
    ]
   },
   {
    "ko": "부격자",
    "en": "sublattice",
    "abbr": "",
    "def": "기저가 둘 이상인 결정에서 같은 종류의 자리끼리 모은 격자. 그래핀은 A, B 두 부격자로 이루어진다.",
    "chapters": [
     "band-structure#graphene"
    ]
   },
   {
    "ko": "부띠",
    "en": "subband",
    "abbr": "",
    "def": "한 방향으로 갇힌 전자의 양자화 준위마다 생기는 2차원 띠. 반전층에서는 구속 방향 질량이 무거운 골짜기의 부띠가 더 낮다.",
    "chapters": [
     "band-structure#strain"
    ]
   },
   {
    "ko": "부정합 전위",
    "en": "misfit dislocation",
    "abbr": "",
    "def": "격자 상수가 다른 막과 기판의 계면에 놓여 원자면 하나를 더하거나 빼서 격자 불일치 변형을 푸는 전위.",
    "chapters": [
     "bonding-elasticity#strained"
    ]
   },
   {
    "ko": "부피 결함",
    "en": "volume defect",
    "abbr": "",
    "def": "석출물이나 공동처럼 3차원으로 덩어리진 결함.",
    "chapters": [
     "crystal-defects#planar"
    ]
   },
   {
    "ko": "분광 타원 계측",
    "en": "spectroscopic ellipsometry",
    "abbr": "",
    "def": "비스듬히 반사된 편광 빛의 진폭비 \\(\\tan\\Psi\\)와 위상차 \\(\\Delta\\)를 파장별로 재어, 유전 함수 모형으로 박막 두께와 광학 상수를 함께 구하는 계측법.",
    "chapters": [
     "dielectric-optical#optical"
    ]
   },
   {
    "ko": "분극",
    "en": "polarization",
    "abbr": "",
    "def": "단위 부피당 전기 쌍극자 모멘트의 합 \\(\\vec P\\)(C/m²). 유전체 표면에 속박 전하 \\(\\sigma_b = \\vec P\\cdot\\hat n\\)를 만든다.",
    "chapters": [
     "dielectric-optical#polarization"
    ]
   },
   {
    "ko": "분극률",
    "en": "polarizability",
    "abbr": "",
    "def": "원자·분자 하나의 쌍극자와 그 자리 국소장의 비 \\(\\alpha\\): \\(\\vec p = \\alpha\\vec E_{loc}\\). \\(\\alpha/4\\pi\\varepsilon_0\\)은 부피 차원(Å³)이다.",
    "chapters": [
     "dielectric-optical#polarization"
    ]
   },
   {
    "ko": "분리 띠",
    "en": "split-off band",
    "abbr": "",
    "def": "스핀–궤도 결합 때문에 가전자대 꼭대기에서 \\(\\Delta_{so}\\)만큼 내려간 셋째 정공 띠. \\(\\Delta_{so}\\)는 Si 0.044, Ge 0.29, GaAs 0.34 eV.",
    "chapters": [
     "band-structure#semiconductors"
    ]
   },
   {
    "ko": "분산 관계",
    "en": "dispersion relation",
    "abbr": "",
    "def": "파동의 진동수 \\(\\omega\\)와 파수 \\(k\\) 사이의 관계 \\(\\omega(k)\\). 기울기가 군속도, 할선 기울기가 위상 속도다.",
    "chapters": [
     "phonons#chain"
    ]
   },
   {
    "ko": "분수 양자 홀 효과",
    "en": "fractional quantum Hall effect",
    "abbr": "",
    "def": "전자 사이 상호작용으로 \\(\\nu = 1/3, 2/5\\) 같은 분수 채움 인자에서 홀 저항 평탄이 나타나는 현상.",
    "chapters": [
     "nanostructures#quantum-hall"
    ]
   },
   {
    "ko": "분자장",
    "en": "molecular field",
    "abbr": "",
    "def": "바이스가 도입한, 자화에 비례하는 유효 내부 자기장 \\(B_E = \\mu_0\\lambda M\\). 교환 상호작용의 평균을 자기장 단위로 쓴 것이다.",
    "chapters": [
     "magnetism#exchange"
    ]
   },
   {
    "ko": "불순물 띠",
    "en": "impurity band",
    "abbr": "",
    "def": "고농도에서 이웃 불순물 궤도가 겹쳐 날카로운 불순물 준위가 폭을 가진 띠로 퍼진 것.",
    "chapters": [
     "carrier-statistics#degenerate"
    ]
   },
   {
    "ko": "브라베 격자",
    "en": "Bravais lattice",
    "abbr": "",
    "def": "어느 격자점에서 보아도 주위가 방향까지 똑같은 점들의 무한 배열. 2차원에 5가지, 3차원에 14가지가 있다.",
    "chapters": [
     "crystal-structure#lattice"
    ]
   },
   {
    "ko": "브래그 각",
    "en": "Bragg angle",
    "abbr": "",
    "def": "원자면과 입사 빔이 이루는 각 \\(\\theta\\)로, 면 법선과의 각이 아니다. 브래그 법칙 \\(2d\\sin\\theta = n\\lambda\\)를 만족하며, 입사 빔과 회절 빔 사이의 각은 \\(2\\theta\\)다.",
    "chapters": [
     "reciprocal-diffraction#bragg"
    ]
   },
   {
    "ko": "브릴루앙 영역",
    "en": "Brillouin zone",
    "abbr": "",
    "def": "역격자의 위그너–자이츠 셀. 원점과 이웃 역격자점을 잇는 선분의 수직 이등분면으로 둘러싸이며, 그 경계는 브래그 반사가 일어나는 파수 벡터의 자리다.",
    "chapters": [
     "reciprocal-diffraction#brillouin"
    ]
   },
   {
    "ko": "브릴루앙 함수",
    "en": "Brillouin function",
    "abbr": "",
    "def": "\\(2J+1\\)개 준위의 볼츠만 평균으로 얻는 상자성 자화 곡선 \\(B_J(x)\\), \\(x = g_JJ\\mu_BB/k_BT\\). \\(J = 1/2\\)이면 \\(\\tanh x\\)다.",
    "chapters": [
     "magnetism#dia-para"
    ]
   },
   {
    "ko": "블로흐 진동",
    "en": "Bloch oscillation",
    "abbr": "",
    "def": "일정한 전기장 속에서 \\(k\\)가 영역을 되풀이해 지나며 전자가 주기 \\(T_B = h/(eEa)\\), 진폭 \\(W/eE\\)로 제자리에서 진동하는 현상. 산란 시간이 \\(T_B\\)보다 길어야 보인다.",
    "chapters": [
     "electron-dynamics#bloch"
    ]
   },
   {
    "ko": "블로흐 함수",
    "en": "Bloch function",
    "abbr": "",
    "def": "주기 퍼텐셜 속 전자의 고유 상태 \\(\\psi_{n\\vec k} = u_{n\\vec k}(\\vec r)e^{i\\vec k\\cdot\\vec r}\\). \\(u\\)는 격자 주기를 가진 함수이고 \\(\\vec k\\)는 결정 운동량을 나타낸다.",
    "chapters": [
     "band-structure#nfe"
    ]
   },
   {
    "ko": "블로흐–그뤼나이젠 공식",
    "en": "Bloch–Grüneisen formula",
    "abbr": "",
    "def": "포논 산란 비저항의 온도 의존을 주는 식. 높은 온도에서 \\(\\rho \\propto T\\), 낮은 온도에서 \\(\\rho \\propto T^5\\)이다.",
    "chapters": [
     "free-electron#transport"
    ]
   },
   {
    "ko": "비데만–프란츠 법칙",
    "en": "Wiedemann–Franz law",
    "abbr": "",
    "def": "금속의 열전도도와 전기 전도도의 비가 온도에 비례한다는 법칙 \\(\\kappa/\\sigma T = L\\). 같은 전자가 전기와 열을 함께 나르기 때문이다.",
    "chapters": [
     "free-electron#transport"
    ]
   },
   {
    "ko": "비열",
    "en": "specific heat",
    "abbr": "",
    "def": "단위 질량의 온도를 1 K 올리는 데 드는 열(J/(g·K)). 뒬롱–프티 값은 \\(3R/M\\)이다.",
    "chapters": [
     "thermal-properties#dulong-petit"
    ]
   },
   {
    "ko": "비유전율",
    "en": "relative permittivity",
    "abbr": "",
    "def": "\\(\\varepsilon_r = 1 + \\chi = \\varepsilon/\\varepsilon_0\\). 같은 전압에서 축전기의 전하가 진공보다 몇 배 많은지를 나타내며, 공정에서는 k값이라 부른다.",
    "chapters": [
     "dielectric-optical#polarization"
    ]
   },
   {
    "ko": "비조화성",
    "en": "anharmonicity",
    "abbr": "",
    "def": "퍼텐셜이 평형점 근처에서 정확한 포물선이 아니어서 생기는 3차 이상 항의 효과. 열팽창과 포논–포논 산란(열저항)의 원인이다.",
    "chapters": [
     "bonding-elasticity#lj"
    ]
   },
   {
    "ko": "비축퇴",
    "en": "nondegenerate",
    "abbr": "",
    "def": "페르미 준위가 띠 끝에서 \\(3kT\\) 이상 떨어져 있어 점유 확률을 볼츠만 꼬리로 바꿀 수 있는 상태. 이때 \\(n = N_ce^{-(E_c-E_F)/kT}\\)가 성립한다.",
    "chapters": [
     "carrier-statistics#intrinsic"
    ]
   },
   {
    "ko": "빈 격자 모형",
    "en": "empty lattice model",
    "abbr": "",
    "def": "퍼텐셜을 0으로 두고 격자의 주기성만 남긴 모형. 띠는 \\(\\hbar^2|\\vec k-\\vec G|^2/2m\\)을 제1 영역으로 접은 것이고, 실제 띠 구조의 뼈대와 축퇴를 알려 준다.",
    "chapters": [
     "band-structure#zones"
    ]
   },
   {
    "ko": "사이클로트론 공명",
    "en": "cyclotron resonance",
    "abbr": "",
    "def": "전자기파 진동수가 \\(\\omega_c\\)와 같을 때 생기는 공명 흡수. 공명 자기장에서 유효 질량을 직접 읽으며, \\(\\omega_c\\tau = \\mu B > 1\\)이어야 보인다.",
    "chapters": [
     "electron-dynamics#cyclotron"
    ]
   },
   {
    "ko": "사이클로트론 진동수",
    "en": "cyclotron frequency",
    "abbr": "",
    "def": "자기장 속에서 전하가 궤도를 도는 각진동수 \\(\\omega_c = eB/m_c\\).",
    "chapters": [
     "electron-dynamics#cyclotron"
    ]
   },
   {
    "ko": "사이클로트론 질량",
    "en": "cyclotron mass",
    "abbr": "",
    "def": "자기장 속 궤도 주기를 정하는 질량 \\(m_c = (\\hbar^2/2\\pi)\\,\\partial A/\\partial E\\). 포물선 띠에서는 유효 질량과 같다.",
    "chapters": [
     "electron-dynamics#cyclotron"
    ]
   },
   {
    "ko": "삼각 우물",
    "en": "triangular well",
    "abbr": "",
    "def": "한쪽은 높은 장벽, 다른 쪽은 기울기 \\(qF\\)인 퍼텐셜로 된 우물. MOS 반전층의 근사이며 준위는 \\(E_n \\propto F^{2/3}\\)이다.",
    "chapters": [
     "nanostructures#two-deg"
    ]
   },
   {
    "ko": "상승 운동",
    "en": "climb",
    "abbr": "",
    "def": "칼날 전위가 공공이나 격자간 원자를 흡수·방출하며 미끄럼면 밖으로 움직이는 것. 확산이 필요해 고온에서만 일어난다.",
    "chapters": [
     "crystal-defects#dislocations"
    ]
   },
   {
    "ko": "상유전체",
    "en": "paraelectric",
    "abbr": "",
    "def": "퀴리 온도 위에서 자발 분극이 사라진 상태의 물질. 유전율이 퀴리–바이스 법칙을 따른다.",
    "chapters": [
     "dielectric-optical#ferroelectrics"
    ]
   },
   {
    "ko": "상자성",
    "en": "paramagnetism",
    "abbr": "",
    "def": "서로 독립인 원자 모멘트가 자기장 방향으로 조금 더 정렬해 \\(\\chi > 0\\)이 되는 성질. 자기장을 끄면 자화가 사라진다.",
    "chapters": [
     "magnetism#dia-para"
    ]
   },
   {
    "ko": "상태 밀도",
    "en": "density of states",
    "abbr": "",
    "def": "단위 에너지·단위 부피(2차원은 넓이, 1차원은 길이)당 전자 상태의 수 \\(g(E)\\). 3차원 자유 전자는 \\(g(E) \\propto \\sqrt E\\)이고 \\(g(E_F) = 3n/2E_F\\)이며, 2차원은 부띠마다 오르는 계단, 1차원은 \\(1/\\sqrt{E-E_n}\\) 봉우리, 0차원은 델타 함수가 된다.",
    "chapters": [
     "free-electron#dos-heat"
    ]
   },
   {
    "ko": "상태 밀도 유효 질량",
    "en": "density-of-states effective mass",
    "abbr": "",
    "def": "상태 수를 같게 주는 등방 골짜기 하나의 질량 \\(m_{dn} = g_v^{2/3}(m_lm_t^2)^{1/3}\\). 유효 상태 밀도 \\(N_c\\)에 들어간다(Si 1.08 \\(m_e\\)).",
    "chapters": [
     "band-structure#valleys"
    ]
   },
   {
    "ko": "생성 수명",
    "en": "generation lifetime",
    "abbr": "",
    "def": "공핍층처럼 \\(np \\ll n_i^2\\)인 곳의 열 생성률을 \\(G = n_i/\\tau_g\\)로 쓸 때의 시간 상수. 띠 중간 대칭 준위면 \\(\\tau_g = 2\\tau_0\\)이다.",
    "chapters": [
     "recombination#generation"
    ]
   },
   {
    "ko": "생성 전류",
    "en": "generation current",
    "abbr": "",
    "def": "역바이어스 공핍층에서 결함을 통해 열 생성된 쌍이 전기장에 쓸려 나가 흐르는 전류 \\(J = qn_iW_d/\\tau_g\\). 접합 누설과 암전류의 주성분이다.",
    "chapters": [
     "recombination#generation"
    ]
   },
   {
    "ko": "석출물",
    "en": "precipitate",
    "abbr": "",
    "def": "과포화된 불순물이 모여 생긴 다른 상의 작은 덩어리. CZ 실리콘의 SiO₂ 석출물이 대표적이다.",
    "chapters": [
     "crystal-defects#planar"
    ]
   },
   {
    "ko": "선증착",
    "en": "predeposition",
    "abbr": "",
    "def": "표면 농도를 고용 한계 근처로 일정하게 유지하며 도펀트를 넣는 확산 단계. 프로파일은 erfc 함수다.",
    "chapters": [
     "crystal-defects#fick"
    ]
   },
   {
    "ko": "섬",
    "en": "island",
    "abbr": "",
    "def": "터널 장벽으로 전극과 분리된 작은 도체 조각. 단전자 소자에서 전자가 하나씩 드나드는 곳이다.",
    "chapters": [
     "nanostructures#single-electron"
    ]
   },
   {
    "ko": "섬아연석 구조",
    "en": "zinc blende",
    "abbr": "",
    "def": "다이아몬드 구조의 두 FCC 자리를 서로 다른 원자가 차지한 구조. GaAs, InP, 3C-SiC, ZnS.",
    "chapters": [
     "crystal-structure#compounds"
    ]
   },
   {
    "ko": "셰러 식",
    "en": "Scherrer equation",
    "abbr": "",
    "def": "결정립 크기 때문에 넓어진 회절 봉우리 반치폭 \\(\\beta\\)에서 크기를 구하는 식 \\(D = K\\lambda/(\\beta\\cos\\theta)\\), \\(K \\approx 0.9\\). 대략 100 nm 이하의 결정립에 쓴다.",
    "chapters": [
     "reciprocal-diffraction#powder"
    ]
   },
   {
    "ko": "소광 계수",
    "en": "extinction coefficient",
    "abbr": "",
    "def": "복소 굴절률의 허수부 \\(\\kappa\\). 진폭이 \\(e^{-\\kappa\\omega z/c}\\)로 줄어들게 한다.",
    "chapters": [
     "dielectric-optical#optical"
    ]
   },
   {
    "ko": "소멸 규칙",
    "en": "extinction rule",
    "abbr": "",
    "def": "라우에 조건은 만족하지만 구조 인자가 0이 되어 사라지는 반사의 규칙. bcc는 \\(h+k+l\\) 홀수, fcc는 홀짝 혼합, 다이아몬드는 여기에 \\(h+k+l = 4m+2\\)가 더해져 소멸한다.",
    "chapters": [
     "reciprocal-diffraction#structure"
    ]
   },
   {
    "ko": "속도 포화",
    "en": "velocity saturation",
    "abbr": "",
    "def": "강한 전기장에서 광학 포논 방출 때문에 표류 속도가 전기장에 비례하지 않고 일정값 \\(v_\\text{sat}\\)(Si 전자 약 \\(10^7\\) cm/s)에 머무는 현상.",
    "chapters": [
     "carrier-transport#highfield"
    ]
   },
   {
    "ko": "손실 탄젠트",
    "en": "loss tangent",
    "abbr": "",
    "def": "유전 손실의 크기 \\(\\tan\\delta = \\varepsilon''/\\varepsilon'\\). 한 주기 동안 열로 잃는 에너지와 저장 에너지의 비에 비례한다.",
    "chapters": [
     "dielectric-optical#polarization"
    ]
   },
   {
    "ko": "쇼클리 도식",
    "en": "Shockley diagram",
    "abbr": "",
    "def": "전하 중성 조건의 각 항(\\(n, p, N_D^+, N_A^-\\))을 페르미 준위의 함수로 로그 축에 그려, 양전하와 음전하 곡선의 교점으로 \\(E_F\\)를 읽는 그림 풀이법.",
    "chapters": [
     "carrier-statistics#neutrality"
    ]
   },
   {
    "ko": "쇼트키 결함",
    "en": "Schottky defect",
    "abbr": "",
    "def": "이온 결정에서 양이온과 음이온이 한 개씩 표면으로 빠져나가 남긴 전하 중성의 공공 쌍. 원소 결정에서는 표면으로 원자가 나가며 생긴 공공을 이른다.",
    "chapters": [
     "crystal-defects#point-defects"
    ]
   },
   {
    "ko": "쇼트키 장벽",
    "en": "Schottky barrier",
    "abbr": "",
    "def": "금속–반도체 계면에서 금속의 페르미 준위로부터 반도체 띠 끝까지의 에너지 장벽 \\(q\\phi_B\\). 바이어스로 바뀌지 않는다.",
    "chapters": [
     "junctions#schottky"
    ]
   },
   {
    "ko": "쇼트키–모트 규칙",
    "en": "Schottky–Mott rule",
    "abbr": "",
    "def": "계면에서 진공 준위가 연속이라고 가정해 얻는 장벽 높이 \\(\\phi_{Bn} = \\phi_m - \\chi\\). 실리콘에서는 계면 상태 때문에 거의 맞지 않는다.",
    "chapters": [
     "junctions#schottky"
    ]
   },
   {
    "ko": "수소 결합",
    "en": "hydrogen bond",
    "abbr": "",
    "def": "O·N·F처럼 전기 음성도가 큰 원자에 붙은 수소가 이웃 분자의 비공유 전자쌍과 맺는 약한 결합(약 0.2 eV). 얼음과 DNA의 구조를 정한다.",
    "chapters": [
     "bonding-elasticity#bond-types"
    ]
   },
   {
    "ko": "수소 유사 모형",
    "en": "hydrogenic model",
    "abbr": "",
    "def": "도펀트에 묶인 캐리어를 유효 질량과 유전율로 바꾼 수소 원자로 보는 모형. \\(E_d = 13.6\\,(m^*/m_e)/\\varepsilon_r^2\\) eV.",
    "chapters": [
     "crystal-defects#levels"
    ]
   },
   {
    "ko": "수직 자기 이방성",
    "en": "perpendicular magnetic anisotropy, PMA",
    "abbr": "",
    "def": "CoFeB/MgO 같은 계면 효과로 얇은 막의 자화가 면에 수직을 좋아하는 성질. \\(K_{\\text{eff}} = K_s/t - \\tfrac12\\mu_0M_s^2 > 0\\)일 때 생긴다.",
    "chapters": [
     "magnetism#domains"
    ]
   },
   {
    "ko": "스토너 기준",
    "en": "Stoner criterion",
    "abbr": "",
    "def": "떠돌이 전자의 띠가 스핀별로 갈라져 강자성이 되는 조건 \\(Ig_\\sigma(E_F) > 1\\)(\\(I\\): 교환 매개변수, \\(g_\\sigma\\): 스핀당 상태 밀도).",
    "chapters": [
     "magnetism#order"
    ]
   },
   {
    "ko": "스토너–울파스 모형",
    "en": "Stoner–Wohlfarth model",
    "abbr": "",
    "def": "일축 이방성을 가진 단자구 입자의 자화가 한 덩어리로 돈다고 보고 히스테리시스를 계산하는 모형.",
    "chapters": [
     "magnetism#domains"
    ]
   },
   {
    "ko": "스토크스 산란",
    "en": "Stokes scattering",
    "abbr": "",
    "def": "산란광이 포논 하나를 만들고 \\(\\hbar\\omega\\)만큼 에너지를 잃는 라만 산란. 세기는 \\(\\langle n\\rangle + 1\\)에 비례한다.",
    "chapters": [
     "phonons#scattering"
    ]
   },
   {
    "ko": "스페이서",
    "en": "spacer",
    "abbr": "",
    "def": "변조 도핑 이종 접합에서 도핑한 층과 계면 사이에 둔 도핑하지 않은 얇은 층. 이온화 도너와 2DEG의 거리를 벌려 산란을 줄인다.",
    "chapters": [
     "nanostructures#two-deg"
    ]
   },
   {
    "ko": "스핀 분극",
    "en": "spin polarization",
    "abbr": "",
    "def": "페르미 준위에서 위·아래 스핀 상태 밀도의 비대칭 \\(P = (N_\\uparrow - N_\\downarrow)/(N_\\uparrow + N_\\downarrow)\\).",
    "chapters": [
     "magnetism#spintronics"
    ]
   },
   {
    "ko": "스핀 전달 토크",
    "en": "spin-transfer torque, STT",
    "abbr": "",
    "def": "스핀 분극 전류가 자성층에 각운동량을 넘겨 자화를 돌리는 토크. STT-MRAM의 쓰기 방식이다.",
    "chapters": [
     "magnetism#spintronics"
    ]
   },
   {
    "ko": "스핀 필터링",
    "en": "spin filtering",
    "abbr": "",
    "def": "결정질 MgO 장벽에서 특정 대칭(\\(\\Delta_1\\))의 파동만 느리게 감쇠해, 그 대칭을 가진 다수 스핀만 터널링하는 효과.",
    "chapters": [
     "magnetism#spintronics"
    ]
   },
   {
    "ko": "스핀–궤도 결합",
    "en": "spin–orbit coupling",
    "abbr": "",
    "def": "전자의 스핀과 궤도 운동 사이의 상대론적 상호작용. 가전자대 꼭대기의 겹침을 풀어 분리 띠를 \\(\\Delta_{so}\\)만큼 끌어내린다.",
    "chapters": [
     "band-structure#semiconductors"
    ]
   },
   {
    "ko": "스핀트로닉스",
    "en": "spintronics",
    "abbr": "",
    "def": "전자의 전하와 함께 스핀을 정보의 운반자로 쓰는 전자 공학. GMR·TMR 센서와 MRAM이 대표적이다.",
    "chapters": [
     "magnetism#spintronics"
    ]
   },
   {
    "ko": "슬룻붐 식",
    "en": "Slotboom model",
    "abbr": "",
    "def": "실리콘의 띠 간격 축소 경험식 \\(\\Delta E_g = 9\\,\\text{meV}[\\ln(N/10^{17}) + \\sqrt{\\ln^2(N/10^{17}) + 0.5}]\\).",
    "chapters": [
     "carrier-statistics#degenerate"
    ]
   },
   {
    "ko": "슬립",
    "en": "slip",
    "abbr": "",
    "def": "전위가 결정을 가로질러 지나간 결과 결정의 한쪽이 버거스 벡터만큼 미끄러지는 것. 표면에 계단(슬립선)을 남긴다.",
    "chapters": [
     "crystal-defects#dislocations"
    ]
   },
   {
    "ko": "실리사이드",
    "en": "silicide",
    "abbr": "",
    "def": "금속(Ti, Ni, Co 등)과 실리콘을 반응시켜 만든 화합물(TiSi₂, NiSi). 소스·드레인과 게이트의 접촉 재료로 쓴다.",
    "chapters": [
     "junctions#ohmic"
    ]
   },
   {
    "ko": "쌍정",
    "en": "twin",
    "abbr": "",
    "def": "경계면을 거울로 양쪽 결정의 방위가 대칭인 결정. 쌓기 순서가 …ABC|BAC…처럼 뒤집힌다.",
    "chapters": [
     "crystal-defects#planar"
    ]
   },
   {
    "ko": "아레니우스 그림",
    "en": "Arrhenius plot",
    "abbr": "",
    "def": "\\(\\ln\\)(농도나 속도)를 \\(1/T\\)에 대해 그린 그래프. 직선의 기울기에서 활성화 에너지를 읽는다.",
    "chapters": [
     "carrier-statistics#regimes"
    ]
   },
   {
    "ko": "아레니우스 식",
    "en": "Arrhenius equation",
    "abbr": "",
    "def": "열 활성화 과정의 속도가 \\(D = D_0e^{-E_a/kT}\\)처럼 온도에 지수적으로 의존한다는 식.",
    "chapters": [
     "crystal-defects#diffusion"
    ]
   },
   {
    "ko": "아인슈타인 관계",
    "en": "Einstein relation",
    "abbr": "",
    "def": "비축퇴 반도체에서 확산 계수와 이동도의 비가 열전압과 같다는 관계 \\(D/\\mu = kT/q\\)(300 K에서 25.85 mV). 평형에서 표류와 확산이 상쇄되는 조건에서 나온다.",
    "chapters": [
     "carrier-transport#diffusion"
    ]
   },
   {
    "ko": "아인슈타인 온도",
    "en": "Einstein temperature",
    "abbr": "",
    "def": "아인슈타인 모형의 단일 진동수를 온도로 나타낸 값 \\(\\Theta_E = \\hbar\\omega_E/k_B\\). 이보다 훨씬 낮은 온도에서 비열이 지수적으로 사라진다.",
    "chapters": [
     "thermal-properties#einstein"
    ]
   },
   {
    "ko": "암염 구조",
    "en": "rock salt structure",
    "abbr": "",
    "def": "FCC 격자에 기저 \\(\\{(0,0,0), (\\tfrac12,0,0)a\\}\\)를 붙인 이온 결정 구조. 이온마다 반대 이온 이웃 6개. NaCl, MgO, TiN.",
    "chapters": [
     "crystal-structure#compounds"
    ]
   },
   {
    "ko": "애스트로이드",
    "en": "Stoner–Wohlfarth astroid",
    "abbr": "",
    "def": "스토너–울파스 입자가 뒤집히는 장 벡터의 경계 \\(h_\\parallel^{2/3} + h_\\perp^{2/3} = 1\\). 별 모양이다.",
    "chapters": [
     "magnetism#domains"
    ]
   },
   {
    "ko": "앤더슨 규칙",
    "en": "Anderson's rule",
    "abbr": "",
    "def": "진공 준위 연속을 가정해 전도대 어긋남을 전자 친화도 차이 \\(\\Delta E_c = \\chi_A - \\chi_B\\)로 구하는 규칙. 크기는 0.1 eV 단위로 틀리기 쉽다.",
    "chapters": [
     "junctions#hetero"
    ]
   },
   {
    "ko": "앨리어싱",
    "en": "aliasing",
    "abbr": "",
    "def": "격자점에서만 표본화된 파동에서 파수 \\(k\\)와 \\(k + 2\\pi/a\\)가 구별되지 않는 현상. 그래서 격자 진동은 제1 브릴루앙 영역의 \\(k\\)만으로 모두 나타낼 수 있다.",
    "chapters": [
     "phonons#zone"
    ]
   },
   {
    "ko": "양자 전도도",
    "en": "conductance quantum",
    "abbr": "",
    "def": "완전히 투과하는 모드 하나(스핀 2 포함)의 전도도 \\(G_0 = 2e^2/h = 77.48\\) µS, 역수 12.906 kΩ.",
    "chapters": [
     "nanostructures#ballistic"
    ]
   },
   {
    "ko": "양자점 접촉",
    "en": "quantum point contact, QPC",
    "abbr": "",
    "def": "2DEG 위 갈라진 게이트로 만든 폭 조절 가능한 좁은 목. 폭이 \\(\\lambda_F/2\\) 늘 때마다 전도도가 \\(G_0\\)씩 계단처럼 오른다.",
    "chapters": [
     "nanostructures#ballistic"
    ]
   },
   {
    "ko": "얕은 준위",
    "en": "shallow level",
    "abbr": "",
    "def": "띠 끝에서 수십 meV 안쪽의 결함 준위. 상온에서 쉽게 이온화되어 도펀트 역할을 한다.",
    "chapters": [
     "crystal-defects#levels"
    ]
   },
   {
    "ko": "어빈 곡선",
    "en": "Irvin curve",
    "abbr": "",
    "def": "실리콘의 도핑 농도와 비저항의 관계를 n형·p형별로 그린 곡선. 웨이퍼 비저항 사양에서 도핑을 읽는 데 쓴다.",
    "chapters": [
     "carrier-transport#mobility"
    ]
   },
   {
    "ko": "억셉터",
    "en": "acceptor",
    "abbr": "",
    "def": "가전자대에서 전자를 받아들여 정공을 만드는 불순물(받개). 실리콘에서는 B·Al·Ga·In 같은 3족 원소다.",
    "chapters": [
     "carrier-statistics#dopants"
    ]
   },
   {
    "ko": "에발트 구",
    "en": "Ewald sphere",
    "abbr": "",
    "def": "입사 파수 벡터의 시작점을 중심으로 반지름 \\(2\\pi/\\lambda\\)로 그린 구. 구 표면에 걸린 역격자점마다 회절 빔이 나가므로 어떤 반사가 보일지 그림으로 판단할 수 있다.",
    "chapters": [
     "reciprocal-diffraction#reciprocal"
    ]
   },
   {
    "ko": "에브옌 방법",
    "en": "Evjen method",
    "abbr": "",
    "def": "마델룽 합을 전기적으로 중성인 정육면체 단위로 키워 가며 경계 이온을 ½·¼·⅛만 세어 더하는 방법. 조건 수렴 급수를 빠르게 수렴시킨다.",
    "chapters": [
     "bonding-elasticity#ionic"
    ]
   },
   {
    "ko": "에사키–추 표류 속도",
    "en": "Esaki–Tsu drift velocity",
    "abbr": "",
    "def": "산란이 있는 강결합 띠의 평균 속도 \\(\\langle v\\rangle = v_\\text{max}\\,\\omega_B\\tau/(1 + \\omega_B^2\\tau^2)\\). 약한 장에서 옴의 법칙, \\(\\omega_B\\tau > 1\\)에서 음의 미분 이동도를 준다.",
    "chapters": [
     "electron-dynamics#bloch"
    ]
   },
   {
    "ko": "엑시톤",
    "en": "exciton",
    "abbr": "",
    "def": "쿨롱 힘으로 묶인 전자–정공 쌍. 유효 질량과 비유전율로 축척한 수소 원자처럼 행동한다.",
    "chapters": [
     "dielectric-optical#absorption-edge"
    ]
   },
   {
    "ko": "엑시톤 결합 에너지",
    "en": "exciton binding energy",
    "abbr": "",
    "def": "엑시톤을 자유 전자와 정공으로 떼어 내는 데 드는 에너지. 수소 모형에서 \\(E_b = 13.6\\ \\text{eV}\\cdot(\\mu/m_e)/\\varepsilon_r^2\\)(GaAs 약 4–5 meV).",
    "chapters": [
     "dielectric-optical#absorption-edge"
    ]
   },
   {
    "ko": "역격자",
    "en": "reciprocal lattice",
    "abbr": "",
    "def": "실격자 기본 벡터와 \\(\\vec a_i\\cdot\\vec b_j = 2\\pi\\delta_{ij}\\)를 만족하는 \\(\\vec b_j\\)로 만든 격자. 역격자점 하나가 원자면 무리 하나에 대응하고, 회절과 결정 속 파동을 다루는 무대다.",
    "chapters": [
     "reciprocal-diffraction#reciprocal"
    ]
   },
   {
    "ko": "역격자 벡터",
    "en": "reciprocal lattice vector",
    "abbr": "",
    "def": "\\(\\vec G = h\\vec b_1 + k\\vec b_2 + l\\vec b_3\\)(정수 계수). 모든 격자 벡터 \\(\\vec R\\)에 대해 \\(e^{i\\vec G\\cdot\\vec R} = 1\\)이고, \\(\\vec G_{hkl}\\)은 \\((hkl)\\) 면에 수직이며 길이는 \\(2\\pi/d_{hkl}\\)이다.",
    "chapters": [
     "reciprocal-diffraction#reciprocal"
    ]
   },
   {
    "ko": "연속 방정식",
    "en": "continuity equation",
    "abbr": "",
    "def": "캐리어 수의 보존을 나타내는 식 \\(\\partial p/\\partial t = -(1/q)\\partial J_p/\\partial x + G - U\\). 표류·확산·생성·재결합을 한 식에 담는다.",
    "chapters": [
     "recombination#generation"
    ]
   },
   {
    "ko": "열 불일치 응력",
    "en": "thermal mismatch stress",
    "abbr": "",
    "def": "열팽창 계수가 다른 두 층이 붙은 채 온도가 바뀔 때 생기는 응력. 얇은 막에서 \\(\\sigma = M_f(\\alpha_s-\\alpha_f)\\Delta T\\)이다.",
    "chapters": [
     "thermal-properties#expansion"
    ]
   },
   {
    "ko": "열 생성률",
    "en": "thermal generation rate",
    "abbr": "",
    "def": "열에너지만으로 단위 부피·단위 시간에 생기는 전자–정공 쌍의 수. 열평형에서는 재결합률과 같아 \\(n_0p_0 = n_i^2\\)이 유지된다.",
    "chapters": [
     "recombination#nonequilibrium"
    ]
   },
   {
    "ko": "열 안정성 지수",
    "en": "thermal stability factor",
    "abbr": "",
    "def": "자화 반전 장벽과 열에너지의 비 \\(\\Delta = K_uV/k_BT\\). 체류 시간은 \\(\\tau_0e^{\\Delta}\\)이고 MRAM은 \\(\\Delta \\ge 60\\)을 요구한다.",
    "chapters": [
     "magnetism#domains"
    ]
   },
   {
    "ko": "열속도",
    "en": "thermal velocity",
    "abbr": "",
    "def": "열평형에서 캐리어가 무작위로 움직이는 대표 빠르기로, \\(\\tfrac12 m^*v_\\text{th}^2 = \\tfrac32 kT\\)에서 \\(v_\\text{th} = \\sqrt{3kT/m^*}\\)이다. 300 K 실리콘 전자는 약 \\(2.3\\times10^7\\) cm/s.",
    "chapters": [
     "carrier-transport#drift"
    ]
   },
   {
    "ko": "열용량",
    "en": "heat capacity",
    "abbr": "",
    "def": "물질의 온도를 1 K 올리는 데 드는 열. 부피 고정이면 \\(C_V = (\\partial U/\\partial T)_V\\), 압력 고정이면 \\(C_P\\)이며 고체에서는 둘의 차가 작다.",
    "chapters": [
     "thermal-properties#dulong-petit"
    ]
   },
   {
    "ko": "열전계 방출",
    "en": "thermionic-field emission",
    "abbr": "",
    "def": "\\(E_{00} \\approx k_BT\\)일 때, 조금 열적으로 들뜬 전자가 얇아진 장벽 윗부분을 터널링하는 전도 방식.",
    "chapters": [
     "junctions#ohmic"
    ]
   },
   {
    "ko": "열전도도",
    "en": "thermal conductivity",
    "abbr": "",
    "def": "온도 기울기와 열유속을 잇는 비례 계수 \\(\\vec q = -\\kappa\\nabla T\\)(W/(m·K)). 반도체·절연체에서는 포논이, 금속에서는 전자가 주로 나른다.",
    "chapters": [
     "thermal-properties#conduction"
    ]
   },
   {
    "ko": "열전자 방출",
    "en": "thermionic emission",
    "abbr": "",
    "def": "온도 때문에 페르미–디랙 분포의 꼬리에 있는 전자가 장벽(금속 표면의 일함수, 금속–반도체 접합의 쇼트키 장벽) 위로 넘어가는 현상. 전류 밀도는 리처드슨 식 \\(J = A^*T^2e^{-q\\phi_B/k_BT}\\)을 따른다.",
    "chapters": [
     "free-electron#work-function"
    ]
   },
   {
    "ko": "염화 세슘 구조",
    "en": "cesium chloride structure",
    "abbr": "",
    "def": "단순 입방 격자에 기저 \\(\\{(0,0,0), (\\tfrac12,\\tfrac12,\\tfrac12)a\\}\\)를 붙인 구조. 몸 중심 원자가 다른 종류라 BCC가 아니며, 이웃 8개다.",
    "chapters": [
     "crystal-structure#compounds"
    ]
   },
   {
    "ko": "영률",
    "en": "Young's modulus",
    "abbr": "",
    "def": "한 방향으로만 당길 때 응력과 그 방향 변형의 비 \\(E = \\sigma/\\varepsilon\\). 실리콘은 [100] 130, [110] 169, [111] 188 GPa로 방향에 따라 다르다.",
    "chapters": [
     "bonding-elasticity#anisotropy"
    ]
   },
   {
    "ko": "영상력 장벽 낮춤",
    "en": "image-force barrier lowering",
    "abbr": "",
    "def": "전자와 금속 속 영상 전하의 인력이 공핍층 전기장과 합쳐져 장벽 꼭대기를 \\(\\Delta\\phi = \\sqrt{q\\mathcal E/4\\pi\\varepsilon_s}\\)만큼 낮추는 효과. 쇼트키 효과라고도 한다.",
    "chapters": [
     "junctions#schottky"
    ]
   },
   {
    "ko": "영역 접기",
    "en": "zone folding",
    "abbr": "",
    "def": "확장 영역의 띠 조각들을 역격자 벡터만큼 옮겨 제1 브릴루앙 영역으로 가져오는 조작.",
    "chapters": [
     "band-structure#zones"
    ]
   },
   {
    "ko": "영점 에너지",
    "en": "zero-point energy",
    "abbr": "",
    "def": "절대 영도에서도 남는 진동 에너지 \\(\\tfrac12\\hbar\\omega\\)(모드당). 디바이 모형에서 원자 \\(N\\)개당 \\(\\tfrac98 Nk_B\\Theta_D\\)이다.",
    "chapters": [
     "thermal-properties#dos"
    ]
   },
   {
    "ko": "오리엔테이션 플랫",
    "en": "orientation flat",
    "abbr": "",
    "def": "200 mm 이하 웨이퍼 가장자리를 곧게 깎은 부분. 주 플랫은 {110} 면에 맞추고 보조 플랫 위치로 표면 방위와 도핑 형을 구별한다.",
    "chapters": [
     "crystal-structure#planes"
    ]
   },
   {
    "ko": "오제 재결합",
    "en": "Auger recombination",
    "abbr": "",
    "def": "전자–정공 재결합 에너지를 세 번째 캐리어가 운동 에너지로 받는 재결합. \\(R = (C_nn + C_pp)(np-n_i^2)\\)로 고농도에서 지배한다.",
    "chapters": [
     "recombination#auger"
    ]
   },
   {
    "ko": "옴 접촉",
    "en": "ohmic contact",
    "abbr": "",
    "def": "전류가 양방향으로 전압에 비례해 흐르는, 저항이 작은 금속–반도체 접촉. 실리콘에서는 고농도 도핑으로 장벽을 얇게 만들어 얻는다.",
    "chapters": [
     "junctions#ohmic"
    ]
   },
   {
    "ko": "와니어–슈타르크 사다리",
    "en": "Wannier–Stark ladder",
    "abbr": "",
    "def": "전기장으로 기운 띠가 간격 \\(eEa = \\hbar\\omega_B\\)인 등간격 준위들로 갈라진 것. 블로흐 진동의 양자역학적 그림이다.",
    "chapters": [
     "electron-dynamics#bloch"
    ]
   },
   {
    "ko": "완화 시간",
    "en": "relaxation time",
    "abbr": "",
    "def": "전자가 충돌 사이에 보내는 평균 시간 \\(\\tau\\). 짧은 시간 \\(dt\\) 동안 충돌할 확률이 \\(dt/\\tau\\)이며, 구리는 300 K에서 약 \\(2.5\\times10^{-14}\\) s다.",
    "chapters": [
     "free-electron#drude"
    ]
   },
   {
    "ko": "완화도",
    "en": "degree of relaxation",
    "abbr": "",
    "def": "에피층의 면내 격자 상수가 자유 상태 값으로 얼마나 돌아갔는지 나타내는 비 \\(R = (a_\\parallel - a_\\text{기판})/(a_\\text{층} - a_\\text{기판})\\). 완전 변형 0, 완전 완화 1.",
    "chapters": [
     "reciprocal-diffraction#hrxrd"
    ]
   },
   {
    "ko": "외인성 영역",
    "en": "extrinsic region",
    "abbr": "",
    "def": "불순물이 거의 다 이온화되고 진성 캐리어는 아직 적어 \\(n \\approx N_D - N_A\\)로 일정한 중간 온도 영역(포화 영역).",
    "chapters": [
     "carrier-statistics#regimes"
    ]
   },
   {
    "ko": "외인성 적층 결함",
    "en": "extrinsic stacking fault",
    "abbr": "",
    "def": "쌓기 순서에 여분의 원자층 하나가 끼어든 적층 결함. 자기 격자간 원자가 면에 모이면 생긴다.",
    "chapters": [
     "crystal-defects#planar"
    ]
   },
   {
    "ko": "우르츠광 구조",
    "en": "wurtzite",
    "abbr": "",
    "def": "사면체 결합 층을 육방 조밀(ABAB) 순서로 쌓은 육방정 구조. GaN, ZnO, AlN.",
    "chapters": [
     "crystal-structure#compounds"
    ]
   },
   {
    "ko": "움클랍 과정",
    "en": "umklapp process",
    "abbr": "",
    "def": "\\(\\vec k_1 + \\vec k_2 = \\vec k_3 + \\vec G\\)(\\(\\vec G \\neq 0\\))로 결정 운동량의 일부가 격자로 넘어가는 포논–포논 산란. 열 흐름을 뒤집어 열저항을 만든다.",
    "chapters": [
     "thermal-properties#conduction"
    ]
   },
   {
    "ko": "원자 산란 인자",
    "en": "atomic form factor",
    "abbr": "",
    "def": "원자 하나가 X선을 산란하는 진폭으로, 전방에서 전자 수 \\(Z\\)와 같고 \\(\\sin\\theta/\\lambda\\)가 커질수록 줄어든다. 전자 구름의 크기 때문에 생기는 위상차가 원인이다.",
    "chapters": [
     "reciprocal-diffraction#structure"
    ]
   },
   {
    "ko": "위그너–자이츠 셀",
    "en": "Wigner–Seitz cell",
    "abbr": "",
    "def": "한 격자점에서 다른 어느 격자점보다 그 점에 더 가까운 영역으로, 이웃 점과 잇는 선분의 수직이등분면으로 만든다. 격자의 대칭을 모두 가진 기본 셀이며, 역격자에서 만들면 브릴루앙 영역이 된다.",
    "chapters": [
     "crystal-structure#lattice"
    ]
   },
   {
    "ko": "위상 속도",
    "en": "phase velocity",
    "abbr": "",
    "def": "파동의 마루 하나가 움직이는 속도 \\(v_p = \\omega/k\\). 격자 파동에서는 \\(k\\)의 이름 붙이기에 따라 값이 달라져 물리적 의미가 약하다.",
    "chapters": [
     "phonons#zone"
    ]
   },
   {
    "ko": "유연 상수",
    "en": "compliance",
    "abbr": "",
    "def": "탄성 강성 행렬의 역행렬 \\(S_{ij}\\)로 \\(\\varepsilon = S\\sigma\\)를 준다. 응력을 주고 변형을 구할 때 쓴다.",
    "chapters": [
     "bonding-elasticity#stress-strain"
    ]
   },
   {
    "ko": "유전 완화",
    "en": "dielectric relaxation",
    "abbr": "",
    "def": "배향·계면 분극처럼 마찰을 받으며 천천히 자리 잡는 분극이 교류 전기장을 따라가지 못하게 되는 현상. 데바이 완화 \\(\\Delta\\varepsilon/(1 - i\\omega\\tau)\\)는 \\(\\omega\\tau = 1\\)에서 손실이 최대다.",
    "chapters": [
     "dielectric-optical#polarization"
    ]
   },
   {
    "ko": "유효 자기 모멘트",
    "en": "effective magnetic moment",
    "abbr": "",
    "def": "퀴리 상수에서 읽는 이온의 모멘트 크기 \\(p_{\\text{eff}}\\mu_B\\), \\(p_{\\text{eff}} = g_J\\sqrt{J(J+1)}\\).",
    "chapters": [
     "magnetism#moments"
    ]
   },
   {
    "ko": "유효 질량",
    "en": "effective mass",
    "abbr": "",
    "def": "외력과 가속도를 잇는 질량 \\(m^* = \\hbar^2/(d^2E/dk^2)\\). 격자의 힘을 품고 있어 띠 위쪽 절반에서는 음수가 된다.",
    "chapters": [
     "electron-dynamics#semiclassical"
    ]
   },
   {
    "ko": "유효 질량 텐서",
    "en": "effective mass tensor",
    "abbr": "",
    "def": "띠 극값에서의 곡률 \\((1/m^*)_{ij} = \\hbar^{-2}\\partial^2E/\\partial k_i\\partial k_j\\). 가속도는 \\(\\vec a = (1/m^*)\\cdot\\vec F\\)로 힘과 나란하지 않을 수 있다.",
    "chapters": [
     "band-structure#valleys"
    ]
   },
   {
    "ko": "육방 조밀",
    "en": "hexagonal close-packed",
    "abbr": "",
    "def": "조밀 층을 ABAB… 순서로 쌓은 구조. 육방 격자 + 원자 2개 기저, 이상적 \\(c/a = 1.633\\), 배위수 12, 채움률 74%. Mg, Zn, Ti, Co.",
    "chapters": [
     "crystal-structure#cubic"
    ]
   },
   {
    "ko": "음미분 이동도",
    "en": "negative differential mobility",
    "abbr": "",
    "def": "전기장을 올릴수록 표류 속도가 줄어드는 \\(dv_d/dE < 0\\) 상태. GaAs에서 약 3.5 kV/cm 이상에서 나타난다.",
    "chapters": [
     "carrier-transport#highfield"
    ]
   },
   {
    "ko": "음향 가지",
    "en": "acoustic branch",
    "abbr": "",
    "def": "\\(k \\to 0\\)에서 진동수가 0으로 가는 분산 가지. 장파장에서 세포 안 원자들이 같은 위상으로 움직이는 음파이며, 3차원 결정에 3개(LA 1, TA 2) 있다.",
    "chapters": [
     "phonons#diatomic"
    ]
   },
   {
    "ko": "응력",
    "en": "stress",
    "abbr": "",
    "def": "물체 속 가상의 면에 작용하는 단위 넓이당 힘. 단위는 Pa(N/m²)이며, 반도체 공정에서는 MPa·GPa 단위로 쓴다.",
    "chapters": [
     "bonding-elasticity#stress-strain"
    ]
   },
   {
    "ko": "응력 텐서",
    "en": "stress tensor",
    "abbr": "",
    "def": "법선이 \\(i\\)인 면에 작용하는 힘의 \\(j\\) 성분을 넓이로 나눈 \\(\\sigma_{ij}\\)의 3×3 대칭 텐서. 독립 성분은 6개다.",
    "chapters": [
     "bonding-elasticity#stress-strain"
    ]
   },
   {
    "ko": "응집 에너지",
    "en": "cohesive energy",
    "abbr": "",
    "def": "결정을 정지한 중성 원자들로 완전히 떼어 내는 데 드는 에너지로, 원자당 eV나 몰당 kJ로 나타낸다. 실리콘 4.63 eV/원자, 아르곤 0.080 eV/원자.",
    "chapters": [
     "bonding-elasticity#bond-types"
    ]
   },
   {
    "ko": "의사 정합",
    "en": "pseudomorphic",
    "abbr": "",
    "def": "에피층이 면 안의 격자 상수를 기판에 맞춰 변형된 채 자라는 상태. 대신 면에 수직한 격자 상수가 푸아송 효과로 바뀌어 셀이 정방형이 된다.",
    "chapters": [
     "reciprocal-diffraction#hrxrd"
    ]
   },
   {
    "ko": "의사 정합 성장",
    "en": "pseudomorphic growth",
    "abbr": "",
    "def": "격자 상수가 다른 막이 기판의 면내 간격을 그대로 따라 탄성 변형된 채 자라는 에피 성장. 전위 없이 변형을 유지한다.",
    "chapters": [
     "bonding-elasticity#strained"
    ]
   },
   {
    "ko": "의사 페르미 준위",
    "en": "quasi-Fermi level",
    "abbr": "",
    "def": "비평형에서 전자와 정공 농도를 각각 페르미–디랙 분포로 쓰기 위해 따로 둔 두 페르미 준위 \\(E_{Fn}, E_{Fp}\\). \\(np = n_i^2e^{(E_{Fn}-E_{Fp})/k_BT}\\)이다.",
    "chapters": [
     "recombination#nonequilibrium"
    ]
   },
   {
    "ko": "의사퍼텐셜",
    "en": "pseudopotential",
    "abbr": "",
    "def": "내각 전자와의 직교 조건 효과를 깊은 원자 퍼텐셜과 합쳐 만든, 원자가 전자가 실제로 느끼는 약하고 매끄러운 유효 퍼텐셜.",
    "chapters": [
     "band-structure#semiconductors"
    ]
   },
   {
    "ko": "이동 에너지",
    "en": "migration energy",
    "abbr": "",
    "def": "원자나 결함이 이웃 자리로 뛸 때 넘어야 하는 안장점 장벽의 높이 \\(E_m\\).",
    "chapters": [
     "crystal-defects#diffusion"
    ]
   },
   {
    "ko": "이동도",
    "en": "mobility",
    "abbr": "",
    "def": "단위 전기장당 표류 속도 \\(\\mu = v_d/E = q\\tau/m^*\\)(cm²/(V·s)). 산란이 드물고 유효 질량이 가벼울수록 크며, 구리는 약 44, 저도핑 실리콘 전자는 약 1400 cm²/(V·s)다.",
    "chapters": [
     "free-electron#drude"
    ]
   },
   {
    "ko": "이방성 식각",
    "en": "anisotropic etching",
    "abbr": "",
    "def": "식각 속도가 결정 방향에 따라 크게 다른 식각. KOH·TMAH에서 실리콘 (111)은 (100)보다 수십–수백 배 느려, (100) 웨이퍼에 54.74° 벽의 V홈이 생긴다.",
    "chapters": [
     "crystal-structure#planes"
    ]
   },
   {
    "ko": "이상 다이오드 식",
    "en": "ideal diode equation",
    "abbr": "",
    "def": "중성 영역의 소수 캐리어 확산으로 얻는 pn 다이오드 전류 \\(J = J_0(e^{qV/k_BT} - 1)\\).",
    "chapters": [
     "junctions#bias"
    ]
   },
   {
    "ko": "이상 분산",
    "en": "anomalous dispersion",
    "abbr": "",
    "def": "흡수 봉우리 안에서 진동수가 높아질수록 \\(\\varepsilon'\\)(굴절률)이 오히려 작아지는 분산.",
    "chapters": [
     "dielectric-optical#lorentz"
    ]
   },
   {
    "ko": "이온 결합",
    "en": "ionic bond",
    "abbr": "",
    "def": "전자가 한 원자에서 다른 원자로 옮겨 생긴 양·음이온 사이의 쿨롱 인력에 의한 결합. 방향성이 없어 배위수가 큰 구조(암염 등)를 만든다.",
    "chapters": [
     "bonding-elasticity#bond-types"
    ]
   },
   {
    "ko": "이온성",
    "en": "ionicity",
    "abbr": "",
    "def": "결합이 순수 공유 결합과 순수 이온 결합 사이 어디쯤인지 나타내는 0–1의 수. 폴링 \\(1 - e^{-\\Delta\\chi^2/4}\\)이나 필립스 척도로 어림한다.",
    "chapters": [
     "bonding-elasticity#covalent"
    ]
   },
   {
    "ko": "이온화 에너지",
    "en": "ionization energy",
    "abbr": "",
    "def": "불순물에 묶인 전자(또는 정공)를 떼어 띠로 보내는 데 드는 에너지. 실리콘 속 P 45 meV, B 45 meV, In 160 meV.",
    "chapters": [
     "carrier-statistics#dopants"
    ]
   },
   {
    "ko": "이원자 사슬",
    "en": "diatomic chain",
    "abbr": "",
    "def": "질량이 다른 두 원자가 번갈아 늘어선 1차원 결정 모형. 분산 곡선이 음향 가지와 광학 가지로 갈라지고 영역 경계에 간격이 열린다.",
    "chapters": [
     "phonons#diatomic"
    ]
   },
   {
    "ko": "이종 접합",
    "en": "heterojunction",
    "abbr": "",
    "def": "띠 간격이 다른 두 반도체가 맞닿은 접합(GaAs/AlGaAs, Si/SiGe 등).",
    "chapters": [
     "junctions#hetero"
    ]
   },
   {
    "ko": "이종 접합 바이폴라 트랜지스터",
    "en": "heterojunction bipolar transistor, HBT",
    "abbr": "",
    "def": "이미터와 베이스에 띠 간격이 다른 물질을 쓴 바이폴라 트랜지스터(SiGe HBT 등). 가전자대 어긋남이 베이스에서 이미터로의 정공 주입을 막는다.",
    "chapters": [
     "junctions#hetero"
    ]
   },
   {
    "ko": "이징 모형",
    "en": "Ising model",
    "abbr": "",
    "def": "스핀을 \\(\\pm1\\) 두 값으로만 두고 이웃끼리 \\(-Js_is_j\\)로 결합한 모형. 2차원 정사각 격자에서 \\(k_BT_C = 2.269J\\)로 정확히 풀린다.",
    "chapters": [
     "magnetism#exchange"
    ]
   },
   {
    "ko": "일함수",
    "en": "work function",
    "abbr": "",
    "def": "페르미 준위의 전자를 진공 준위까지 꺼내는 데 드는 최소 에너지 \\(W = E_{vac} - E_F\\). 금속은 대개 4–5 eV다.",
    "chapters": [
     "free-electron#work-function"
    ]
   },
   {
    "ko": "임계 두께",
    "en": "critical thickness",
    "abbr": "",
    "def": "의사 정합 막이 부정합 전위를 만들지 않고 버틸 수 있는 최대 두께. 매슈스–블레이크슬리 식으로 구하며 Si₀.₈Ge₀.₂/Si는 약 13 nm.",
    "chapters": [
     "bonding-elasticity#strained"
    ]
   },
   {
    "ko": "임계 분해 전단 응력",
    "en": "critical resolved shear stress, CRSS",
    "abbr": "",
    "def": "미끄럼계가 움직이기 시작하는 분해 전단 응력. 분해 전단 응력은 \\(\\tau_R = \\sigma\\cos\\phi\\cos\\lambda\\)이다.",
    "chapters": [
     "crystal-defects#dislocations"
    ]
   },
   {
    "ko": "자구",
    "en": "magnetic domain",
    "abbr": "",
    "def": "강자성체 안에서 자화 방향이 한쪽으로 고른 영역. 바깥 자기장 에너지를 줄이려고 여러 개로 나뉜다.",
    "chapters": [
     "magnetism#domains"
    ]
   },
   {
    "ko": "자기 격자간 원자",
    "en": "self-interstitial",
    "abbr": "",
    "def": "결정을 이루는 원자와 같은 종류의 원자가 격자점 사이의 틈에 끼어 있는 점결함. 실리콘에서는 ⟨110⟩ 아령 꼴이 안정하다.",
    "chapters": [
     "crystal-defects#point-defects"
    ]
   },
   {
    "ko": "자기 모멘트",
    "en": "magnetic moment",
    "abbr": "",
    "def": "전류 고리의 세기와 넓이의 곱 \\(\\mu = Ia\\)(A·m² = J/T)로, 자기장 속에서 에너지 \\(-\\vec\\mu\\cdot\\vec B\\)를 갖는 원자·전자의 작은 자석의 크기.",
    "chapters": [
     "magnetism#moments"
    ]
   },
   {
    "ko": "자기 이방성",
    "en": "magnetic anisotropy",
    "abbr": "",
    "def": "자화 에너지가 결정 축이나 시료 모양에 대한 방향에 따라 달라지는 성질. 일축이면 \\(E = K_u\\sin^2\\theta\\).",
    "chapters": [
     "magnetism#domains"
    ]
   },
   {
    "ko": "자기 터널 접합",
    "en": "magnetic tunnel junction, MTJ",
    "abbr": "",
    "def": "두 강자성 전극 사이에 1 nm 남짓한 절연 장벽을 둔 구조. 자화 배치에 따라 터널 저항이 달라진다.",
    "chapters": [
     "magnetism#spintronics"
    ]
   },
   {
    "ko": "자발 분극",
    "en": "spontaneous polarization",
    "abbr": "",
    "def": "외부 전기장 없이도 결정이 가지는 분극. 강유전체에서는 퀴리 온도 아래에서 나타난다.",
    "chapters": [
     "dielectric-optical#ferroelectrics"
    ]
   },
   {
    "ko": "자벽",
    "en": "domain wall",
    "abbr": "",
    "def": "자화 방향이 다른 두 자구 사이에서 스핀이 여러 원자에 걸쳐 서서히 도는 경계. 두께 \\(\\delta = \\pi\\sqrt{A/K}\\), 에너지 \\(4\\sqrt{AK}\\).",
    "chapters": [
     "magnetism#domains"
    ]
   },
   {
    "ko": "자연 길이",
    "en": "natural length",
    "abbr": "",
    "def": "소스·드레인 전위가 채널로 스며드는 특성 거리 \\(\\lambda = \\sqrt{(\\varepsilon_s/N\\varepsilon_{ox})t_st_{ox}}\\). 게이트 길이가 \\(\\lambda\\)의 5–6배보다 짧으면 단채널 효과가 커진다.",
    "chapters": [
     "nanostructures#two-d-materials"
    ]
   },
   {
    "ko": "자체 발열",
    "en": "self-heating",
    "abbr": "",
    "def": "소자가 스스로 낸 열로 채널 온도가 오르는 현상. SOI·나노시트처럼 열 경로에 산화막과 얇은 실리콘이 있는 소자에서 심하다.",
    "chapters": [
     "thermal-properties#nanoscale"
    ]
   },
   {
    "ko": "자화",
    "en": "magnetization",
    "abbr": "",
    "def": "단위 부피당 자기 모멘트의 합 \\(\\vec M\\)(A/m). \\(\\vec B = \\mu_0(\\vec H + \\vec M)\\)로 자기장과 이어진다.",
    "chapters": [
     "magnetism#moments"
    ]
   },
   {
    "ko": "자화율",
    "en": "magnetic susceptibility",
    "abbr": "",
    "def": "선형 물질에서 \\(M = \\chi H\\)의 비례 상수 \\(\\chi\\)(SI에서 차원 없음). 음수면 반자성, 양수면 상자성이다.",
    "chapters": [
     "magnetism#moments"
    ]
   },
   {
    "ko": "잔류 분극",
    "en": "remanent polarization",
    "abbr": "",
    "def": "강유전체를 한 방향으로 분극시킨 뒤 전기장을 0으로 되돌려도 남는 분극 \\(P_r\\).",
    "chapters": [
     "dielectric-optical#ferroelectrics"
    ]
   },
   {
    "ko": "잔류 저항",
    "en": "residual resistivity",
    "abbr": "",
    "def": "불순물·결함 산란 때문에 절대 0도 근처까지 남는 비저항 \\(\\rho_0\\).",
    "chapters": [
     "free-electron#transport"
    ]
   },
   {
    "ko": "잔류 저항비",
    "en": "residual resistance ratio",
    "abbr": "",
    "def": "300 K 비저항과 4.2 K 비저항의 비 \\(\\rho(300)/\\rho(4.2)\\). 금속의 순도와 결정성을 재는 지표로, RRR이라 부른다.",
    "chapters": [
     "free-electron#transport"
    ]
   },
   {
    "ko": "잔류선 띠",
    "en": "reststrahlen band",
    "abbr": "",
    "def": "극성 결정에서 \\(\\omega_{TO} < \\omega < \\omega_{LO}\\)인 적외선 구간. \\(\\varepsilon < 0\\)이라 빛이 들어가지 못하고 거의 다 반사된다.",
    "chapters": [
     "dielectric-optical#optical"
    ]
   },
   {
    "ko": "재결합 중심",
    "en": "recombination center",
    "abbr": "",
    "def": "전자와 정공을 모두 잘 포획해 재결합을 일으키는 결함·불순물. 띠 중간 근처 준위를 가진 것이 가장 효과적이다.",
    "chapters": [
     "recombination#srh"
    ]
   },
   {
    "ko": "저주입",
    "en": "low-level injection",
    "abbr": "",
    "def": "과잉 캐리어 농도가 다수 캐리어 농도보다 훨씬 작은 상태(\\(\\Delta n \\ll N\\)). 다수 캐리어는 거의 그대로이고 재결합 속도는 소수 캐리어가 정한다.",
    "chapters": [
     "recombination#nonequilibrium"
    ]
   },
   {
    "ko": "적층 결함",
    "en": "stacking fault",
    "abbr": "",
    "def": "{111} 원자층의 쌓기 순서 …ABCABC…가 한 곳에서 끊긴 면결함.",
    "chapters": [
     "crystal-defects#planar"
    ]
   },
   {
    "ko": "전계 방출",
    "en": "field emission",
    "abbr": "",
    "def": "\\(E_{00} \\gg k_BT\\)일 때 페르미 준위 근처의 전자가 얇은 장벽을 곧바로 터널링하는 전도 방식. \\(\\rho_c \\propto e^{q\\phi_B/E_{00}}\\).",
    "chapters": [
     "junctions#ohmic"
    ]
   },
   {
    "ko": "전기 감수율",
    "en": "electric susceptibility",
    "abbr": "",
    "def": "분극과 거시 전기장의 비례 상수 \\(\\chi\\): \\(\\vec P = \\varepsilon_0\\chi\\vec E\\).",
    "chapters": [
     "dielectric-optical#polarization"
    ]
   },
   {
    "ko": "전기 쌍극자 모멘트",
    "en": "electric dipole moment",
    "abbr": "",
    "def": "크기가 같고 부호가 반대인 두 전하 ±q가 거리 \\(\\vec d\\)만큼 떨어져 있을 때의 \\(\\vec p = q\\vec d\\). 음전하에서 양전하 쪽을 향한다.",
    "chapters": [
     "dielectric-optical#polarization"
    ]
   },
   {
    "ko": "전기 음성도",
    "en": "electronegativity",
    "abbr": "",
    "def": "결합한 원자가 공유 전자쌍을 자기 쪽으로 끄는 세기를 나타낸 수(폴링 척도). Si 1.90, Ga 1.81, As 2.18, N 3.04.",
    "chapters": [
     "bonding-elasticity#covalent"
    ]
   },
   {
    "ko": "전기 전도도",
    "en": "electrical conductivity",
    "abbr": "",
    "def": "전류 밀도와 전기장의 비 \\(\\sigma = J/E\\). 드루드·조머펠트 모형에서 \\(\\sigma = ne^2\\tau/m = ne\\mu\\)이고, 비저항의 역수다.",
    "chapters": [
     "free-electron#drude"
    ]
   },
   {
    "ko": "전도도",
    "en": "conductivity",
    "abbr": "",
    "def": "전류 밀도와 전기장의 비례 상수 \\(\\sigma = J/E = q(n\\mu_n + p\\mu_p)\\). 역수가 비저항 \\(\\rho\\)다.",
    "chapters": [
     "carrier-transport#drift"
    ]
   },
   {
    "ko": "전도도 유효 질량",
    "en": "conductivity effective mass",
    "abbr": "",
    "def": "전도도(이동도)를 같게 주는 평균 질량 \\(m_c = 3/(1/m_l + 2/m_t)\\). Si 전자 0.26 \\(m_e\\).",
    "chapters": [
     "band-structure#valleys"
    ]
   },
   {
    "ko": "전위",
    "en": "dislocation",
    "abbr": "",
    "def": "이미 미끄러진 영역과 아직 미끄러지지 않은 영역의 경계를 이루는 선결함. 결정의 소성 변형을 낮은 응력에서 일으킨다.",
    "chapters": [
     "crystal-defects#dislocations"
    ]
   },
   {
    "ko": "전이 금속 칼코젠 화합물",
    "en": "transition metal dichalcogenide, TMD",
    "abbr": "",
    "def": "MoS₂·WSe₂처럼 전이 금속 한 층을 칼코젠 두 층이 감싼 층상 화합물. 단층(약 0.65 nm)은 직접 간격 반도체가 된다.",
    "chapters": [
     "nanostructures#two-d-materials"
    ]
   },
   {
    "ko": "전자 비열",
    "en": "electronic heat capacity",
    "abbr": "",
    "def": "전도 전자가 품는 비열. 페르미 준위 근처 \\(k_BT\\) 안의 전자만 들떠 \\(C = (\\pi^2/2)nk_B(T/T_F)\\)로 고전값보다 약 100배 작다.",
    "chapters": [
     "free-electron#dos-heat"
    ]
   },
   {
    "ko": "전자 이동",
    "en": "electromigration",
    "abbr": "",
    "def": "큰 전류 밀도의 전자가 금속 원자에 운동량을 넘겨 원자를 이동시키는 현상. 배선에 보이드와 힐록을 만들어 수명을 정한다.",
    "chapters": [
     "free-electron#drude"
    ]
   },
   {
    "ko": "전자 친화도",
    "en": "electron affinity",
    "abbr": "",
    "def": "반도체 전도대 끝에서 진공 준위까지의 에너지 \\(q\\chi = E_{vac} - E_c\\). 도핑과 무관한 물질 상수로 쓴다(Si 4.05 eV).",
    "chapters": [
     "junctions#schottky"
    ]
   },
   {
    "ko": "전하 중립 준위",
    "en": "charge neutrality level",
    "abbr": "",
    "def": "계면 상태가 그 준위까지 채워져 있을 때 계면이 전기적으로 중성이 되는 에너지 \\(\\phi_0\\). Si에서 가전자대 위 약 0.3–0.45 eV.",
    "chapters": [
     "junctions#schottky"
    ]
   },
   {
    "ko": "점결함",
    "en": "point defect",
    "abbr": "",
    "def": "결정의 주기성을 원자 하나 크기의 범위에서 깨는 결함. 공공, 자기 격자간 원자, 치환형·격자간 불순물이 있다.",
    "chapters": [
     "crystal-defects#point-defects"
    ]
   },
   {
    "ko": "접촉 비저항",
    "en": "specific contact resistivity",
    "abbr": "",
    "def": "접촉의 단위 넓이 저항 \\(\\rho_c = (\\partial J/\\partial V)^{-1}_{V=0}\\)(Ω·cm²). 접촉 저항은 \\(\\rho_c/A\\).",
    "chapters": [
     "junctions#ohmic"
    ]
   },
   {
    "ko": "접촉 전위차",
    "en": "contact potential difference",
    "abbr": "",
    "def": "일함수가 다른 두 물질을 맞붙여 페르미 준위가 같아졌을 때 둘 사이에 생기는 전위차 \\((W_1 - W_2)/e\\).",
    "chapters": [
     "free-electron#work-function"
    ]
   },
   {
    "ko": "접합 깊이",
    "en": "junction depth",
    "abbr": "",
    "def": "확산된 도펀트 농도가 기판의 배경 농도와 같아져 pn 접합이 생기는 깊이 \\(x_j\\). \\(\\sqrt{Dt}\\)에 비례한다.",
    "chapters": [
     "crystal-defects#fick"
    ]
   },
   {
    "ko": "정공",
    "en": "hole",
    "abbr": "",
    "def": "거의 찬 띠의 빈자리. 남은 전자 전체의 운동이 전하 \\(+e\\), 결정 운동량 \\(-\\vec k_e\\), 띠 꼭대기에서 양의 질량 \\(-m^*\\)인 입자 하나의 운동과 같다.",
    "chapters": [
     "electron-dynamics#holes"
    ]
   },
   {
    "ko": "정공형 궤도",
    "en": "hole-like orbit",
    "abbr": "",
    "def": "등에너지선이 빈 상태 영역(예: 영역 모서리 M점)을 둘러싸 전자가 양전하처럼 반대 방향으로 도는 궤도. 금속의 양의 홀 계수를 설명한다.",
    "chapters": [
     "electron-dynamics#cyclotron"
    ]
   },
   {
    "ko": "정규 모드",
    "en": "normal mode",
    "abbr": "",
    "def": "모든 원자가 같은 진동수로, 정해진 위상 관계를 유지하며 진동하는 결합 진동의 독립적인 해. 원자 \\(N\\)개 1차원 사슬에는 \\(N\\)개가 있다.",
    "chapters": [
     "phonons#chain"
    ]
   },
   {
    "ko": "정상 과정",
    "en": "normal process",
    "abbr": "",
    "def": "결정 운동량이 \\(\\vec k_1 + \\vec k_2 = \\vec k_3\\)로 보존되는 포논–포논 산란. 포논 분포를 섞을 뿐 열 흐름을 직접 줄이지 않는다.",
    "chapters": [
     "thermal-properties#conduction"
    ]
   },
   {
    "ko": "정수 양자 홀 효과",
    "en": "integer quantum Hall effect",
    "abbr": "",
    "def": "강한 자기장과 저온의 2DEG에서 홀 저항이 \\(h/\\nu e^2\\)(\\(\\nu\\) 정수)의 평탄을 이루고 그동안 세로 저항이 0이 되는 현상.",
    "chapters": [
     "nanostructures#quantum-hall"
    ]
   },
   {
    "ko": "제너 이방성 비",
    "en": "Zener anisotropy ratio",
    "abbr": "",
    "def": "입방정 탄성 이방성의 척도 \\(A = 2C_{44}/(C_{11} - C_{12})\\). 1이면 등방이며 W 1.01, Si 1.56, Cu 3.21.",
    "chapters": [
     "bonding-elasticity#anisotropy"
    ]
   },
   {
    "ko": "조머펠트 계수",
    "en": "Sommerfeld coefficient",
    "abbr": "",
    "def": "전자 비열 \\(C = \\gamma T\\)의 계수. 자유 전자에서 \\(\\gamma = \\pi^2 nk_B^2/2E_F\\)이고, 실측과의 비가 열적 유효 질량이다.",
    "chapters": [
     "free-electron#dos-heat"
    ]
   },
   {
    "ko": "조머펠트 모형",
    "en": "Sommerfeld model",
    "abbr": "",
    "def": "드루드의 자유 전자 기체에 파울리 배타 원리와 페르미–디랙 통계를 넣은 양자 자유 전자 모형(1928).",
    "chapters": [
     "free-electron#sommerfeld"
    ]
   },
   {
    "ko": "조이스–딕슨 근사",
    "en": "Joyce–Dixon approximation",
    "abbr": "",
    "def": "\\(n = N_cF_{1/2}(\\eta)\\)를 \\(r = n/N_c\\)의 급수 \\(\\eta \\approx \\ln r + r/\\sqrt8 - 4.95\\times10^{-3}r^2 + \\cdots\\)로 뒤집어 축퇴 반도체의 페르미 준위를 구하는 근사.",
    "chapters": [
     "carrier-statistics#degenerate"
    ]
   },
   {
    "ko": "조화 근사",
    "en": "harmonic approximation",
    "abbr": "",
    "def": "원자 사이 퍼텐셜 에너지를 평형 위치 근처에서 2차식(포물선)으로 근사하는 것. 결합이 용수철 상수 \\(C = d^2U/dr^2\\)인 용수철처럼 행동한다.",
    "chapters": [
     "phonons#chain"
    ]
   },
   {
    "ko": "조화 진동자",
    "en": "harmonic oscillator",
    "abbr": "",
    "def": "변위에 비례하는 복원력 \\(F = -kx\\)를 받는 진동계. 퍼텐셜 극소점 근처의 모든 결합은 조화 진동자로 근사된다.",
    "chapters": [
     "bonding-elasticity#lj"
    ]
   },
   {
    "ko": "종 질량",
    "en": "longitudinal mass",
    "abbr": "",
    "def": "회전 타원체 골짜기의 축 방향 유효 질량 \\(m_l\\). Si \\(0.98\\), Ge \\(1.64\\,m_e\\).",
    "chapters": [
     "band-structure#valleys"
    ]
   },
   {
    "ko": "종파",
    "en": "longitudinal wave",
    "abbr": "",
    "def": "원자가 파동의 진행 방향과 나란히 움직이는 파동(L). 결합을 직접 늘이고 줄이므로 같은 \\(k\\)에서 보통 횡파보다 진동수가 높다.",
    "chapters": [
     "phonons#phonon3d"
    ]
   },
   {
    "ko": "주기 경계 조건",
    "en": "periodic boundary condition",
    "abbr": "",
    "def": "한 변 \\(L\\)인 상자의 마주 보는 면을 이어 \\(\\psi(x+L) = \\psi(x)\\)로 두는 경계 조건. 허용 파수가 \\(k = 2\\pi n/L\\)로 띄엄띄엄해진다.",
    "chapters": [
     "free-electron#sommerfeld"
    ]
   },
   {
    "ko": "주입 속도",
    "en": "injection velocity",
    "abbr": "",
    "def": "탄도 트랜지스터에서 소스에서 장벽 꼭대기로 들어오는 전자의 평균 속도. 대략 단방향 열속도 \\(\\sqrt{2k_BT/\\pi m^*}\\)이며 탄도 한계 전류를 정한다.",
    "chapters": [
     "nanostructures#ballistic"
    ]
   },
   {
    "ko": "준고전 모형",
    "en": "semiclassical model",
    "abbr": "",
    "def": "띠 구조 \\(E(\\vec k)\\)는 양자역학으로 구하고, 그 위의 전자 운동은 \\(\\vec v = \\hbar^{-1}\\nabla_{\\vec k}E\\)와 \\(\\hbar\\dot{\\vec k} = \\vec F_\\text{ext}\\)로 고전적으로 다루는 모형.",
    "chapters": [
     "electron-dynamics#semiclassical"
    ]
   },
   {
    "ko": "중성 불순물 산란",
    "en": "neutral impurity scattering",
    "abbr": "",
    "def": "전하가 없는(이온화되지 않은) 불순물이나 결함에 의한 산란. 이동도가 온도와 거의 무관하고 중성 불순물 농도에 반비례하며, 저온 동결 영역에서 중요하다.",
    "chapters": [
     "carrier-transport#scattering"
    ]
   },
   {
    "ko": "중성자 비탄성 산란",
    "en": "inelastic neutron scattering",
    "abbr": "",
    "def": "열중성자가 결정에서 포논을 만들거나 흡수하며 산란될 때 에너지와 파수의 변화를 재어 포논 분산을 영역 전체에서 측정하는 방법.",
    "chapters": [
     "phonons#scattering"
    ]
   },
   {
    "ko": "중심 방정식",
    "en": "central equation",
    "abbr": "",
    "def": "슈뢰딩거 방정식을 평면파 \\(e^{i(\\vec k-\\vec G)\\cdot\\vec r}\\)로 전개해 얻는 계수들의 연립 방정식. 행렬 고윳값 문제로 띠 에너지를 준다.",
    "chapters": [
     "band-structure#nfe"
    ]
   },
   {
    "ko": "중심 세포 보정",
    "en": "central-cell correction",
    "abbr": "",
    "def": "불순물 바로 근처에서 연속 유전체 가정이 깨져 수소 모형의 이온화 에너지가 원소마다 달라지는 효과.",
    "chapters": [
     "carrier-statistics#dopants"
    ]
   },
   {
    "ko": "쥘리에르 모형",
    "en": "Jullière model",
    "abbr": "",
    "def": "스핀 보존 터널링의 전도도가 같은 스핀 상태 밀도의 곱에 비례한다고 보고 \\(\\text{TMR} = 2P_1P_2/(1-P_1P_2)\\)을 얻는 모형.",
    "chapters": [
     "magnetism#spintronics"
    ]
   },
   {
    "ko": "직접 띠 간격",
    "en": "direct band gap",
    "abbr": "",
    "def": "전도대 바닥과 가전자대 꼭대기가 같은 \\(\\vec k\\)에 있는 띠 간격. GaAs처럼 광자 흡수·방출이 포논 없이 일어나 발광 소자에 쓴다.",
    "chapters": [
     "band-structure#semiconductors"
    ]
   },
   {
    "ko": "진성 영역",
    "en": "intrinsic region",
    "abbr": "",
    "def": "온도가 높아 진성 농도 \\(n_i\\)가 도핑을 넘어 \\(n \\approx p \\approx n_i\\)가 되는 영역. 아레니우스 기울기가 \\(E_g/2\\)다.",
    "chapters": [
     "carrier-statistics#regimes"
    ]
   },
   {
    "ko": "진성 준위",
    "en": "intrinsic level",
    "abbr": "",
    "def": "진성 반도체(\\(n = p\\))의 페르미 준위. \\(E_i - E_v = E_g/2 + (kT/2)\\ln(N_v/N_c)\\)로 띠 간격 중앙 근처에 있다.",
    "chapters": [
     "carrier-statistics#intrinsic"
    ]
   },
   {
    "ko": "질량 작용 법칙",
    "en": "law of mass action",
    "abbr": "",
    "def": "평형·비축퇴 반도체에서 전자와 정공 농도의 곱이 도핑과 무관하게 \\(np = n_i^2 = N_cN_ve^{-E_g/kT}\\)로 일정하다는 법칙.",
    "chapters": [
     "carrier-statistics#intrinsic"
    ]
   },
   {
    "ko": "채움 인자",
    "en": "filling factor",
    "abbr": "",
    "def": "채워진 (스핀 포함) 란다우 준위의 수 \\(\\nu = n_sh/eB\\).",
    "chapters": [
     "nanostructures#quantum-hall"
    ]
   },
   {
    "ko": "채움률",
    "en": "packing fraction",
    "abbr": "",
    "def": "최근접 원자가 닿는 단단한 공으로 볼 때 셀 부피 중 공이 차지하는 비율. SC 0.524, BCC 0.680, FCC·HCP 0.740, 다이아몬드 0.340.",
    "chapters": [
     "crystal-structure#cubic"
    ]
   },
   {
    "ko": "체심 입방",
    "en": "body-centered cubic",
    "abbr": "",
    "def": "정육면체 꼭짓점과 몸 중심에 격자점이 있는 입방 격자. 셀당 2개, 배위수 8, 채움률 68%. Fe(α), W, Mo가 이 구조다.",
    "chapters": [
     "crystal-structure#cubic"
    ]
   },
   {
    "ko": "체적 탄성률",
    "en": "bulk modulus",
    "abbr": "",
    "def": "정수압과 부피 변화율의 비 \\(B = -V\\,dp/dV\\). 입방정에서 \\(B = (C_{11} + 2C_{12})/3\\), Si 97.8 GPa.",
    "chapters": [
     "bonding-elasticity#anisotropy"
    ]
   },
   {
    "ko": "초격자",
    "en": "superlattice",
    "abbr": "",
    "def": "서로 다른 반도체 층(예: GaAs/AlGaAs)을 수 nm 주기로 번갈아 쌓은 인공 결정. 주기가 커서 좁은 미니띠와 짧은 블로흐 주기를 갖는다.",
    "chapters": [
     "electron-dynamics#bloch"
    ]
   },
   {
    "ko": "초상자성",
    "en": "superparamagnetism",
    "abbr": "",
    "def": "단자구 입자가 너무 작아 열 요동으로 자화가 측정 시간보다 빨리 뒤집혀, 입자 집단이 큰 모멘트의 상자성체처럼 보이는 상태.",
    "chapters": [
     "magnetism#domains"
    ]
   },
   {
    "ko": "축소 영역 그림",
    "en": "reduced zone scheme",
    "abbr": "",
    "def": "모든 띠를 역격자 벡터만큼 옮겨 제1 브릴루앙 영역 안에 겹쳐 그린 \\(E(k)\\) 그림. 반도체 띠 구조도의 표준 형식이다.",
    "chapters": [
     "band-structure#zones"
    ]
   },
   {
    "ko": "축퇴 반도체",
    "en": "degenerate semiconductor",
    "abbr": "",
    "def": "페르미 준위가 띠 끝에서 \\(3kT\\) 안이나 띠 안에 있을 만큼 고농도로 도핑된 반도체. 볼츠만 근사 대신 페르미–디랙 적분을 써야 한다.",
    "chapters": [
     "carrier-statistics#degenerate"
    ]
   },
   {
    "ko": "축퇴 섭동 이론",
    "en": "degenerate perturbation theory",
    "abbr": "",
    "def": "에너지가 같거나 가까운 상태들 사이의 작은 섭동을 그 상태들만의 작은 행렬로 풀어 준위의 갈라짐을 구하는 방법. 영역 경계의 2×2 문제가 대표 예다.",
    "chapters": [
     "band-structure#nfe"
    ]
   },
   {
    "ko": "축퇴 인자",
    "en": "degeneracy factor",
    "abbr": "",
    "def": "불순물이 캐리어 하나를 붙잡는 방법의 수로, 이온화율 \\(1/(1 + g\\,e^{\\pm(E_F - E_{d,a})/kT})\\)에 들어간다. 도너 \\(g_D = 2\\)(스핀), 억셉터 \\(g_A = 4\\)(스핀 × 겹친 정공 띠).",
    "chapters": [
     "carrier-statistics#dopants"
    ]
   },
   {
    "ko": "충전 에너지",
    "en": "charging energy",
    "abbr": "",
    "def": "정전 용량 \\(C\\)인 섬에 전자 하나를 더할 때 드는 에너지 \\(E_C = e^2/2C\\).",
    "chapters": [
     "nanostructures#single-electron"
    ]
   },
   {
    "ko": "치환형 불순물",
    "en": "substitutional impurity",
    "abbr": "",
    "def": "다른 원소의 원자가 격자점을 차지한 점결함. 실리콘 속 붕소·인·비소 도펀트가 대표적이다.",
    "chapters": [
     "crystal-defects#point-defects"
    ]
   },
   {
    "ko": "카우기–토머스 식",
    "en": "Caughey–Thomas formula",
    "abbr": "",
    "def": "도핑에 따른 이동도의 경험식 \\(\\mu = \\mu_\\text{min} + (\\mu_\\text{max} - \\mu_\\text{min})/(1 + (N/N_\\text{ref})^\\alpha)\\). 실리콘 전자는 1414에서 고농도 68 cm²/(V·s)로 줄어든다.",
    "chapters": [
     "carrier-transport#mobility"
    ]
   },
   {
    "ko": "카피차 저항",
    "en": "Kapitza resistance",
    "abbr": "",
    "def": "계면 열저항의 다른 이름. 액체 헬륨과 고체 경계에서 이를 처음 발견한 카피차의 이름을 땄다.",
    "chapters": [
     "thermal-properties#nanoscale"
    ]
   },
   {
    "ko": "칼날 전위",
    "en": "edge dislocation",
    "abbr": "",
    "def": "버거스 벡터가 전위선에 수직인 전위. 여분의 반평면이 끝나는 선이다.",
    "chapters": [
     "crystal-defects#dislocations"
    ]
   },
   {
    "ko": "쿨롱 다이아몬드",
    "en": "Coulomb diamond",
    "abbr": "",
    "def": "단전자 트랜지스터의 전류를 게이트 전압과 소스–드레인 전압의 지도로 그릴 때 전류가 막힌 마름모 영역. 높이로 충전 에너지를 읽는다.",
    "chapters": [
     "nanostructures#single-electron"
    ]
   },
   {
    "ko": "쿨롱 봉쇄",
    "en": "Coulomb blockade",
    "abbr": "",
    "def": "작은 섬에 전자 하나를 더 넣는 정전 에너지가 열에너지보다 커서 터널링 전류가 막히는 현상.",
    "chapters": [
     "nanostructures#single-electron"
    ]
   },
   {
    "ko": "퀴리 법칙",
    "en": "Curie law",
    "abbr": "",
    "def": "약한 자기장에서 독립 모멘트의 자화율이 온도에 반비례하는 법칙 \\(\\chi = C/T\\).",
    "chapters": [
     "magnetism#dia-para"
    ]
   },
   {
    "ko": "퀴리 상수",
    "en": "Curie constant",
    "abbr": "",
    "def": "퀴리 법칙의 비례 상수 \\(C = \\mu_0Np_{\\text{eff}}^2\\mu_B^2/3k_B\\)(K).",
    "chapters": [
     "magnetism#dia-para"
    ]
   },
   {
    "ko": "퀴리 온도",
    "en": "Curie temperature",
    "abbr": "",
    "def": "강자성체의 자발 자화가 사라지는 온도 \\(T_C\\). 평균장에서 \\(T_C = \\lambda C\\). Fe 1043 K, Co 1388 K, Ni 627 K.",
    "chapters": [
     "magnetism#exchange"
    ]
   },
   {
    "ko": "퀴리–바이스 법칙",
    "en": "Curie–Weiss law",
    "abbr": "",
    "def": "상전이(질서) 온도 위에서 감수율이 \\(\\chi = C/(T - \\theta)\\)로 커지는 법칙. 강유전체와 강자성체(\\(\\theta > 0\\))에서 \\(T \\to \\theta\\)일 때 발산하며, \\(\\theta < 0\\)이면 반강자성 상호작용을 뜻한다.",
    "chapters": [
     "dielectric-optical#ferroelectrics"
    ]
   },
   {
    "ko": "크기 효과",
    "en": "size effect",
    "abbr": "",
    "def": "금속의 두께나 선폭이 평균 자유 행로와 비슷해질 때 표면·결정립계 산란이 더해져 비저항이 커지는 현상.",
    "chapters": [
     "free-electron#size-effect"
    ]
   },
   {
    "ko": "크라머스–크로니히 관계",
    "en": "Kramers–Kronig relations",
    "abbr": "",
    "def": "인과율에서 나오는 \\(\\varepsilon'\\)과 \\(\\varepsilon''\\) 사이의 적분 관계. 한쪽을 모든 진동수에서 알면 다른 쪽이 정해지며, 정적 유전율은 흡수를 \\(1/\\omega\\)로 가중한 합이다.",
    "chapters": [
     "dielectric-optical#lorentz"
    ]
   },
   {
    "ko": "클라우지우스–모소티 식",
    "en": "Clausius–Mossotti relation",
    "abbr": "",
    "def": "로런츠 국소장에서 나오는 미시 분극률과 거시 유전율의 관계 \\((\\varepsilon_r - 1)/(\\varepsilon_r + 2) = N\\alpha/3\\varepsilon_0\\). 광학 진동수에서는 로런츠–로렌츠 식이 된다.",
    "chapters": [
     "dielectric-optical#local-field"
    ]
   },
   {
    "ko": "탄도 수송",
    "en": "ballistic transport",
    "abbr": "",
    "def": "도체가 평균 자유 행로보다 짧아 전자가 산란 없이 지나가는 수송. 저항은 도체가 아니라 전극과의 이음매에서 생긴다.",
    "chapters": [
     "nanostructures#ballistic"
    ]
   },
   {
    "ko": "탄성 강성 상수",
    "en": "elastic stiffness constants",
    "abbr": "",
    "def": "후크 법칙 \\(\\sigma_i = C_{ij}\\varepsilon_j\\)의 비례 상수. 입방정은 \\(C_{11}, C_{12}, C_{44}\\) 셋이며 Si는 165.7, 63.9, 79.6 GPa.",
    "chapters": [
     "bonding-elasticity#stress-strain"
    ]
   },
   {
    "ko": "터널 자기 저항",
    "en": "tunnel magnetoresistance, TMR",
    "abbr": "",
    "def": "자기 터널 접합의 저항 변화율 \\((R_{AP} - R_P)/R_P\\). CoFeB/MgO에서 실온 수백 %에 이른다.",
    "chapters": [
     "magnetism#spintronics"
    ]
   },
   {
    "ko": "터널링 특성 에너지",
    "en": "tunneling characteristic energy",
    "abbr": "",
    "def": "\\(E_{00} = (q\\hbar/2)\\sqrt{N/m^*\\varepsilon_s}\\). 페르미 준위에서 장벽 투과 확률이 \\(e^{-q\\phi_B/E_{00}}\\)이며, \\(k_BT\\)와 비교해 전도 방식을 가른다.",
    "chapters": [
     "junctions#ohmic"
    ]
   },
   {
    "ko": "트랩",
    "en": "trap",
    "abbr": "",
    "def": "띠 간격 안에 준위를 만들어 캐리어를 붙잡는 결함. 잡은 캐리어를 다시 방출하면 포획 중심, 짝을 잡아 재결합시키면 재결합 중심으로 작용한다.",
    "chapters": [
     "recombination#srh"
    ]
   },
   {
    "ko": "파속",
    "en": "wave packet",
    "abbr": "",
    "def": "중심 파수 \\(k_0\\) 근처의 블로흐 상태들을 겹쳐 공간의 좁은 영역에 모은 파동. 포락선이 군속도로 움직여 전자를 입자처럼 다룰 수 있게 한다.",
    "chapters": [
     "electron-dynamics#wavepacket"
    ]
   },
   {
    "ko": "파울리 상자성",
    "en": "Pauli paramagnetism",
    "abbr": "",
    "def": "페르미 준위 근처 전자만 스핀을 뒤집어 생기는 전도 전자의 상자성 \\(\\chi_P = \\mu_0\\mu_B^2g(E_F)\\). 온도와 거의 무관하다.",
    "chapters": [
     "magnetism#dia-para"
    ]
   },
   {
    "ko": "판호버 특이점",
    "en": "van Hove singularity",
    "abbr": "",
    "def": "\\(\\nabla_k E = 0\\)인 임계점(극값·안장점)에서 상태 밀도가 발산하거나 꺾이는 것. 2차원 안장점에서는 로그 발산한다.",
    "chapters": [
     "band-structure#tight-binding"
    ]
   },
   {
    "ko": "패시베이션",
    "en": "passivation",
    "abbr": "",
    "def": "표면 재결합을 줄이는 처리. 계면 트랩을 수소·산소로 묶는 화학적 방식과 막의 고정 전하로 한 종류 캐리어를 밀어내는 전계 효과 방식이 있다.",
    "chapters": [
     "recombination#surface"
    ]
   },
   {
    "ko": "퍼텐셜 푸리에 성분",
    "en": "Fourier component of the potential",
    "abbr": "",
    "def": "주기 퍼텐셜을 역격자 벡터로 전개한 \\(U(\\vec r) = \\sum_{\\vec G} U_{\\vec G}e^{i\\vec G\\cdot\\vec r}\\)의 계수 \\(U_{\\vec G}\\). 거의 자유 전자 모형에서 경계의 띠 간격 \\(2|U_{\\vec G}|\\)를 정한다.",
    "chapters": [
     "band-structure#nfe"
    ]
   },
   {
    "ko": "페르미 구",
    "en": "Fermi sphere",
    "abbr": "",
    "def": "절대 0도에서 전자가 채운 k 공간의 구. 반지름은 \\(k_F = (3\\pi^2n)^{1/3}\\)이다.",
    "chapters": [
     "free-electron#sommerfeld"
    ]
   },
   {
    "ko": "페르미 면",
    "en": "Fermi surface",
    "abbr": "",
    "def": "k 공간에서 찬 상태와 빈 상태를 가르는 경계면. 자유 전자에서는 구면이고, 전기 전도와 비열은 이 면 근처의 전자가 정한다.",
    "chapters": [
     "free-electron#sommerfeld"
    ]
   },
   {
    "ko": "페르미 면 포개짐",
    "en": "Fermi-surface nesting",
    "abbr": "",
    "def": "페르미 면의 넓은 부분이 한 벡터 \\(\\vec Q\\)만큼 옮겨 다른 부분과 겹치는 성질. 전하 밀도파·반강자성 같은 불안정성을 부른다.",
    "chapters": [
     "band-structure#tight-binding"
    ]
   },
   {
    "ko": "페르미 속도",
    "en": "Fermi velocity",
    "abbr": "",
    "def": "페르미 면 위 전자의 속력 \\(v_F = \\hbar k_F/m\\). 구리는 \\(1.57\\times10^6\\) m/s로 온도와 거의 무관하다.",
    "chapters": [
     "free-electron#sommerfeld"
    ]
   },
   {
    "ko": "페르미 에너지",
    "en": "Fermi energy",
    "abbr": "",
    "def": "절대 0도에서 가장 높이 찬 상태의 에너지 \\(E_F = \\hbar^2k_F^2/2m\\). 구리는 7.0 eV다.",
    "chapters": [
     "free-electron#sommerfeld"
    ]
   },
   {
    "ko": "페르미 온도",
    "en": "Fermi temperature",
    "abbr": "",
    "def": "페르미 에너지를 온도로 바꾼 값 \\(T_F = E_F/k_B\\). 금속은 \\(10^4\\)–\\(10^5\\) K여서 상온의 전자 기체는 강하게 축퇴되어 있다.",
    "chapters": [
     "free-electron#sommerfeld"
    ]
   },
   {
    "ko": "페르미 준위 고정",
    "en": "Fermi level pinning",
    "abbr": "",
    "def": "계면 상태 밀도가 커서 계면의 페르미 준위가 전하 중립 준위 근처에 묶이는 현상. 장벽 높이가 금속과 거의 무관해진다.",
    "chapters": [
     "junctions#schottky"
    ]
   },
   {
    "ko": "페르미 파수",
    "en": "Fermi wave number",
    "abbr": "",
    "def": "페르미 구의 반지름 \\(k_F = (3\\pi^2 n)^{1/3}\\). 구리는 13.6 nm⁻¹이다.",
    "chapters": [
     "free-electron#sommerfeld"
    ]
   },
   {
    "ko": "페르미–디랙 분포",
    "en": "Fermi–Dirac distribution",
    "abbr": "",
    "def": "배타 원리를 따르는 입자가 에너지 \\(E\\)의 상태를 차지할 확률 \\(f(E) = 1/(e^{(E-\\mu)/k_BT}+1)\\).",
    "chapters": [
     "free-electron#dos-heat"
    ]
   },
   {
    "ko": "페리자성",
    "en": "ferrimagnetism",
    "abbr": "",
    "def": "크기나 수가 다른 두 부격자 모멘트가 반대로 정렬해 알짜 자화가 남는 질서. 페라이트 Fe₃O₄가 대표적이다.",
    "chapters": [
     "magnetism#order"
    ]
   },
   {
    "ko": "편광",
    "en": "polarization",
    "abbr": "",
    "def": "격자 파동에서 원자가 움직이는 방향을 나타내는 단위 벡터 \\(\\hat e\\). 파수 벡터와 나란하면 종파, 수직이면 횡파다.",
    "chapters": [
     "phonons#phonon3d"
    ]
   },
   {
    "ko": "평균 자유 경로",
    "en": "mean free path",
    "abbr": "",
    "def": "두 산란 사이에 캐리어가 날아가는 평균 거리 \\(\\ell = v_\\text{th}\\tau\\). 상온 저도핑 실리콘 전자는 수십 nm다.",
    "chapters": [
     "carrier-transport#drift"
    ]
   },
   {
    "ko": "평균 자유 행로",
    "en": "mean free path",
    "abbr": "",
    "def": "전자가 두 번 산란되는 사이에 움직이는 평균 거리 \\(\\ell = v_F\\tau\\). 구리는 300 K에서 약 40 nm다.",
    "chapters": [
     "free-electron#transport"
    ]
   },
   {
    "ko": "평균장 이론",
    "en": "mean-field theory",
    "abbr": "",
    "def": "한 스핀이 느끼는 이웃의 영향을 평균값으로 바꾸어 자기 일관 방정식으로 푸는 근사. 요동을 무시해 전이 온도를 과대평가한다.",
    "chapters": [
     "magnetism#exchange"
    ]
   },
   {
    "ko": "평탄 띠 전압",
    "en": "flat-band voltage",
    "abbr": "",
    "def": "반도체 띠를 평평하게(\\(\\psi_s = 0\\)) 만드는 게이트 전압 \\(V_{FB} = \\phi_{ms} - Q_f/C_{ox}\\).",
    "chapters": [
     "junctions#mos"
    ]
   },
   {
    "ko": "포논",
    "en": "phonon",
    "abbr": "",
    "def": "격자 진동의 정규 모드 하나가 가진 에너지 양자 \\(\\hbar\\omega\\). 결정 운동량 \\(\\hbar\\vec q\\)를 가진 보손이며 개수가 보존되지 않는다.",
    "chapters": [
     "phonons#quantum"
    ]
   },
   {
    "ko": "포논 간격",
    "en": "phonon gap",
    "abbr": "",
    "def": "이원자 사슬처럼 세포 안 원자 질량이 다를 때 영역 경계에서 음향·광학 가지 사이에 생기는, 진행 격자 파동이 없는 진동수 구간. 폭은 \\(\\sqrt{2C/M_2} - \\sqrt{2C/M_1}\\)이다.",
    "chapters": [
     "phonons#diatomic"
    ]
   },
   {
    "ko": "포논 보조 흡수",
    "en": "phonon-assisted absorption",
    "abbr": "",
    "def": "간접 띠 간격 반도체에서 광자와 함께 포논을 흡수하거나 방출하여 결정 운동량을 맞추는 띠 간 흡수. \\(\\alpha \\propto (\\hbar\\omega - E_g \\pm E_{ph})^2\\).",
    "chapters": [
     "dielectric-optical#absorption-edge"
    ]
   },
   {
    "ko": "포논 상태 밀도",
    "en": "phonon density of states",
    "abbr": "",
    "def": "진동수 \\(\\omega\\) 근처 단위 진동수 구간에 있는 포논 모드 수 \\(g(\\omega)\\). 전체 넓이는 \\(3N\\)이고 비열·열에너지를 모두 정한다.",
    "chapters": [
     "thermal-properties#dos"
    ]
   },
   {
    "ko": "포논 평균 자유 행로",
    "en": "phonon mean free path",
    "abbr": "",
    "def": "포논이 산란되기 전까지 가는 평균 거리 \\(\\ell\\). 기체 운동론 \\(\\kappa = \\tfrac13Cv\\ell\\)로 상온 Si는 약 42 nm로 추정된다.",
    "chapters": [
     "thermal-properties#conduction"
    ]
   },
   {
    "ko": "포논 평균 자유 행로 분포",
    "en": "phonon mean-free-path spectrum",
    "abbr": "",
    "def": "열전도에 대한 기여를 포논 자유 행로별로 나눈 분포. 상온 Si는 수백 nm–µm까지 퍼져 있어 나노 구조의 열전도 감소를 정한다.",
    "chapters": [
     "thermal-properties#nanoscale"
    ]
   },
   {
    "ko": "포크트 표기",
    "en": "Voigt notation",
    "abbr": "",
    "def": "대칭 텐서의 첨자 쌍을 하나의 번호로 줄이는 표기(xx→1, yy→2, zz→3, yz→4, zx→5, xy→6). 탄성 상수를 6×6 행렬 \\(C_{ij}\\)로 쓰게 한다.",
    "chapters": [
     "bonding-elasticity#stress-strain"
    ]
   },
   {
    "ko": "포화 전류 밀도",
    "en": "saturation current density",
    "abbr": "",
    "def": "이상 다이오드의 역방향 포화 전류 \\(J_0 = qn_i^2(D_n/L_nN_A + D_p/L_pN_D)\\). \\(n_i^2\\)에 비례한다.",
    "chapters": [
     "junctions#bias"
    ]
   },
   {
    "ko": "포획 단면적",
    "en": "capture cross section",
    "abbr": "",
    "def": "결함이 캐리어를 포획하는 유효 넓이 \\(\\sigma\\)(cm²). 포획 수명은 \\(\\tau = 1/(\\sigma v_{th}N_t)\\)이다.",
    "chapters": [
     "recombination#srh"
    ]
   },
   {
    "ko": "폰 클리칭 상수",
    "en": "von Klitzing constant",
    "abbr": "",
    "def": "양자 홀 저항의 기본 단위 \\(R_K = h/e^2 = 25\\,812.807\\) Ω. 2019년 SI 재정의 이후 정확한 값이다.",
    "chapters": [
     "nanostructures#quantum-hall"
    ]
   },
   {
    "ko": "폴리타입",
    "en": "polytype",
    "abbr": "",
    "def": "같은 화학식의 층을 서로 다른 순서로 쌓아 생기는 결정 구조들. SiC의 3C(ABC), 4H(ABCB), 6H(ABCACB)가 대표적이며 띠 간격이 서로 다르다.",
    "chapters": [
     "crystal-structure#cubic"
    ]
   },
   {
    "ko": "표류 속도",
    "en": "drift velocity",
    "abbr": "",
    "def": "전기장 속에서 전자 무리 전체가 한쪽으로 밀려가는 평균 속도 \\(v_d = e\\tau E/m\\). 열운동 속력보다 보통 10⁶배 이상 느리다.",
    "chapters": [
     "free-electron#drude"
    ]
   },
   {
    "ko": "표류–확산 전류식",
    "en": "drift–diffusion equations",
    "abbr": "",
    "def": "전자·정공 전류를 표류와 확산의 합으로 쓰는 식 \\(J_n = qn\\mu_nE + qD_n\\,dn/dx\\), \\(J_p = qp\\mu_pE - qD_p\\,dp/dx\\). 소자 해석의 기본 방정식이다.",
    "chapters": [
     "carrier-transport#diffusion"
    ]
   },
   {
    "ko": "표면 거칠기 산란",
    "en": "surface roughness scattering",
    "abbr": "",
    "def": "MOSFET 반전층 전자가 울퉁불퉁한 Si/SiO₂ 계면에 부딪혀 일어나는 산란. 수직 전기장이 셀수록 강해진다(대략 \\(\\mu \\propto E_\\perp^{-2}\\)).",
    "chapters": [
     "carrier-transport#scattering"
    ]
   },
   {
    "ko": "표면 재결합 속도",
    "en": "surface recombination velocity",
    "abbr": "",
    "def": "표면의 재결합률을 표면 과잉 캐리어 농도로 나눈 값 \\(S = U_s/\\Delta n_s\\)(cm/s). 대략 \\(\\sigma v_{th}N_{it}\\)이다.",
    "chapters": [
     "recombination#surface"
    ]
   },
   {
    "ko": "표면 전위",
    "en": "surface potential",
    "abbr": "",
    "def": "반도체 표면과 중성 영역 사이의 전위 차 \\(\\psi_s\\). 띠가 아래로 굽으면 양(+)이다.",
    "chapters": [
     "junctions#mos"
    ]
   },
   {
    "ko": "푸아송 방정식",
    "en": "Poisson's equation",
    "abbr": "",
    "def": "전위와 전하 밀도의 관계 \\(d^2V/dx^2 = -\\rho/\\varepsilon_s\\). 접합의 전기장과 띠 굽음을 정한다.",
    "chapters": [
     "junctions#depletion"
    ]
   },
   {
    "ko": "푸아송 비",
    "en": "Poisson's ratio",
    "abbr": "",
    "def": "한 방향으로 당길 때 옆 방향 수축 변형과 길이 방향 변형의 비 \\(\\nu = -\\varepsilon_\\text{옆}/\\varepsilon_\\text{길이}\\). 결정에서는 두 방향의 조합에 따라 다르다.",
    "chapters": [
     "bonding-elasticity#anisotropy"
    ]
   },
   {
    "ko": "푹스–존트하이머 모형",
    "en": "Fuchs–Sondheimer model",
    "abbr": "",
    "def": "얇은 막에서 표면의 확산 반사가 늘리는 비저항을 볼츠만 방정식으로 계산한 모형. 두꺼운 막에서 \\(\\rho/\\rho_0 \\approx 1 + 3(1-p)\\lambda/8t\\)이다.",
    "chapters": [
     "free-electron#size-effect"
    ]
   },
   {
    "ko": "프렌켈 결함",
    "en": "Frenkel defect",
    "abbr": "",
    "def": "이온이 제자리를 떠나 가까운 격자간 자리로 옮겨 생긴 공공과 격자간 이온의 쌍. 농도는 \\(\\sqrt{NN'}e^{-E_F/2kT}\\)이다.",
    "chapters": [
     "crystal-defects#point-defects"
    ]
   },
   {
    "ko": "플라스마 진동수",
    "en": "plasma frequency",
    "abbr": "",
    "def": "전자 기체의 집단 진동 진동수 \\(\\omega_p = \\sqrt{ne^2/\\varepsilon_0m^*}\\). 금속은 이보다 낮은 진동수의 빛을 반사하고 높은 진동수에서 투명해진다.",
    "chapters": [
     "dielectric-optical#metals"
    ]
   },
   {
    "ko": "플라스몬",
    "en": "plasmon",
    "abbr": "",
    "def": "전자 기체가 이온 배경에 대해 진동수 \\(\\omega_p\\)로 출렁이는 집단 진동의 양자. 에너지 \\(\\hbar\\omega_p\\).",
    "chapters": [
     "dielectric-optical#metals"
    ]
   },
   {
    "ko": "픽 법칙",
    "en": "Fick's law",
    "abbr": "",
    "def": "입자 흐름이 농도 기울기에 비례해 농도가 낮은 쪽으로 향한다는 법칙 \\(F = -D\\,dn/dx\\).",
    "chapters": [
     "carrier-transport#diffusion"
    ]
   },
   {
    "ko": "픽 제1법칙",
    "en": "Fick's first law",
    "abbr": "",
    "def": "확산 플럭스가 농도 기울기에 비례한다는 법칙 \\(J = -D\\,\\partial C/\\partial x\\).",
    "chapters": [
     "crystal-defects#fick"
    ]
   },
   {
    "ko": "픽 제2법칙",
    "en": "Fick's second law",
    "abbr": "",
    "def": "제1법칙과 원자 수 보존을 합친 확산 방정식 \\(\\partial C/\\partial t = D\\,\\partial^2 C/\\partial x^2\\).",
    "chapters": [
     "crystal-defects#fick"
    ]
   },
   {
    "ko": "하이젠베르크 모형",
    "en": "Heisenberg model",
    "abbr": "",
    "def": "격자 위 스핀 사이의 교환을 \\(H = -2\\sum J_{ij}\\vec S_i\\cdot\\vec S_j\\)로 쓴 자성 모형.",
    "chapters": [
     "magnetism#exchange"
    ]
   },
   {
    "ko": "항전기장",
    "en": "coercive field",
    "abbr": "",
    "def": "강유전체의 분극을 뒤집는 데 필요한 전기장 \\(E_c\\). P–E 고리가 전기장 축과 만나는 점이다.",
    "chapters": [
     "dielectric-optical#ferroelectrics"
    ]
   },
   {
    "ko": "형상 인자",
    "en": "form factor",
    "abbr": "",
    "def": "원자 하나의 (의사)퍼텐셜이나 전자 분포를 푸리에 변환한 값. 경험적 의사퍼텐셜 방법에서는 \\(|\\vec G|^2\\) 몇 곳의 값만 맞춰 쓴다.",
    "chapters": [
     "band-structure#semiconductors"
    ]
   },
   {
    "ko": "형성 에너지",
    "en": "formation energy",
    "abbr": "",
    "def": "완전 결정에 결함 하나를 만드는 데 드는 에너지 \\(E_f\\). 실리콘 공공은 약 3.6 eV(문헌 3–4 eV)이다.",
    "chapters": [
     "crystal-defects#equilibrium"
    ]
   },
   {
    "ko": "호핑 적분",
    "en": "hopping integral",
    "abbr": "",
    "def": "강결합 모형에서 이웃 원자 오비탈 사이 해밀토니언 행렬 원소의 크기 \\(t\\). 띠 폭(\\(2zt\\))과 유효 질량을 정한다.",
    "chapters": [
     "band-structure#tight-binding"
    ]
   },
   {
    "ko": "홀 각",
    "en": "Hall angle",
    "abbr": "",
    "def": "전류 방향과 합전기장 사이의 각, \\(\\tan\\theta_H = \\mu B\\).",
    "chapters": [
     "electron-dynamics#hall"
    ]
   },
   {
    "ko": "홀 계수",
    "en": "Hall coefficient",
    "abbr": "",
    "def": "\\(R_H = E_y/(J_xB)\\). 한 종류 캐리어면 \\(1/qp\\) 또는 \\(-1/qn\\)으로, 부호가 캐리어 종류를, 크기가 농도를 준다.",
    "chapters": [
     "electron-dynamics#hall"
    ]
   },
   {
    "ko": "홀 이동도",
    "en": "Hall mobility",
    "abbr": "",
    "def": "홀 계수와 전도도의 곱 \\(\\mu_H = |R_H|\\sigma\\). 표류 이동도와 홀 인자만큼 다르다.",
    "chapters": [
     "electron-dynamics#hall"
    ]
   },
   {
    "ko": "홀 인자",
    "en": "Hall factor",
    "abbr": "",
    "def": "산란 시간의 에너지 분포 때문에 홀 계수에 붙는 보정 \\(r_H = \\langle\\tau^2\\rangle/\\langle\\tau\\rangle^2\\). 음향 포논 산란 1.18, 이온화 불순물 산란 1.93, 강자장에서 1.",
    "chapters": [
     "electron-dynamics#hall"
    ]
   },
   {
    "ko": "홀 효과",
    "en": "Hall effect",
    "abbr": "",
    "def": "자기장 속 전류의 캐리어가 옆으로 휘어 가장자리에 쌓이고, 그 전하가 만든 옆 방향 전압이 로런츠 힘과 균형을 이루는 현상.",
    "chapters": [
     "electron-dynamics#hall"
    ]
   },
   {
    "ko": "확산 계수",
    "en": "diffusion coefficient",
    "abbr": "",
    "def": "확산 흐름과 농도 기울기의 비례 상수 \\(D\\)(cm²/s)로, 한 방향에서 평균 제곱 변위가 \\(\\langle x^2\\rangle = 2Dt\\)가 되게 한다. 원자 확산은 아레니우스 꼴로 온도에 민감하고, 캐리어는 아인슈타인 관계 \\(D = \\mu k_BT/q\\)로 이동도와 이어진다.",
    "chapters": [
     "crystal-defects#diffusion"
    ]
   },
   {
    "ko": "확산 길이",
    "en": "diffusion length",
    "abbr": "",
    "def": "소수 캐리어가 재결합하기 전에 확산으로 퍼져 가는 평균 거리 \\(L = \\sqrt{D\\tau}\\).",
    "chapters": [
     "recombination#generation"
    ]
   },
   {
    "ko": "확산 수송",
    "en": "diffusive transport",
    "abbr": "",
    "def": "전자가 도체 안에서 여러 번 산란하며 나아가는 수송. 저항이 길이에 비례하는 옴의 법칙이 성립한다.",
    "chapters": [
     "nanostructures#ballistic"
    ]
   },
   {
    "ko": "확장 영역 그림",
    "en": "extended zone scheme",
    "abbr": "",
    "def": "\\(n\\)번째 띠를 \\(n\\)번째 브릴루앙 영역에 두어 자유 전자 포물선처럼 펼쳐 그린 \\(E(k)\\) 그림.",
    "chapters": [
     "band-structure#zones"
    ]
   },
   {
    "ko": "회전 타원체",
    "en": "ellipsoid of revolution",
    "abbr": "",
    "def": "타원을 한 축 둘레로 돌려 만든 입체. Si·Ge 전도대 골짜기의 등에너지면 모양으로, 축 방향 반축 \\(\\propto\\sqrt{m_l}\\), 수직 반축 \\(\\propto\\sqrt{m_t}\\)이다.",
    "chapters": [
     "band-structure#valleys"
    ]
   },
   {
    "ko": "회절",
    "en": "diffraction",
    "abbr": "",
    "def": "규칙적으로 늘어선 산란체에서 나온 파들이 특정 방향에서만 같은 위상으로 겹쳐 강해지는 현상. 결정에 X선·전자·중성자를 쏘면 원자 배열에 따라 정해진 방향으로 빔이 나간다.",
    "chapters": [
     "reciprocal-diffraction#bragg"
    ]
   },
   {
    "ko": "횡 질량",
    "en": "transverse mass",
    "abbr": "",
    "def": "회전 타원체 골짜기의 축에 수직인 방향의 유효 질량 \\(m_t\\). Si \\(0.19\\), Ge \\(0.082\\,m_e\\).",
    "chapters": [
     "band-structure#valleys"
    ]
   },
   {
    "ko": "횡파",
    "en": "transverse wave",
    "abbr": "",
    "def": "원자가 파동의 진행 방향에 수직으로 움직이는 파동(T). 수직 방향이 둘이라 두 가지가 있고, 대칭 방향에서는 같은 진동수를 갖는다.",
    "chapters": [
     "phonons#phonon3d"
    ]
   },
   {
    "ko": "후확산",
    "en": "drive-in",
    "abbr": "",
    "def": "원천을 제거하고 이미 들어간 도즈만 더 깊이 몰아넣는 확산 단계. 프로파일은 가우스 함수다.",
    "chapters": [
     "crystal-defects#fick"
    ]
   },
   {
    "ko": "훈트 규칙",
    "en": "Hund's rules",
    "abbr": "",
    "def": "덜 찬 껍질 이온의 바닥 상태를 정하는 규칙: \\(S\\) 최대, 그다음 \\(L\\) 최대, 반 미만이면 \\(J = |L-S|\\), 반 이상이면 \\(J = L+S\\).",
    "chapters": [
     "magnetism#moments"
    ]
   },
   {
    "ko": "휨 매개변수",
    "en": "bowing parameter",
    "abbr": "",
    "def": "혼정의 띠 간격이 조성에 대한 직선에서 아래로 휘는 정도 \\(b\\). \\(E_g(x) = (1-x)E_A + xE_B - bx(1-x)\\)로 쓴다(InGaAs 0.477 eV).",
    "chapters": [
     "materials-data#epi"
    ]
   },
   {
    "ko": "흡수 계수",
    "en": "absorption coefficient",
    "abbr": "",
    "def": "빛의 세기가 \\(I = I_0e^{-\\alpha z}\\)로 줄 때의 \\(\\alpha = 4\\pi\\kappa/\\lambda\\)(보통 cm⁻¹). 역수 \\(1/\\alpha\\)가 흡수 깊이다.",
    "chapters": [
     "dielectric-optical#optical"
    ]
   },
   {
    "ko": "히스테리시스",
    "en": "hysteresis",
    "abbr": "",
    "def": "응답이 현재 입력뿐 아니라 지난 이력에 의존해, 입력을 왕복시키면 닫힌 고리를 그리는 현상(P–E 고리).",
    "chapters": [
     "dielectric-optical#ferroelectrics"
    ]
   }
  ]
 }
});
