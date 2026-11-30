/* 휘경여고 학점제형 공간 만족도 설문 - 공통 데이터 (index.html, pc.html에서 함께 사용)
   문항·공간 소개 문구를 바꾸려면 이 파일만 고치면 됩니다. */
/* ===================== 설정 ===================== */
// Apps Script 웹 앱 주소 (배포 → 배포 관리 → 웹 앱 URL). 제출과 교원키 확인에만 쓰임
const API_URL = 'https://script.google.com/macros/s/AKfycbw8elhtw4sGQGXWsMAs5Ct_akddjf6a4A3M_zjBE0s5YXyj6emie2V4I9gYyAOM4XHUvw/exec';

const CHOICES = [
  { label: '매우 그렇다', score: 10 },
  { label: '그렇다', score: 8 },
  { label: '보통이다', score: 6 },
  { label: '그렇지 않다', score: 4 },
  { label: '전혀 그렇지 않다', score: 2 },
];
const OPINION_Q = '우리 학교에서 운영하는 학점제형 공간에 대해 평소 생각했던 내용 및 의견 등을 자유롭게 적어주세요.';
const SURVEYS = {
  student: {
    label: '학생용',
    desc: '고교학점제 학교 공간 조성 사업의 금년도 운영 성과와 내년도 운영·시설에 대한 의견을 듣기 위한 학생용 만족도 조사입니다. 문항을 잘 읽고 신중하게 답해 주세요.',
    questions: [
      '학점제형 공간 조성 및 운영에 따른 안내를 받았다.',
      '토론·실험·협동학습 등 다양한 형태의 학생 활동 중심 수업이 이루어지도록 학습공간이 갖추어져 있다.',
      '도서실, 다목적실 등이 학습활동 및 자율활동을 지원할 수 있도록 갖추어져 있다.',
      '홈베이스 및 학생 휴게 공간이 갖추어져 있다.',
      '학교 공간의 효율적 배치로 이동 간에 불편함이 없다.',
      '선택 과목별 수업 교실 및 학교 공간 활용에 대한 안내를 받았다.',
      '수업 중에 다양한 학습자료, 교구 및 기자재를 활용한다.',
      '수업 내용에 따라 프로젝트 활동, 발표, 실험·실습 등 다양한 방법으로 수업이 이루어진다.',
      '자율학습을 위한 공간이 갖추어져 있다.',
      '진로·진학 상담을 위한 공간이 갖추어져 있다.',
    ],
  },
  teacher: {
    label: '교원용',
    desc: '고교학점제 학교 공간 조성 사업의 금년도 운영 성과와 내년도 운영·시설에 대한 의견을 듣기 위한 교원용 만족도 조사입니다. 선생님들께서는 문항에 신중하게 답해 주시기 바랍니다.',
    questions: [
      '학점제형 공간 조성 및 운영에 따른 안내를 받았다.',
      '수업 개선을 위한 예산(연수 운영, 교구 및 학습자료 구입 등)이 적절하게 지원되고 있다.',
      '학생 선택형 교육과정 운영에 적합한 업무 조직이 구성·운영되고 있다.',
      '교육과정 편성·운영 과정에서 학교 구성원들의 참여가 이루어진다.',
      '수업 기자재 등을 활용하여 교과 특성에 맞게 학생 활동 중심의 다양한 수업을 실시한다.',
      '학생 선택형 교육과정 운영에 적합한 공간 배치가 이루어져 있다.',
      '토론·실험·협동학습 등 다양한 형태의 학생 활동 중심 수업이 이루어질 수 있도록 학습공간이 갖추어져 있다.',
      '홈베이스 및 지원·공용 공간 등이 소그룹 활동, 자율학습, 휴식 등을 하기에 용이하도록 조성되어 있다.',
      '다수의 구성원이 이용할 수 있도록 공간 사용에 대한 적절한 관리가 이루어지고 있다.',
      '학생의 진로·진학 상담을 위한 공간이 갖추어져 있다.',
    ],
  },
};
// 공간 소개 (문구·사진을 바꾸려면 이 목록과 img 폴더를 고치세요)
const SPACES = [
  { name: '도서관', img: 'library', desc: '휘건서가(HK UNIVERS+CITY). 코타츠 부스형 테이블, 계단형 좌석, 복층 메자닌을 갖춘 "내 집처럼 편안한 소통의 거실"로, 독서·모둠 학습·자율학습을 함께 할 수 있는 공간입니다.' },
  { name: '꿈담카페', img: 'kkumdam-cafe', desc: '자기주도 학습과 그룹 토의·협의를 할 수 있는 카페형 공간입니다. 혼자 공부하는 창가·긴 테이블 좌석과 함께 이야기 나누는 원탁이 있습니다.' },
  { name: 'VR미팅룸', img: 'vr-meeting-room', desc: '화상 회의와 온라인 미팅에 맞춰 설계한 공간으로, 해외 자매학교 등 세계와 실시간으로 연결되는 글로벌 소통의 창입니다. 모둠 테이블과 계단식 좌석에서 토론·발표 수업도 합니다.' },
  { name: '모던가옥', img: 'modern-house', desc: '가사실을 편안한 "집(가옥)"의 모습으로 바꾼 요리·문화 공간입니다. 음식을 만들고 나누며 소통과 협동을 배우고, 동아리 활동과 협의회 공간으로도 쓰입니다.' },
  { name: 'XR LAB', img: 'xr-lab', desc: '한쪽 벽면의 전면 거울을 활용해 댄스 수업과 댄스 동아리 연습도 하고, 개별 룸 3개가 있습니다.' },
  { name: '형설반', img: 'hyeongseol', desc: '칸막이형 개인 좌석을 갖춘 자율학습 공간입니다.' },
  { name: '청운반', img: 'cheongun', desc: '개인 책상이 배치된 자율학습 공간으로, 스스로 계획한 공부에 몰입할 수 있습니다.' },
  { name: '설렘온', img: 'seollemon', desc: '학생들이 고른 선택과목 수업이 이루어지는 교실입니다.' },
  { name: '아름자리', img: 'areumjari', desc: '많은 학생이 함께 강의를 듣고 발표할 수 있는 대규모 강의실입니다.' },
];

