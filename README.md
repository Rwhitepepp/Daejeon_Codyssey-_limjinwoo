# 개인 포트폴리오 웹사이트

대전 코디세이 과제 제출용 자기소개 웹사이트. HTML, CSS, JavaScript로 한 페이지 포트폴리오를 구성함.

## 배포 URL

- GitHub Pages: [https://Rwhitepepp.github.io/Daejeon_Codyssey-_limjinwoo/](https://rwhitepepp.github.io/Daejeon_Codyssey-_limjinwoo/)

## 페이지 구성

- HERO: 인사말과 프로젝트·연락처 이동 버튼
- ABOUT: 프로필 이미지와 자기소개
- SKILLS: 기술 스택과 경력 소개
- PROJECTS: GitHub API에서 가져온 저장소 목록
- CONTACT: 이름, 이메일, 메시지를 입력하는 문의 폼
- Footer: 저작권과 소셜 링크 영역

## 주요 기능

- 반응형 메뉴: 모바일에서는 햄버거 버튼으로 메뉴를 열고 닫음. 768px 이상에서는 메뉴를 가로로 표시함.
- 테마 전환: 라이트/다크 모드를 전환하고 선택한 테마를 localStorage에 저장함. 테마에 따라 버튼 아이콘도 바뀜.
- GitHub 프로젝트: Rwhitepepp의 저장소를 API로 불러옴. fork 저장소를 제외하고 이름, 설명, 언어, 별 개수와 링크를 카드로 표시함.
- API 상태 표시: 요청 중에는 로딩 문구, 저장소가 없으면 빈 상태 문구를 표시함. 요청이 실패하면 오류 문구와 다시 시도 버튼을 보여 줌.
- 문의 폼: 입력 중과 제출 시 이름·이메일·메시지를 검사하고 오류를 표시함. 실제 이메일 전송은 하지 않음.
- 스크롤 기능: 섹션이 화면에 들어오면 애니메이션을 적용함. 스크롤 위치에 따라 헤더 모양과 맨 위로 이동 버튼을 바꿈.

## 화면 전환 기준

| 기능 | 기준 | 동작 |
|---|---|---|
| 헤더 스타일 | scrollY > 60px | .scrolled 클래스를 추가해 배경과 그림자를 표시 |
| 맨 위 버튼 | scrollY > 300px | #scroll-top에 .show 클래스를 추가 |
| 섹션 애니메이션 | threshold: 0.2 | 섹션의 20% 이상이 보이면 .visible 클래스를 추가 |
| 태블릿 메뉴 | min-width: 768px | 햄버거 버튼을 숨기고 메뉴를 가로로 배치 |
| 데스크톱 본문 | min-width: 1024px | 본문 너비를 최대 1000px로 제한하고 가운데 정렬 |

## 구현 방식

- 시맨틱 태그: header는 머리말, nav는 이동 메뉴, main은 핵심 내용, section은 주제별 구역, article은 프로젝트 카드, footer는 하단 정보에 사용함. 문서 구조와 각 영역의 의미를 구분하기 위함.
- CSS 변수: 색상·글꼴·간격·모서리 값을 변수로 모아 둠. 값을 한 곳에서 바꾸고 라이트/다크 테마에 같은 규칙을 적용하기 쉬움.
- Flexbox와 Grid: 메뉴와 폼 그룹처럼 한 방향으로 정렬하는 곳은 Flexbox를 사용함. 프로젝트 카드는 화면 폭에 따라 열 수가 달라져 Grid의 auto-fit, minmax()를 사용함.
- 모바일 퍼스트: 작은 화면 기본 스타일을 먼저 두고 768px, 1024px에서 넓은 화면용 규칙을 추가함. 모바일에서 먼저 읽기 쉬운 화면을 만들고 필요한 레이아웃만 확장하기 위함.
- 이벤트 처리: HTML에 인라인 onclick을 두지 않고 addEventListener로 동작을 연결함. 마크업과 기능을 분리해 수정하기 쉽게 함. 현재 메뉴 링크는 고정된 요소라 각각 리스너를 연결함. 메뉴가 동적으로 늘어나는 경우에는 부모 요소에서 이벤트 위임을 사용할 수 있음.
- 상태 관리: STATE에 테마, 메뉴 열림 여부, 저장소 데이터와 요청 상태를 모아 둠. 이벤트나 API 요청이 상태를 바꾸면 renderTheme()·renderMenu() 또는 API 결과 처리에서 화면을 갱신함. 상태와 화면 변경을 따라가기 쉽게 하기 위함.
- 배열 처리: filter()로 fork 저장소를 제외하고 map()으로 남은 저장소를 카드로 변환함. 필요한 데이터 선별과 화면 출력을 나누기 위함.

## 파일 구성

- index.html: 페이지 구조, 섹션과 폼
- css/style.css: 색상 테마, 반응형 레이아웃, 화면 효과
- js/main.js: 메뉴·테마 상태, 폼 검사, GitHub API와 화면 갱신
- images/: 프로필 이미지와 스크린샷

## 실행 방법

배포된 위 링크로 접속. [https://Rwhitepepp.github.io/Daejeon_Codyssey-_limjinwoo/](https://rwhitepepp.github.io/Daejeon_Codyssey-_limjinwoo/)


## 스크린샷

현재 페이지 전체 화면을 데스크톱 크기로 캡처함.

![포트폴리오 웹사이트 전체 화면](images/portfolio-desktop.png)

모바일 메뉴가 적용되는 390px 화면.

![모바일 화면](images/portfolio-mobile.png)

다크 모드 데스크톱 화면.

![다크 모드 화면](images/portfolio-dark.png)

## 참고

- 이름, 인사말, 소개와 기술 내용은 제출 전에 본인 정보로 수정해야 함.
- GitHub 계정을 바꾸려면 js/main.js의 API 주소도 함께 수정해야 함.
- 문의 폼은 입력 검사와 완료 문구만 제공하며 실제 전송 기능은 없음.
