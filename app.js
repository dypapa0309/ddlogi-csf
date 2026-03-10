const STORAGE_KEY_FAQ = 'ddlogi-counselor-faq';
const STORAGE_KEY_MEMO = 'ddlogi-counselor-memo';

const items = [
  {
    id:'item-deposit',
    title:'예약금 안내 기준',
    category:'reservation',
    categoryLabel:'예약/입금',
    status:'awaiting',
    keywords:['예약금','입금','배차','확정','20%','잔금'],
    summary:'예약금은 일정 확보와 기사 배정을 위한 기준금이다. 입금 순으로 배정하고, 부분입금은 받지 않는다.',
    principle:['입금 전: 배차 가능 여부만 안내','입금 후: 주소/전화 수집 후 확정','잔금: 작업 완료 후 정산'],
    script:'안녕하세요. 일정은 현재 배차 가능 상태이며 예약은 예약금 20% 입금 순으로 확정됩니다. 입금 확인 후 주소와 연락처를 받아 최종 배정 도와드리겠습니다.',
    checklist:['부분입금/구두예약 확정 금지','입금 전 기사 확정 표현 금지','입금 후 주소/전화 누락 없이 수집']
  },
  {
    id:'item-additional-fee',
    title:'현장 추가금 분쟁 대응',
    category:'pricing',
    categoryLabel:'견적/추가금',
    status:'confirmed',
    keywords:['추가금','분쟁','현장','불만','클레임','비용'],
    summary:'감정 중재보다 증빙 확보와 회사 기준 안내가 먼저다. 기사 단독 금액 합의를 막아야 한다.',
    principle:['기사 단독 확정 금지','사진/영상/거리/계단 증빙 확보','회사 기준으로 재판단'],
    script:'현장 상황은 우선 사진과 영상으로 확인 후 회사 기준으로 안내드리고 있습니다. 기사님 단독으로 금액을 확정하지 않으며 확인 후 빠르게 다시 안내드리겠습니다.',
    checklist:['고객 감정 동조보다 절차 안내 우선','계단/주차/동선/짐 추가 여부 확인','증빙 없이 금액 인정 금지']
  },
  {
    id:'item-noshow',
    title:'고객 미응답 / 노쇼 대응',
    category:'ops',
    categoryLabel:'운영/기사전달',
    status:'handoff',
    keywords:['노쇼','미응답','연락안됨','대기','고객없음'],
    summary:'현장 도착 후 고객 미응답은 연락 → 대기 → 기록 → 회사 공유 순으로 통일한다.',
    principle:['통화/문자 기록 남기기','정해진 대기 시간 적용','기사 독단 철수 금지'],
    script:'현재 기사님이 현장 도착 후 연락을 드렸으나 연결이 어려운 상황입니다. 확인되는 즉시 바로 연결 부탁드립니다. 운영 기준에 따라 잠시 대기 후 다시 안내드리겠습니다.',
    checklist:['첫 연락 시간 기록','문자 발송 여부 체크','철수 전 회사 공유']
  },
  {
    id:'item-handoff',
    title:'기사 전달 전 필수 체크리스트',
    category:'ops',
    categoryLabel:'운영/기사전달',
    status:'confirmed',
    keywords:['기사전달','주문서','주소','전화','체크리스트','전달'],
    summary:'기사에게 넘기기 전 상담직원이 마지막으로 보는 누락 방지 체크리스트.',
    principle:['주소/연락처/층수/엘베 여부 확인','짐 상세/버릴 품목/사다리차 확인','예약금 입금 여부 및 일정 재확인'],
    script:'기사님 전달 전 마지막 확인입니다. 출발지와 도착지 주소, 고객 연락처, 층수와 엘리베이터 여부, 주요 짐 품목, 버릴 물건, 사다리차 필요 여부까지 확인 후 전달해 주세요.',
    checklist:['출발지/도착지 상세주소','고객 전화번호','날짜/시간','짐 리스트','계단/엘베','사다리차/주차','예약금 상태']
  },
  {
    id:'item-review-threat',
    title:'리뷰 협박 / 감정적 고객 대응',
    category:'complaint',
    categoryLabel:'분쟁/감정 대응',
    status:'confirmed',
    keywords:['리뷰','협박','화남','환불','컴플레인','악성'],
    summary:'감정으로 맞대응하지 말고 회사 절차와 확인 기준으로 응답 프레임을 전환한다.',
    principle:['감정 공방 금지','사실 관계 정리','회사 검토 후 회신'],
    script:'불편을 드린 점은 확인 후 정확히 안내드리겠습니다. 현재 말씀 주신 내용은 운영 기준에 따라 확인 후 책임자 검토 뒤 다시 연락드리겠습니다.',
    checklist:['통화 내용 핵심 요약','증빙 요청','무리한 약속 금지']
  },
  {
    id:'item-price-objection',
    title:'견적이 비싸다고 할 때 응대',
    category:'pricing',
    categoryLabel:'견적/추가금',
    status:'awaiting',
    keywords:['비싸다','가격','견적','할인','네고'],
    summary:'가격 방어는 숫자보다 구조다. 무엇이 포함된 견적인지 설명해야 전환이 버틴다.',
    principle:['거리/짐/계단/시간대 기준 설명','숨겨진 추가금 없음 강조','비교 포인트 제시'],
    script:'견적은 거리, 짐량, 상하차 조건을 반영한 기준 금액입니다. 현장 추가금을 줄이기 위해 처음부터 조건을 반영해 안내드리고 있으며 포함 범위를 투명하게 설명드리는 방식으로 운영하고 있습니다.',
    checklist:['포함 항목 설명','추가 가능 변수 설명','무조건 할인 약속 금지']
  }
];

