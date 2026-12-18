
# My Portfolio

HTML, CSS, JavaScript를 활용하여 제작한 반응형 개인 포트폴리오 웹사이트입니다.

## 🔗 배포 주소

https://csusuy.github.io/portfolio/

## 🛠 사용 기술

- HTML5
- CSS3
- JavaScript
- GitHub API
- Formspree

## 🎨 CSS 디자인 변수 관리

CSS의 `:root` 선택자를 활용하여 웹사이트에서 공통으로 사용하는 디자인 값을 변수로 관리했습니다.

- **색상 변수**: 메인 색상, 글자 색상, 배경 색상 등을 일관성 있게 관리합니다.
- **폰트 변수**: 기본 글꼴과 제목 및 본문 글자 크기를 변수로 관리합니다.
- **여백 변수**: 섹션 간 간격을 통일하여 레이아웃을 쉽게 조정할 수 있도록 했습니다.

CSS 변수를 사용하면 여러 요소의 디자인을 한곳에서 수정할 수 있어 코드의 재사용성과 유지보수성이 높아집니다.

## ⚡ JavaScript 이벤트 처리 방식

JavaScript의 addEventListener()를 사용하여 사용자 이벤트를 처리했습니다.

- **이벤트 리스너 사용**: HTML에 인라인 이벤트 속성을 작성하는 대신 JavaScript에서 이벤트를 등록하여 HTML과 JavaScript의 역할을 분리했습니다.
- **유지보수성**: 이벤트 처리 코드를 JavaScript 파일에서 관리하여 가독성과 유지보수성을 높였습니다.
- **이벤트 위임**: 프로젝트 필터의 부모 요소인 project-filters에 하나의 클릭 이벤트를 등록하고 이벤트 전파를 활용하여 여러 자식 버튼의 클릭을 처리하도록 구현했습니다.

이벤트 위임을 통해 개별 버튼마다 이벤트를 등록하지 않아도 되므로 코드의 중복을 줄이고 효율적으로 이벤트를 관리할 수 있습니다.

## 📐 CSS Flexbox와 Grid 레이아웃 활용

화면 구성 요소의 특성에 따라 Flexbox와 CSS Grid를 구분하여 사용했습니다.

### Flexbox 활용

Flexbox는 요소를 한 방향으로 정렬하고 간격을 조절하는 데 사용했습니다.

- **Navigation**: 로고와 메뉴 항목을 가로로 정렬하기 위해 사용했습니다.
- **Hero**: 버튼을 가로로 배치하고 화면 크기에 따라 줄바꿈하도록 구성했습니다.
- **About**: 프로필과 소개 콘텐츠를 정렬하기 위해 사용했습니다.
- **Contact**: 입력 필드와 폼 요소를 세로 방향으로 배치하기 위해 사용했습니다.
- **Social Links 및 Project Filters**: 링크와 필터 버튼을 정렬하고 간격을 조절하기 위해 사용했습니다.
- **Mobile Navigation**: 활성화된 모바일 메뉴를 표시하기 위해 사용했습니다.

### CSS Grid 활용

CSS Grid는 여러 항목을 행과 열로 구성하는 2차원 레이아웃에 사용했습니다.

- **Projects**: GitHub API에서 가져온 프로젝트 카드를 반응형 격자 형태로 배치하기 위해 사용했습니다.
- **Skills**: 기술 목록을 여러 열로 정렬하여 한눈에 보기 쉽도록 구성했습니다.
- **Responsive Layout**: repeat(), auto-fit, minmax()를 활용하여 화면 크기에 따라 열의 개수가 자동으로 조정되도록 구현했습니다.

Flexbox는 주로 한 방향의 요소 정렬에, Grid는 행과 열을 함께 구성하는 격자형 레이아웃에 활용하여 반응형 웹사이트를 구현했습니다.

## 📱 모바일 우선 반응형 디자인

모바일 환경에서도 편리하게 사용할 수 있도록 Mobile First 방식을 적용했습니다.

- **기본 스타일**: 모바일 화면을 기준으로 기본 여백과 글자 크기를 설정했습니다.
- **CSS 변수**: :root를 활용하여 색상, 폰트, 여백 등 공통 디자인 값을 관리합니다.
- **태블릿 대응**: 768px 이상의 화면에서 여백과 제목 크기를 확대합니다.
- **데스크톱 대응**: 1024px 이상의 화면에서 넓은 여백과 큰 제목 크기를 적용합니다.
- **미디어 쿼리**: 화면 크기에 따라 레이아웃과 디자인이 자연스럽게 변경되도록 구성했습니다.

모바일을 기본 화면으로 설계하고 화면이 커질수록 스타일을 확장하여 다양한 기기에서 일관된 사용자 경험을 제공하도록 구현했습니다.

## 🗂 JavaScript 중앙 상태 관리

JavaScript의 STATE 객체를 활용하여 웹사이트에서 사용하는 주요 상태를 중앙에서 관리하도록 구현했습니다.

- **menuOpen**: 햄버거 메뉴의 열림 및 닫힘 상태를 관리합니다.
- **theme**: 라이트 모드와 다크 모드 상태를 관리하며 로컬스토리지와 연동합니다.
- **repositories**: GitHub API에서 가져온 저장소 데이터를 관리합니다.
- **selectedLanguage**: 프로젝트 필터에서 선택한 언어를 관리합니다.

중앙 STATE 객체를 사용하여 여러 기능의 상태를 한곳에서 관리하고 데이터의 일관성과 코드 유지보수성을 높였습니다.

## ✨ 주요 기능

- 반응형 웹 디자인
- 모바일 햄버거 메뉴
- 다크 모드 및 로컬스토리지 저장
- 시스템 다크 모드 감지
- 부드러운 스크롤 및 스크롤 애니메이션
- GitHub API를 활용한 프로젝트 목록 표시
- 프로젝트 언어별 필터링
- Hero 타이핑 효과
- Contact 폼 유효성 검사 및 이메일 전송

## 🏗 시맨틱 HTML 구조 및 사용 이유

웹페이지의 구조를 명확하게 구분하고 웹 접근성과 유지보수성을 높이기 위해 HTML5 시맨틱 태그를 사용했습니다.

- **header**: 웹사이트의 상단 영역으로 로고와 네비게이션을 배치하기 위해 사용했습니다.
- **nav**: 주요 메뉴 링크를 그룹화하여 사용자가 원하는 섹션으로 쉽게 이동할 수 있도록 했습니다.
- **main**: 웹페이지에서 가장 중요한 핵심 콘텐츠를 구분하기 위해 사용했습니다.
- **section**: Hero, About, Skills, Projects, Contact 영역을 주제별로 구분하기 위해 사용했습니다.
- **footer**: 저작권 정보와 GitHub, LinkedIn 등 소셜 링크를 배치하기 위해 사용했습니다.

시맨틱 태그를 활용하여 HTML 문서의 의미를 명확하게 표현하고 검색 엔진과 보조 기술이 콘텐츠 구조를 이해하기 쉽도록 구성했습니다.

## 📂 프로젝트 구조

- index.html
- css/style.css
- js/script.js
- images/profile.jpg

## 👤 Author

GitHub: https://github.com/csusuy


## 📸 Screenshots

### Desktop
![Desktop Screenshot](screenshots/portfolio-desktop.png)

### Mobile
![Mobile Screenshot](screenshots/portfolio-mobile.png)

### Dark Mode
![Dark Mode Screenshot](screenshots/portfolio-dark.png)
