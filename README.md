# Haebin Kim — 이력서 / 포트폴리오 웹페이지

> 순수 HTML/CSS/JS 기반의 싱글 페이지 이력서 사이트.
> 카카오뱅크 AI 서비스 기획자 지원용 포트폴리오(`포트폴리오_김해빈_카카오뱅크.pdf`)와
> Workspaces 내 프로젝트 README를 웹으로 재구성합니다.

---

## 1. 기술 스택 · 원칙

| 항목 | 결정 |
|---|---|
| 스택 | **순수 HTML + CSS + Vanilla JS** (빌드 도구 없음) |
| 배포 | GitHub Pages (`index.html` 루트 하나로 완결) |
| 디자인 | 웹 최적화 새 디자인 (라이트/다크 토글 지원) |
| 반응형 | 모바일 우선, `clamp()` · CSS Grid/Flexbox |
| 링크 | `github.com/haeb98/<repo>` 기준 |
| 접근성 | 시맨틱 태그, `prefers-reduced-motion`, 키보드 포커스 |

---

## 2. 프로젝트 구조

```
haebin-resume/
├── index.html              # 단일 페이지 (모든 섹션 포함)
├── README.md               # 이 문서 (설계/구성)
└── assets/
    ├── css/
    │   └── style.css       # 전체 스타일 (디자인 토큰 + 컴포넌트)
    ├── js/
    │   └── main.js         # 네비 스크롤, 다크모드, 섹션 인터랙션
    └── img/
        ├── profile.jpg     # 프로필 사진 (포트폴리오에서 추출)
        ├── pyeonzip-logo.png
        └── og-image.png    # 소셜 공유 썸네일
```

> 데이터가 늘어나면 프로젝트 정보를 `assets/js/projects.js`의 배열로 분리해
> 카드 렌더링을 데이터 주도로 전환할 수 있음 (2차 리팩터링 옵션).

---

## 3. 웹페이지 구성 (섹션 · 기능 · 링크)

싱글 페이지 스크롤 + 상단 고정 네비게이션. 앵커(`#id`)로 섹션 이동.

### ① Header / Nav (`<header>`)
- **기능**: 상단 고정, 스크롤 시 배경 축소. 우측에 다크모드 토글 + 이메일/깃허브 아이콘.
- **링크**: `#about` `#skills` `#projects` `#others` `#contact`, GitHub(haeb98), 메일(nice2pinky@gmail.com), PDF 다운로드.

### ② Hero (`#hero`)
- **내용**: 이름(김해빈 / Haebin Kim), 한 줄 소개 "AI 모델 설계 + 서비스 기획 역량을 보유한 AI 서비스 기획자".
- **기능**: CTA 버튼 2개 — [프로젝트 보기 ↓] [이력서 PDF 다운로드].

### ③ Introduction (`#about`)
- **내용**: 프로필 사진 + 자기소개 문단, 생년월일.
- **Timeline**: Graduation(서강대 석사 2026.02 / 연세대 학사 / 고양외고), Experience(씨젠 인실리코 기획팀·FDA 연구개발팀), Awards(AI Hellothon 2024, LG Aimers 7기, 엔코아 부트캠프).
- **기능**: 학력/경력/수상 3개 서브카드, 스크롤 진입 시 fade-in.

### ④ Competencies (`#skills`)
포트폴리오 "My Skills" 3분류를 카드로:
- **AI & LLM Engineering** — PyTorch, TensorFlow, HuggingFace/Transformers, LangChain, LangGraph
- **AI Service Operations & MLOps** — Django, FastAPI, AWS(EC2/S3), MLflow, Docker
- **Product Management** — Figma, Miro, Notion, Slack, GitHub
- **기능**: 카드별 Key Domains / Key Skills 뱃지, hover 강조.

### ⑤ Featured Projects (`#projects`)
대표 3개 — 각각 확장 카드(제목 · 태그 · 기간 · 역할 · 성과 · 링크):

| # | 프로젝트 | 태그 | Repo 링크 |
|---|---|---|---|
| 01 | [씨젠] 사내 인실리코 시스템 웹서비스화 | 웹서비스 기획, Azure Cloud, PM | (사내 프로젝트 — 링크 없음) |
| 02 | [석사논문] 바이오 실험 프로토콜 생성 멀티 에이전트 | LLM, RAG, LangGraph | `haeb98/BioProtocol` |
| 03 | 편ZIP — 편의점 신상 리뷰 AI 분석 서비스 | NLP, Fine-tuning, MLflow | `haeb98/Pyeonzip_project`, `haeb98/Pzip-refactoring-ai` |

- **성과 하이라이트**: 논문(Recall +132.6%, F1 +79.7% / 단일 LLM 대비 F1 0.65→0.98), 편ZIP(BERT 정확도 90%).
- **기능**: 각 카드에 "GitHub", "자세히" 링크. 성과 수치는 stat 뱃지로 강조.

### ⑥ Other Projects (`#others`)
서브 6개를 그리드 카드로:
와인 추천 시스템 · 두피 이미지 탈모 분류 · 청소년 비행 범죄 예측 · 식음업장 수요 예측(`haeb98/LG-Aimers`) · 임산부 약사 챗봇 · 교육용 AI 라이어 게임.
- **기능**: 각 카드 기술 태그(ML/CNN/시계열/LLM 등), 관련 repo 있으면 링크(LG-Aimers).

### ⑦ Contact (`#contact`)
- **내용**: 이메일, GitHub(haeb98), (선택) LinkedIn.
- **기능**: 메일 복사 버튼, PDF 다운로드 재노출.

### ⑧ Footer
- 저작권, "Built with HTML/CSS/JS", 맨 위로 가기 버튼.

---

## 4. 프로젝트 ↔ Workspaces / 포트폴리오 매핑

| 웹 섹션 | 출처 |
|---|---|
| Featured 02 | `BioProtocol/README.md` + 포트폴리오 Project 02 (연구설계·결과) |
| Featured 03 | `Pyeonzip_project/README.md`, `Pzip-refactoring-ai`, `learn-mlflow-main`, 포트폴리오 Project 03 |
| Other · 수요예측 | `LG-Aimers/README.md` |
| Skills · LangGraph/MLflow | `LangGraph/`, `learn-mlflow-main/` |
| About / Skills 전반 | `haeb98/README.md` (GitHub 프로필) |

---

## 5. 링크 정책

- 모든 GitHub 링크는 `https://github.com/haeb98/<repo>` 형식.
- 공개 여부 미확정 저장소는 링크를 달되, 비공개면 추후 제거/교체.
- 씨젠 사내 프로젝트는 외부 링크 없이 화면 설계안 이미지·설명으로만 노출.

---

## 6. 구현 순서

1. `index.html` 뼈대 + 시맨틱 섹션
2. `assets/css/style.css` 디자인 토큰(색·타이포·간격) → 컴포넌트
3. `assets/js/main.js` 네비/다크모드/스크롤 인터랙션
4. 이미지 에셋 배치 (프로필·로고·OG)
5. GitHub Pages 배포 (`Settings → Pages → main / root`)