const templates = [
  {
    title:'예약금 입금 전 안내',
    body:'안녕하세요. 요청하신 일정은 현재 배차 가능 상태입니다. 예약은 예약금 20% 입금 순으로 확정되며, 입금 확인 후 주소와 연락처를 받아 최종 배정 도와드리겠습니다.'
  },
  {
    title:'입금 완료 후 확정 요청',
    body:'예약금 입금 확인되었습니다. 최종 예약 확정을 위해 출발지 상세주소, 도착지 상세주소, 고객 연락처를 보내주시면 기사 배정까지 이어서 도와드리겠습니다.'
  },
  {
    title:'추가금 분쟁 1차 응대',
    body:'현장 상황은 우선 사진과 영상으로 확인 후 회사 기준으로 다시 안내드리고 있습니다. 기사님 단독으로 금액을 확정하지 않으며, 확인되는 대로 빠르게 정리해드리겠습니다.'
  },
  {
    title:'고객 미응답 상황 안내',
    body:'기사님이 현장 도착 후 연락드렸으나 현재 연결이 어려운 상황입니다. 확인되는 즉시 바로 회신 부탁드리며, 운영 기준에 따라 잠시 대기 후 다시 안내드리겠습니다.'
  }
];

const defaultFaqs = [
  { id: cryptoRandomId(), question:'예약금은 왜 받나요?', answer:'차량과 기사 일정 확보를 위한 기준이기 때문이야. 입금 순으로 배정해서 일정 충돌을 줄이는 역할도 한다.' },
  { id: cryptoRandomId(), question:'현장 추가금은 왜 생기나요?', answer:'사전에 전달되지 않은 계단, 장거리 이동 동선, 짐 추가, 주차 불가, 사다리차 필요 등의 조건이 현장에서 확인되면 달라질 수 있어. 그래서 사전 확인이 중요해.' },
  { id: cryptoRandomId(), question:'기사님께는 언제 전달하나요?', answer:'예약금 확인 후 주소, 연락처, 날짜·시간, 짐 정보까지 정리되면 전달하는 게 안전해.' }
];

const el = {
  navList: document.getElementById('navList'),
  content: document.getElementById('content'),
  templateList: document.getElementById('templateList'),
  faqList: document.getElementById('faqList'),
  searchInput: document.getElementById('searchInput'),
  categoryFilter: document.getElementById('categoryFilter'),
  statusFilter: document.getElementById('statusFilter'),
  toggleAllBtn: document.getElementById('toggleAllBtn'),
  faqQuestion: document.getElementById('faqQuestion'),
  faqAnswer: document.getElementById('faqAnswer'),
  addFaqBtn: document.getElementById('addFaqBtn'),
  managerMemo: document.getElementById('managerMemo'),
  saveMemoBtn: document.getElementById('saveMemoBtn'),
  toast: document.getElementById('toast')
};

