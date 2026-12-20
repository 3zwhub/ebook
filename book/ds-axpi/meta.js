/* 책 2 — 차례 정의 (공용 런타임: ../assets/book.js) */
window.BOOK = {
  title: '에이전틱 팹, 에이전틱 오피스',
  library: false,  /* 독립된 책: 사이드바에 서재 링크를 두지 않는다 */
  parts: [
    { label: '들어가며', chapters: [
      { id: 'summary', file: 'summary.html', short: '·', long: '요약', title: '한 장으로 보는 전략', ready: true },
    ]},
    { label: '1부', title: '진단 — 왜 지금, 우리는 어디에', chapters: [
      { n: 1, title: '슈퍼사이클의 역설', ready: true },
      { n: 2, title: 'DS부문 AX·PI의 현주소', ready: true },
      { n: 3, title: 'PI 3.0 — 에이전트 시대의 프로세스 혁신', ready: true },
    ]},
    { label: '2부', title: '벤치마킹 — 앞선 자들은 무엇을 하나', chapters: [
      { n: 4, title: '메모리·파운드리 경쟁사', ready: true },
      { n: 5, title: '설계·제조 생태계의 에이전트화', ready: true },
      { n: 6, title: '엔터프라이즈 PI의 새 표준', ready: true },
      { n: 7, title: '벤치마킹이 말해 주는 열 가지', ready: true },
    ]},
    { label: '3부', title: '전략 — 무엇을, 어떻게', chapters: [
      { n: 8, title: '비전과 전략 프레임', ready: true },
      { n: 9, title: '가치사슬별 AX 과제 지도', ready: true },
      { n: 10, title: '다섯 개의 E2E 프로세스 재설계', ready: true },
      { n: 11, title: '기반 — 데이터·플랫폼·보안', ready: true },
      { n: 12, title: '조직·인재·변화관리', ready: true },
      { n: 13, title: '로드맵·투자·성과 측정', ready: true },
    ]},
    { label: '나가며', chapters: [
      { id: 'epilogue', file: 'epilogue.html', short: '·', long: '맺음말', title: '경영진이 내려야 할 일곱 가지 결정', ready: true },
      { id: 'appendix-a', file: 'appendix-a.html', short: 'A', long: '부록 A', title: '벤치마킹 사례 일람', ready: true },
      { id: 'appendix-b', file: 'appendix-b.html', short: 'B', long: '부록 B', title: '용어와 약어', ready: true },
    ]},
  ],
};
