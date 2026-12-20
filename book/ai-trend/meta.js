/* 책 1 — 차례 정의 (공용 런타임: ../assets/book.js) */
window.BOOK = {
  title: 'AI, 일의 문법을 바꾸다',
  parts: [
    { label: '들어가며', chapters: [
      { id: 'preface', file: 'preface.html', short: '·', long: '서문', title: '왜 지금 이 책인가', ready: true },
      { id: 'update-2612', file: 'update-2026-12.html', short: '+', long: '업데이트', title: '2026년 11~12월, 무엇이 달라졌나', ready: true },
    ]},
    { label: '1부', title: '지금, 최전선', chapters: [
      { n: 1, title: '2026년 가을, AI는 어디에 와 있나', ready: true },
      { n: 2, title: '프런티어 3강', ready: true },
      { n: 3, title: '오픈 웨이트, 중국, 그리고 한국의 모델', ready: true },
      { n: 4, title: 'MCP와 에이전트 생태계', ready: true },
      { n: 5, title: '보고 듣고 말하는 AI', ready: true },
    ]},
    { label: '2부', title: '원리 — 기술은 어떻게 발전하는가', chapters: [
      { n: 6, title: '언어 모델은 어떻게 작동하나', ready: true },
      { n: 7, title: '세 개의 스케일링 법칙', ready: true },
      { n: 8, title: '생각하는 기계', ready: true },
      { n: 9, title: '효율의 기술', ready: true },
      { n: 10, title: '데이터, 평가, 안전', ready: true },
    ]},
    { label: '3부', title: '기반 — 무엇이 떠받치나', chapters: [
      { n: 11, title: '연산의 경제학', ready: true },
      { n: 12, title: '화면 밖으로', ready: true },
    ]},
    { label: '4부', title: '실전 — 우리는 무엇을 할까', chapters: [
      { n: 13, title: '일하는 방식의 변화', ready: true },
      { n: 14, title: '산업별 적용 지도', ready: true },
      { n: 15, title: '규제와 리스크', ready: true },
      { n: 16, title: '조직의 AI 전환 플레이북', ready: true },
    ]},
    { label: '나가며', chapters: [
      { id: 'epilogue', file: 'epilogue.html', short: '·', long: '맺음말', title: '앞으로 1~3년, 무엇을 지켜볼 것인가', ready: true },
      { id: 'appendix-a', file: 'appendix-a.html', short: 'A', long: '부록 A', title: '2025~2026 주요 모델 출시 연표', ready: true },
      { id: 'appendix-b', file: 'appendix-b.html', short: 'B', long: '부록 B', title: '업무별 모델 선택 치트시트', ready: true },
      { id: 'glossary', file: 'glossary.html', short: 'C', long: '부록 C', title: '용어집', ready: true },
      { id: 'references', file: 'references.html', short: '·', long: '참고문헌', title: '참고문헌', ready: true },
    ]},
  ],
};