let expandedAll = false;
let faqs = loadFaqs();

function cryptoRandomId(){
  return `${Date.now()}-${Math.random().toString(36).slice(2,9)}`;
}

function loadFaqs(){
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_FAQ) || 'null');
    if (Array.isArray(saved) && saved.length) return saved;
  } catch (e) {}
  localStorage.setItem(STORAGE_KEY_FAQ, JSON.stringify(defaultFaqs));
  return [...defaultFaqs];
}

function saveFaqs(){
  localStorage.setItem(STORAGE_KEY_FAQ, JSON.stringify(faqs));
}

function loadMemo(){
  el.managerMemo.value = localStorage.getItem(STORAGE_KEY_MEMO) || '';
}

function saveMemo(){
  localStorage.setItem(STORAGE_KEY_MEMO, el.managerMemo.value || '');
  showToast('메모 저장 완료');
}

function showToast(message){
  el.toast.textContent = message;
  el.toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.toast.classList.remove('show'), 1600);
}

async function copyText(text){
  try {
    await navigator.clipboard.writeText(text);
    showToast('복사 완료');
  } catch (e) {
    showToast('복사 실패');
  }
}

function badgeClass(status){
  return status === 'awaiting' ? 'awaiting' : status === 'confirmed' ? 'confirmed' : 'handoff';
}

function badgeLabel(status){
  return status === 'awaiting' ? '예약금 대기' : status === 'confirmed' ? '예약 확정' : '기사 전달 완료';
}

function getFilteredItems(){
  const q = (el.searchInput.value || '').trim().toLowerCase();
  const category = el.categoryFilter.value;
  const status = el.statusFilter.value;

  return items.filter(item => {
    const categoryOk = category === 'all' || item.category === category;
    const statusOk = status === 'all' || item.status === status;
    const haystack = [
      item.title,
      item.summary,
      item.categoryLabel,
      badgeLabel(item.status),
      ...(item.keywords || []),
      ...(item.principle || []),
      ...(item.checklist || [])
    ].join(' ').toLowerCase();
    const searchOk = !q || haystack.includes(q);
    return categoryOk && statusOk && searchOk;
  });
}

function renderNav(filtered){
  el.navList.innerHTML = filtered.length ? filtered.map((item, idx) => `
    <button class="nav-item ${idx === 0 ? 'active' : ''}" data-nav="${item.id}">${item.title}</button>
  `).join('') : `<div class="empty">조건에 맞는 운영 항목이 없어.</div>`;

  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-nav]').forEach(n => n.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.nav)?.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });
}

