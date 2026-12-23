/* 책 4 — 차례 정의 (공용 런타임: ../assets/book.js) */
window.BOOK = {
  title: '계단이 없는 문 앞에서',
  parts: [
    { label: '들어가며', chapters: [
      { id: 'summary', file: 'summary.html', short: '·', long: '요약', title: '한 장 요약', ready: true },
    ]},
    { label: '1부', title: '이해 — 무엇이 통하고 무엇이 안 통하나', chapters: [
      { n: 1, title: '왜 계단이 보이지 않을까', ready: true },
      { n: 2, title: '상상은 어디까지 통하나', ready: true },
      { n: 3, title: '명상과 뇌과학의 제자리', ready: true },
    ]},
    { label: '2부', title: '전략 — 무엇부터 할까', chapters: [
      { n: 4, title: '무엇부터 할까', ready: true },
      { n: 5, title: '4주 전략', ready: true },
      { n: 6, title: '다시 도망치고 싶을 때', ready: true },
    ]},
    { label: '3부', title: '순간 — 알면서도 무너질 때', chapters: [
      { n: 7, title: '알면서도 최악의 수를 두는 이유', ready: true },
      { n: 8, title: '왜 명상보다 독서일까', ready: true },
      { n: 9, title: '결정적 순간의 우선순위', ready: true },
    ]},
    { label: '4부', title: '지도 — 모든 전략을 한 장에', chapters: [
      { n: 10, title: '글쓰기와 자기확언', ready: true },
      { n: 11, title: '전략의 전체 지도', ready: true },
      { n: 12, title: '마음근력으로 다시 보기', ready: true },
    ]},
    { label: '5부', title: '바탕 — 나를 바꾸는 루틴', chapters: [
      { n: 13, title: '나를 바꾼다는 것의 원리', ready: true },
      { n: 14, title: '체질을 바꾸는 루틴', ready: true },
    ]},
    { label: '부록', chapters: [
      { id: 'practice', file: 'practice.html', short: 'A', long: '부록 A', title: '상상 노출 연습실', ready: true },
      { id: 'evidence', file: 'evidence.html', short: 'B', long: '부록 B', title: '근거표', ready: true },
    ]},
  ],
};
