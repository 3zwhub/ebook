/* 책 3 — 차례 정의 (공용 런타임: ../assets/book.js) */
window.BOOK = {
  title: '2027, AI의 다음 장면',
  parts: [
    { label: '들어가며', chapters: [
      { id: 'prologue', file: 'prologue.html', short: '·', long: '프롤로그', title: '2027년, 어느 화요일 아침', ready: true },
    ]},
    { label: '1부', title: '기술 — 무엇이 가능해지나', chapters: [
      { n: 1, title: '묻는 AI에서 맡기는 AI로', ready: true },
      { n: 2, title: '1등이 매달 바뀌는 시장', ready: true },
      { n: 3, title: '몸을 얻은 AI', ready: true },
      { n: 4, title: '연구실에 들어간 AI', ready: true },
    ]},
    { label: '2부', title: '경제 — 누가 떠받치고 무엇을 얻나', chapters: [
      { n: 5, title: '전기와 칩', ready: true },
      { n: 6, title: '거품인가, 철도인가', ready: true },
      { n: 7, title: '사다리의 첫 칸', ready: true },
    ]},
    { label: '3부', title: '사회 — 어떻게 함께 살까', chapters: [
      { n: 8, title: '규칙이 작동하기 시작한다', ready: true },
      { n: 9, title: '믿을 수 있는가', ready: true },
      { n: 10, title: '한국의 자리', ready: true },
    ]},
    { label: '나가며', chapters: [
      { id: 'epilogue', file: 'epilogue.html', short: '·', long: '맺음말', title: '세 개의 2027년', ready: true },
      { id: 'appendix-a', file: 'appendix-a.html', short: 'A', long: '부록 A', title: '2027년 일정 달력', ready: true },
      { id: 'appendix-b', file: 'appendix-b.html', short: 'B', long: '부록 B', title: '용어 풀이', ready: true },
    ]},
  ],
};