function renderItems(){
  const filtered = getFilteredItems();
  renderNav(filtered);

  el.content.innerHTML = filtered.length ? filtered.map(item => `
    <article class="item-card" id="${item.id}">
      <div class="item-head">
        <div>
          <h4>${item.title}</h4>
          <div class="meta">
            <span class="tag">${item.categoryLabel}</span>
            <span class="status-badge ${badgeClass(item.status)}">${badgeLabel(item.status)}</span>
            ${(item.keywords || []).slice(0, 4).map(k => `<span class="tag">#${k}</span>`).join('')}
          </div>
        </div>
        <button class="button ghost copy-btn" data-copy="${escapeHtml(item.script)}">멘트 복사</button>
      </div>
      <p>${item.summary}</p>
      <div class="flow ${expandedAll ? '' : 'hidden'}">
        ${item.principle.map((p, i) => `
          <div class="flow-step"><b>기준 ${i + 1}</b>${p}</div>
        `).join('')}
        <div class="script-box"><strong>권장 멘트</strong>\n${item.script}</div>
        <ul class="checklist">
          ${item.checklist.map(c => `<li>${c}</li>`).join('')}
        </ul>
      </div>
      <div class="row-actions">
        <button class="button ghost toggle-item" data-id="${item.id}">${expandedAll ? '접기' : '자세히 보기'}</button>
        <button class="button ghost copy-summary" data-copy="${escapeHtml(buildItemSummary(item))}">요약 복사</button>
      </div>
    </article>
  `).join('') : `<div class="empty">검색 결과가 없어. 키워드나 필터를 바꿔봐.</div>`;

  bindItemActions();
}

function buildItemSummary(item){
  return [
    `[${item.title}]`,
    `상태: ${badgeLabel(item.status)}`,
    `요약: ${item.summary}`,
    `권장 멘트: ${item.script}`,
    `체크리스트: ${item.checklist.join(', ')}`
  ].join('\n');
}

function renderTemplates(){
  el.templateList.innerHTML = templates.map(t => `
    <div class="template-item">
      <div class="template-top">
        <h4>${t.title}</h4>
        <button class="button ghost copy-btn template-copy" data-copy="${escapeHtml(t.body)}">복사</button>
      </div>
      <div class="template-box">${t.body}</div>
    </div>
  `).join('');

  document.querySelectorAll('.template-copy').forEach(btn => {
    btn.addEventListener('click', () => copyText(unescapeHtml(btn.dataset.copy)));
  });
}

function renderFaqs(){
  el.faqList.innerHTML = faqs.length ? faqs.map(faq => `
    <div class="faq-item">
      <div class="faq-top">
        <h4>${faq.question}</h4>
        <div class="row-actions">
          <button class="button ghost copy-btn faq-copy" data-copy="${escapeHtml(`Q. ${faq.question}\nA. ${faq.answer}`)}">복사</button>
          <button class="button delete-btn copy-btn faq-delete" data-id="${faq.id}">삭제</button>
        </div>
      </div>
      <div>${faq.answer}</div>
    </div>
  `).join('') : `<div class="empty">등록된 FAQ가 아직 없어.</div>`;

  document.querySelectorAll('.faq-copy').forEach(btn => {
    btn.addEventListener('click', () => copyText(unescapeHtml(btn.dataset.copy)));
  });
  document.querySelectorAll('.faq-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      faqs = faqs.filter(f => f.id !== btn.dataset.id);
      saveFaqs();
      renderFaqs();
      showToast('FAQ 삭제 완료');
    });
  });
}

function bindItemActions(){
  document.querySelectorAll('.toggle-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = document.getElementById(btn.dataset.id);
      const flow = card.querySelector('.flow');
      flow.classList.toggle('hidden');
      btn.textContent = flow.classList.contains('hidden') ? '자세히 보기' : '접기';
    });
  });
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => copyText(unescapeHtml(btn.dataset.copy)));
  });
}

function addFaq(){
  const question = el.faqQuestion.value.trim();
  const answer = el.faqAnswer.value.trim();
  if (!question || !answer) {
    showToast('질문과 답변을 모두 입력해');
    return;
  }
  faqs.unshift({ id: cryptoRandomId(), question, answer });
  saveFaqs();
  renderFaqs();
  el.faqQuestion.value = '';
  el.faqAnswer.value = '';
  showToast('FAQ 추가 완료');
}

function escapeHtml(str=''){
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('\n', '&#10;');
}

function unescapeHtml(str=''){
  return str
    .replaceAll('&#10;', '\n')
    .replaceAll('&gt;', '>')
    .replaceAll('&lt;', '<')
    .replaceAll('&#39;', "'")
    .replaceAll('&quot;', '"')
    .replaceAll('&amp;', '&');
}

function bindGlobalActions(){
  el.searchInput.addEventListener('input', renderItems);
  el.categoryFilter.addEventListener('change', renderItems);
  el.statusFilter.addEventListener('change', renderItems);
  el.toggleAllBtn.addEventListener('click', () => {
    expandedAll = !expandedAll;
    el.toggleAllBtn.textContent = expandedAll ? '전체 접기' : '전체 펼치기';
    renderItems();
  });
  document.querySelectorAll('.quick-link').forEach(btn => {
    btn.addEventListener('click', () => {
      expandedAll = true;
      el.toggleAllBtn.textContent = '전체 접기';
      renderItems();
      setTimeout(() => document.getElementById(btn.dataset.target)?.scrollIntoView({behavior:'smooth', block:'start'}), 80);
    });
  });
  el.addFaqBtn.addEventListener('click', addFaq);
  el.saveMemoBtn.addEventListener('click', saveMemo);
  el.managerMemo.addEventListener('input', saveMemo);
}

function init(){
  loadMemo();
  bindGlobalActions();
  renderItems();
  renderTemplates();
  renderFaqs();
}

init();