# ✅ To-Do 리스트

> 이 README는 실습을 완성한 뒤, 배포 직전 단계에서 작성합니다. 자세한 실습 절차는 [guide.md](./guide.md)를 참고하세요.

## 소개

할 일 추가, 완료 토글, 삭제, 전체/진행 중/완료 필터, 진행률 표시, `localStorage` 자동 저장 기능을 갖춘 To-Do 리스트 웹앱입니다. 빈 입력과 긴 문자열, HTML 태그 입력에 대한 예외 처리를 적용해 안전하게 사용할 수 있도록 구성했습니다.

## 어떻게 만들었나요

1. `dev` 브랜치에서 `PRD.md`를 작성하고 Copilot Chat Ask 모드로 검토받아 요구사항과 예외 처리, 완료 기준을 보완한 뒤 커밋했습니다.
2. `bootstrap` 브랜치에서 Copilot Plan 모드로 계획을 세우고 Agent로 Bootstrap 5 CDN 기반 버전을 구현해 커밋했습니다.
3. `dev`에서 분기한 `tailwind` 브랜치에서 새 대화의 Plan 모드로 계획을 세우고 Agent로 Tailwind CSS CDN 기반 버전을 구현해 커밋했습니다.
4. 두 버전을 비교한 뒤 선택한 버전을 `dev`로 merge하고 보완 작업을 진행했습니다.

## Bootstrap vs Tailwind

- **화면 차이:** Bootstrap 버전은 정형화된 컴포넌트 스타일과 버튼·카드 배치가 빠르게 잡혔고, Tailwind 버전은 유틸리티 기반으로 간격과 여백, 레이아웃 세부 조정이 더 유연하게 구성되었습니다.
- **코드(HTML의 class) 차이:** Bootstrap은 `btn`, `form-control`, `card` 같은 컴포넌트 중심 클래스를 주로 사용하고, Tailwind는 `flex`, `items-center`, `px-4`, `py-2`, `rounded-lg` 같은 작은 유틸리티 클래스를 조합해 스타일을 지정합니다.
- **선택 및 이유:** Tailwind 버전을 선택했습니다. 화면 요소를 세밀하게 조정하기 쉽고 코드 내에서 스타일 규칙을 직관적으로 파악할 수 있었기 때문입니다.

## 실행 방법

- GitHub Pages 배포 주소: https://chanhwon123.github.io/26-w08-todo/

## 커스터마이징한 부분

- 공백/빈 입력 차단 및 긴 문자열 줄바꿈 처리 반영
- `<script>` 등 HTML 태그 입력 시 `textContent`로 처리해 브라우저에서 태그가 실행되지 않도록 예외 처리 반영
- `localStorage` 연동으로 새로고침 후에도 목록과 상태가 유지되도록 구성