// 공사 예정 소식 (공간 소개 바로 위에 강조 표시)
const NEWS = {
  title: '이번 겨울, 우리 학교가 이렇게 바뀝니다',
  main: {
    icon: '🚻',
    badge: '공사 예정 2026.12 ~ 2027.3',
    headline: '드디어! 모두의 염원이었던 새 화장실로 탈바꿈',
    detail: '건산홀 · 본관 · 체육관 · 예문관 · 1교무실 화장실 개선공사',
  },
  others: [
    { icon: '📹', headline: '학교 외부 지능형 CCTV 설치공사', detail: '학교 주변 안전을 위해 지능형 CCTV를 설치합니다.' },
  ],
  closing: '학생의 안전과 편의를 위해 노력하고 있습니다.',
};

// 공사 소식 카드 HTML (index.html, pc.html 공통)
function newsHtml(esc) {
  const m = NEWS.main;
  return '<section class="news" aria-label="공사 예정 소식">' +
    '<div class="news-title">📢 ' + esc(NEWS.title) + '</div>' +
    '<div class="news-main"><div class="news-icon" aria-hidden="true">' + m.icon + '</div><div>' +
    '<span class="news-badge">' + esc(m.badge) + '</span>' +
    '<div class="news-headline">' + esc(m.headline) + '</div>' +
    '<div class="news-detail">' + esc(m.detail) + '</div></div></div>' +
    NEWS.others.map((o) =>
      '<div class="news-sub"><span class="news-sub-icon" aria-hidden="true">' + o.icon + '</span><div>' +
      '<b>' + esc(o.headline) + '</b><div class="news-detail">' + esc(o.detail) + '</div></div></div>'
    ).join('') +
    '<div class="news-closing">' + esc(NEWS.closing) + '</div></section>';
}

// 공사 소식 카드 스타일 (두 화면 공통, 글자 크기 조절에 맞춰 em 단위)
(function () {
  const css =
    '.news{position:relative;overflow:hidden;border-radius:16px;margin-bottom:14px;padding:18px 18px 16px;' +
      'background:linear-gradient(135deg,#fff8e6 0%,#ffefd2 100%);border:2px solid #f5b544;box-shadow:0 4px 16px rgba(196,120,0,.12)}' +
    '.news-title{font-weight:800;font-size:1.05em;color:#8a4b00;margin-bottom:12px}' +
    '.news-main{display:flex;gap:14px;align-items:flex-start;background:#fff;border-radius:14px;padding:16px;' +
      'border:2px solid #ff9f1c;box-shadow:0 2px 8px rgba(255,140,0,.15)}' +
    '.news-icon{flex:0 0 auto;font-size:2.4em;line-height:1}' +
    '.news-badge{display:inline-block;background:#e8590c;color:#fff;font-weight:700;font-size:.8em;' +
      'padding:3px 10px;border-radius:999px;margin-bottom:6px}' +
    '.news-headline{font-weight:800;font-size:1.25em;line-height:1.35;color:#c2410c}' +
    '.news-detail{font-size:.92em;color:#4a3b2a;margin-top:4px}' +
    '.news-sub{display:flex;gap:10px;align-items:flex-start;margin-top:10px;padding:12px 14px;' +
      'background:rgba(255,255,255,.75);border-radius:12px;border:1px solid #f3d29a}' +
    '.news-sub-icon{font-size:1.5em;line-height:1.1}' +
    '.news-sub b{color:#5b3a12}' +
    '.news-closing{margin-top:14px;text-align:center;font-weight:800;font-size:1.08em;color:#fff;' +
      'background:linear-gradient(90deg,#2f5bd3,#5b3fd1);border-radius:12px;padding:10px 12px}';
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();
/* ================================================ */
