const STORAGE_KEY_FAQ = 'ddlogi-csf-faqs-v1';
const STORAGE_KEY_MEMO = 'ddlogi-csf-manager-memo-v1';

function cryptoRandomId(){
  return `${Date.now()}-${Math.random().toString(36).slice(2,9)}`;
}

const items = [
  {
    id:'item-deposit',
    title:'예약금 안내 / 입금 순 배정',
    category:'reservation',
    categoryLabel:'예약/입금',
    status:'awaiting',
    keywords:['예약금','입금','배정','확정','20%'],
    summary:'예약금은 노쇼 표현 없이 일정 확보와 기사 배차 확정 기준으로 설명한다.',
    principle:['예약금 20% 고정 안내','입금 순 배정 원칙 유지','입금 확인 후 주소·전화 수집'],
    script:'안녕하세요. 요청하신 일정은 현재 배차 가능 상태입니다. 예약은 예약금 20% 입금 순으로 확정되며, 입금 확인 후 주소와 연락처를 받아 최종 배정 도와드리겠습니다.',
    checklist:['예약금 비율 20% 안내','입금 순 배정 설명','주소/전화는 입금 후 수집']
  },
  {
    id:'item-additional-fee',
    title:'현장 추가금 분쟁 대응',
    category:'pricing',
    categoryLabel:'견적/추가금',
    status:'confirmed',
    keywords:['추가금','분쟁','현장','클레임','재계산'],
    summary:'현장 추가금은 기사 단독 합의가 아니라 본사 재확인 후 안내한다.',
    principle:['기사 단독 금액 확정 금지','사진/영상 증빙 먼저 확보','본사 재계산 후 고객 안내'],
    script:'현장 상황은 우선 사진과 영상으로 확인 후 회사 기준으로 다시 안내드리고 있습니다. 기사님 단독으로 금액을 확정하지 않으며, 확인되는 대로 빠르게 정리해드리겠습니다.',
    checklist:['기사에게 현장 사진 요청','주문서와 다른 점 체크','재계산 후 고객 안내']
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
    id:'item-no-response',
    title:'고객 미응답 / 현장 도착 후 연락 안 됨',
    category:'ops',
    categoryLabel:'운영/기사전달',
    status:'handoff',
    keywords:['고객미응답','현장도착','대기','연락안됨'],
    summary:'기사 도착 후 고객 미응답일 때는 기록을 남기고 대기 기준을 적용한다.',
    principle:['통화/문자 기록 남기기','정해진 대기 시간 적용','기사 독단 철수 금지'],
    script:'현재 기사님이 현장 도착 후 연락을 드렸으나 연결이 어려운 상황입니다. 확인되는 즉시 바로 연결 부탁드립니다. 운영 기준에 따라 잠시 대기 후 다시 안내드리겠습니다.',
    checklist:['첫 연락 시간 기록','문자 발송 여부 체크','철수 전 회사 공유']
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

const qaData = [
  { id:'qa-1', category:'price', categoryLabel:'가격 / 견적', question:'견적이 왜 이렇게 저렴한가요?', answer:'디디운송은 플랫폼 중개 수수료나 과도한 광고비를 줄이고, 거리·짐 기준으로 견적을 산정하고 있습니다.\n그래서 전국 평균 대비 더 합리적인 견적으로 안내드리고 있으며, 현장에서 과도한 추가금을 요구하지 않는 정직한 견적을 원칙으로 운영하고 있습니다.', keywords:['저렴','싸다','견적','가격','합리적'] },
  { id:'qa-2', category:'price', categoryLabel:'가격 / 견적', question:'현장에서 추가금이 생기나요?', answer:'기본적으로는 홈페이지 견적 계산기에서 입력하신 조건 기준으로 운임이 산정되기 때문에 일반적인 경우 현장 추가금은 발생하지 않습니다.\n다만 입력한 짐보다 실제 짐이 더 많은 경우, 계단 작업이 추가되는 경우, 차량을 멀리 주차해야 하는 경우, 포장이 되어 있지 않은 경우, 목록에 없는 물건이 추가된 경우, 현장에서 기사님 혼자 작업이 어려운 경우에는 추가금이 발생할 수 있습니다.\n이 경우 기사님이 본사에 연락한 뒤, 견적 계산기로 다시 확인하여 고객님께 안내 후 진행합니다.', keywords:['추가금','현장','재계산','다르다'] },
  { id:'qa-3', category:'price', categoryLabel:'가격 / 견적', question:'목록에 없는 작은 물건이 몇 개 있는데 추가금이 있나요?', answer:'물건 크기나 무게에 따라 추가 비용이 발생할 수 있습니다.\n가능하면 비슷한 품목으로 다시 견적을 넣어주시는 것이 가장 정확합니다.\n애매한 경우에는 현장에서 기사님 확인 후 안내드릴 수 있으며, 보통 10,000원~30,000원 정도 추가되는 경우가 많습니다.', keywords:['없는품목','추가물건','작은물건','추가'] },
  { id:'qa-4', category:'price', categoryLabel:'가격 / 견적', question:'작은 의자나 소형 가구 몇 개 더 있는데 추가금이 있나요?', answer:'소형 가구가 몇 개 추가되는 경우 보통 10,000원~30,000원 정도 추가될 수 있습니다.\n정확한 금액은 현장 상황 확인 후 안내드립니다.', keywords:['의자','소형가구','소파','접이식'] },
  { id:'qa-5', category:'price', categoryLabel:'가격 / 견적', question:'예약금은 왜 필요한가요?', answer:'예약금은 기사 배차 확정 및 일정 확보를 위한 절차입니다.\n예약금은 전체 운임의 20%이며, 나머지 80%는 작업 완료 후 잔금 결제하시면 됩니다.', keywords:['예약금','20%','잔금','확정'] },

  { id:'qa-6', category:'schedule', categoryLabel:'일정 / 예약', question:'예약은 언제 확정되나요?', answer:'예약금 입금 확인 후 기사님 배차가 진행되며 예약이 확정됩니다.\n이후 기사님이 작업 전 고객님께 사전 연락을 드립니다.', keywords:['예약','확정','입금','배차'] },
  { id:'qa-7', category:'schedule', categoryLabel:'일정 / 예약', question:'당일 이사도 가능한가요?', answer:'당일 운송도 가능합니다.\n다만 기사님 스케줄에 따라 가능 여부가 달라질 수 있으니, 희망 시간 알려주시면 가능한 기사님 확인 후 안내드리겠습니다.', keywords:['당일','오늘','급함','가능'] },
  { id:'qa-8', category:'schedule', categoryLabel:'일정 / 예약', question:'입주청소가 늦게 끝날 것 같은데 기사님이 기다리셔야 하면 어떻게 되나요?', answer:'약 30분 정도는 기본 대기가 가능합니다.\n다만 1시간 이상 대기할 경우 대기 비용이 발생합니다.\n- 1시간 대기: 20,000원\n- 이후 1시간마다 20,000원 추가\n가능하면 작업 시간에 맞춰 기사님이 도착할 수 있도록 안내 부탁드립니다.', keywords:['대기','기다림','청소','1시간','20,000원'] },

  { id:'qa-9', category:'payment', categoryLabel:'결제 / 증빙', question:'계산서 발행 가능한가요?', answer:'네 가능합니다.\n계산서 및 현금영수증 모두 발행 가능합니다.\n필요하신 방식으로 발행해드립니다.', keywords:['계산서','증빙','세금'] },
  { id:'qa-10', category:'payment', categoryLabel:'결제 / 증빙', question:'현금영수증 발행 가능한가요?', answer:'네 가능합니다.\n작업 완료 후 요청해주시면 현금영수증 발행해드립니다.', keywords:['현금영수증','발행'] },
  { id:'qa-11', category:'payment', categoryLabel:'결제 / 증빙', question:'계좌이체 가능한가요?', answer:'네 가능합니다.\n일반적으로 계좌이체 방식으로 가장 많이 진행하고 있습니다.', keywords:['계좌이체','입금'] },
  { id:'qa-12', category:'payment', categoryLabel:'결제 / 증빙', question:'카드 결제 가능한가요?', answer:'일반 카드 결제는 진행하지 않고 있습니다.\n카드 결제를 원하실 경우 숨고페이를 통해 카드 결제가 가능합니다.\n다만 이 경우 고객 측 카드 수수료가 일부 발생할 수 있습니다.', keywords:['카드','결제','숨고페이','수수료'] },
  { id:'qa-13', category:'payment', categoryLabel:'결제 / 증빙', question:'숨고페이 결제는 어떻게 진행되나요?', answer:'숨고페이 결제 절차는 다음과 같습니다.\n1. 고객님 카드 결제 진행\n2. 작업 완료 후 약 3시간 뒤 확정 버튼 활성화\n3. 고객님이 확정 버튼을 눌러주시면 정산 진행\n그래서 작업 완료 후 약 3시간 뒤 다시 연락드려 확정 요청을 드리고 있습니다.', keywords:['숨고페이','3시간','확정','정산'] },

  { id:'qa-14', category:'work', categoryLabel:'작업 / 인원', question:'기사님은 몇 분 오시나요?', answer:'기본적으로 기사님 1명이 방문합니다.\n홈페이지에서 인부 추가 옵션을 선택하시면 2명이 방문합니다.', keywords:['기사','몇명','인부'] },
  { id:'qa-15', category:'work', categoryLabel:'작업 / 인원', question:'기사님이 짐 옮기는 것도 도와주시나요?', answer:'네 가능합니다.\n다만 기사님 도움 범위는 간단한 상하차 보조 수준이며, 대량 짐 작업이나 포장이 많이 필요한 경우에는 추가 인력이 필요할 수 있습니다.', keywords:['도와주시나요','상하차','보조'] },
  { id:'qa-16', category:'work', categoryLabel:'작업 / 인원', question:'제가 운반 도움을 드리면 기사님 한 분만 오셔도 되나요?', answer:'네 가능합니다.\n운반 도움을 줄 수 있는 성인 남성분이 계시면 기사님 1명 방문으로도 작업 가능한 경우가 많습니다.', keywords:['운반도움','성인남성','1명'] },
  { id:'qa-17', category:'work', categoryLabel:'작업 / 인원', question:'무거운 가구가 있는데 기사님 두 분 오셔야 하지 않을까요?', answer:'무거운 물건이 있을 경우에는 두 가지 방식으로 진행할 수 있습니다.\n1. 고객님이 운반 도움을 줄 분을 함께 준비하시는 경우 → 기사님 1명 방문\n2. 기사님 2명 방문으로 진행하는 경우 → 인부 추가 비용 발생\n물건 하나 때문에 인부를 추가하면 비용이 올라갈 수 있기 때문에, 고객님 상황에 맞게 선택하시면 됩니다.', keywords:['무거운가구','두분','인부추가'] },
  { id:'qa-18', category:'work', categoryLabel:'작업 / 인원', question:'같이 옮길 수는 있는데 힘이 부족할 것 같아요.', answer:'짐 중에 무겁거나 부피가 큰 물건이 있을 경우 인부 추가를 권장드립니다.\n현장에서 기사님 혼자 작업이 어렵다고 판단되면 추가 비용이 발생할 수 있습니다.', keywords:['힘부족','같이옮김','권장'] },
  { id:'qa-19', category:'work', categoryLabel:'작업 / 인원', question:'인부 추가 안 했는데 기사님 혼자 작업하면 추가금이 있나요?', answer:'현장에서 기사님 혼자 작업하기 어려운 상황이 발생하면 작업 난이도에 따라 추가 비용이 발생할 수 있습니다.\n보통 10,000원~30,000원 정도 발생하는 경우가 많습니다.', keywords:['인부추가안함','혼자','추가금'] },
  { id:'qa-20', category:'work', categoryLabel:'작업 / 인원', question:'작업은 보통 얼마나 걸리나요?', answer:'일반적인 소형 이사의 경우 약 90% 정도는 1시간 내외로 작업이 완료됩니다.\n다만 짐 양이나 계단 작업, 현장 환경에 따라 조금 더 시간이 걸릴 수 있습니다.', keywords:['소요시간','한시간','얼마나걸리나요'] },

  { id:'qa-21', category:'packing', categoryLabel:'포장', question:'포장은 어떻게 해야 하나요?', answer:'일반 이사의 경우 짐을 박스 형태로 미리 포장해 두셔야 합니다.\n포장이 되어 있지 않을 경우 현장에서 반포장 작업으로 변경될 수 있으며, 추가금이 발생할 수 있습니다.', keywords:['포장','박스','일반이사'] },
  { id:'qa-22', category:'packing', categoryLabel:'포장', question:'포장도 해주시나요?', answer:'디디운송은 기본적으로 용달 / 소형이사 중심 서비스입니다.\n기본 포장은 고객님께서 미리 준비해주셔야 하며, 필요 시 반포장 또는 추가 인력 작업도 상담 가능합니다.', keywords:['포장도','반포장','준비'] },
  { id:'qa-23', category:'packing', categoryLabel:'포장', question:'반포장이면 박스를 제공해 주시나요?', answer:'기본적으로 고객님께서 기본 포장은 해두셔야 합니다.\n다만 박스가 부족할 경우 최대 5개까지 무상 제공합니다.', keywords:['반포장','박스','5개'] },
  { id:'qa-24', category:'packing', categoryLabel:'포장', question:'다른 업체 반포장이랑 방식이 다른 것 같은데요?', answer:'이사 방식은 업체마다 시스템이 다릅니다.\n디디운송은 고객님 기본 포장 진행, 부족한 박스 제공, 가전 등 일부 포장 지원 방식으로 진행하며, 대신 가격을 더 합리적으로 운영하고 있습니다.', keywords:['업체마다','방식','다르다'] },
  { id:'qa-25', category:'packing', categoryLabel:'포장', question:'그릇이나 식기류도 포장해 주시나요?', answer:'식기류는 포장 시간이 오래 걸리기 때문에 고객님께서 미리 포장해 두시는 것을 권장드립니다.\n제공된 박스에 미리 포장해 두시면 됩니다.', keywords:['그릇','식기류','포장'] },
  { id:'qa-26', category:'packing', categoryLabel:'포장', question:'에어캡(뽁뽁이) 제공해 주시나요?', answer:'가전 등 필요한 경우 일부 사용은 가능합니다.\n다만 식기류 전체 포장은 현장에서 진행하기 어렵기 때문에 식기류는 미리 포장해 두시는 것이 좋습니다.', keywords:['에어캡','뽁뽁이'] },
  { id:'qa-27', category:'packing', categoryLabel:'포장', question:'아이스박스 제공해 주시나요?', answer:'아이스박스는 별도로 제공하지 않습니다.\n냉동식품은 고객님께서 아이스박스 또는 보냉 가방을 준비해 주셔야 합니다.', keywords:['아이스박스','냉동식품','보냉'] },

  { id:'qa-28', category:'vehicle', categoryLabel:'차량', question:'어떤 차량으로 오나요?', answer:'디디운송은 1톤 카고 탑차로 운송합니다.\n적재함 크기는 약 1600 × 2300 × 1700mm이며, 원룸 이사 / 소형 이사 / 가전 가구 운송에 적합합니다.', keywords:['차량','1톤','카고탑차','적재함'] },
  { id:'qa-29', category:'vehicle', categoryLabel:'차량', question:'카고차와 탑차 차이가 무엇인가요?', answer:'차량 구조 차이입니다.\n- 카고차: 적재함 위쪽이 열린 차량\n- 탑차: 사방이 막힌 차량(택배차 형태)\n짐 보호가 필요한 경우 보통 탑차를 사용합니다.', keywords:['카고차','탑차','차이'] },
  { id:'qa-30', category:'vehicle', categoryLabel:'차량', question:'탑차에 짐이 다 안 실리면 어떻게 되나요?', answer:'고객님이 작성해주신 짐 목록 기준으로 차량을 판단합니다.\n짐이 많을 것으로 판단되면 카고 차량으로 안내드리기도 합니다.\n현재 입력된 짐 기준으로는 대부분 탑차에 적재 가능한 경우가 많지만, 불안하시면 카고 차량으로 변경도 가능합니다.', keywords:['탑차','안실리면','카고변경'] },
  { id:'qa-31', category:'vehicle', categoryLabel:'차량', question:'차량에 같이 탈 수 있나요?', answer:'동승은 최대 2명까지 가능합니다.\n차량 좌석이 제한되어 있기 때문에 그 이상 인원은 동승이 어렵습니다.', keywords:['동승','같이탈수있나요','2명'] },

  { id:'qa-32', category:'appliance', categoryLabel:'가전 / 가구', question:'냉장고 옮겨주나요?', answer:'네 가능합니다.\n다만 크기와 현장 환경에 따라 작업 난이도가 달라질 수 있어, 정확한 모델이나 크기를 미리 알려주시면 더 정확하게 안내드릴 수 있습니다.', keywords:['냉장고'] },
  { id:'qa-33', category:'appliance', categoryLabel:'가전 / 가구', question:'세탁기 옮겨주나요?', answer:'네 가능합니다.\n다만 드럼세탁기처럼 무게가 많이 나가는 경우에는 현장 환경에 따라 추가 인력 여부를 안내드릴 수 있습니다.', keywords:['세탁기','드럼'] },
  { id:'qa-34', category:'appliance', categoryLabel:'가전 / 가구', question:'TV 옮겨주나요?', answer:'네 가능합니다.\n파손 우려가 있는 제품은 포장 상태를 확인한 뒤 안내드리며, 필요 시 일부 포장 지원도 가능합니다.', keywords:['TV','모니터'] },
  { id:'qa-35', category:'appliance', categoryLabel:'가전 / 가구', question:'매트리스 포장해 주시나요?', answer:'네 가능합니다.\n매트리스는 기본적으로 포장 후 운반합니다.', keywords:['매트리스','포장'] },
  { id:'qa-36', category:'appliance', categoryLabel:'가전 / 가구', question:'침대 분해 조립도 해주시나요?', answer:'네 가능합니다.\n침대 프레임 및 간단한 가구 분해·조립은 진행합니다.', keywords:['침대','분해','조립','프레임'] },
  { id:'qa-37', category:'appliance', categoryLabel:'가전 / 가구', question:'정수기 분해 / 설치도 해주시나요?', answer:'정수기 분해 및 설치는 안전 문제로 진행하지 않습니다.\n정수기 업체에 이전 설치 접수를 하셔야 합니다.', keywords:['정수기','분해','설치'] },
  { id:'qa-38', category:'appliance', categoryLabel:'가전 / 가구', question:'에어컨 이전 설치도 해주시나요?', answer:'에어컨 역시 전문 설치 업체를 통해 이전 설치를 진행하셔야 합니다.', keywords:['에어컨','이전설치'] },

  { id:'qa-39', category:'site', categoryLabel:'현장 환경', question:'차량을 멀리 주차해야 하면 추가금이 있나요?', answer:'차량을 바로 앞에 주차하지 못하고 거리 이동이 필요한 경우 추가 비용이 발생할 수 있습니다.\n보통 20,000원 정도 추가되는 경우가 많으며, 거리나 작업 환경에 따라 20,000원~40,000원 정도 발생할 수 있습니다.\n대부분의 경우 약 20,000원 정도 추가된다고 보시면 됩니다.', keywords:['주차','멀리','추가금','20,000원'] },
  { id:'qa-40', category:'site', categoryLabel:'현장 환경', question:'엘리베이터가 없으면 추가금이 있나요?', answer:'엘리베이터 사용이 어렵고 계단 작업이 들어가는 경우에는 작업 난이도에 따라 추가금이 발생할 수 있습니다.\n정확한 금액은 층수와 짐 양에 따라 안내드립니다.', keywords:['엘리베이터','계단','층수'] },
  { id:'qa-41', category:'site', categoryLabel:'현장 환경', question:'사다리차가 필요한가요?', answer:'사다리차 필요 여부는 현장 구조, 층수, 엘리베이터 사용 가능 여부, 가구 크기에 따라 달라집니다.\n필요한 경우 작업 전에 미리 안내드리고 진행합니다.', keywords:['사다리차','필요여부'] },

  { id:'qa-42', category:'cleaning', categoryLabel:'청소', question:'입주청소도 가능한가요?', answer:'네, 청소 서비스는 디디클린 쪽으로 별도 안내드리고 있습니다.\n필요하시면 청소 상담도 함께 연결해드릴 수 있습니다.', keywords:['입주청소','디디클린'] },
  { id:'qa-43', category:'cleaning', categoryLabel:'청소', question:'부분 청소도 가능한가요?', answer:'부분 청소 가능 여부는 청소 범위에 따라 다르기 때문에 상담 후 안내드리고 있습니다.', keywords:['부분청소'] },
  { id:'qa-44', category:'cleaning', categoryLabel:'청소', question:'당일 청소도 가능한가요?', answer:'가능한 경우도 있지만 기사님 및 일정 상황에 따라 달라질 수 있습니다.\n희망 시간 알려주시면 가능한 일정 확인 후 안내드리겠습니다.', keywords:['당일청소','청소일정'] }
];

const qaCategories = [
  { value:'all', label:'전체' },
  { value:'price', label:'가격 / 견적' },
  { value:'schedule', label:'일정 / 예약' },
  { value:'payment', label:'결제 / 증빙' },
  { value:'work', label:'작업 / 인원' },
  { value:'packing', label:'포장' },
  { value:'vehicle', label:'차량' },
  { value:'appliance', label:'가전 / 가구' },
  { value:'site', label:'현장 환경' },
  { value:'cleaning', label:'청소' }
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
  toast: document.getElementById('toast'),
  qaSearchInput: document.getElementById('qaSearchInput'),
  qaCategoryFilter: document.getElementById('qaCategoryFilter'),
  qaCategoryChips: document.getElementById('qaCategoryChips'),
  qaSummary: document.getElementById('qaSummary'),
  qaList: document.getElementById('qaList'),
  copyQaAllBtn: document.getElementById('copyQaAllBtn')
};

let expandedAll = false;
let faqs = loadFaqs();
let activeQaCategory = 'all';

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

function buildItemSummary(item){
  return [
    `[${item.title}]`,
    `상태: ${badgeLabel(item.status)}`,
    `요약: ${item.summary}`,
    `권장 멘트: ${item.script}`,
    `체크리스트: ${item.checklist.join(', ')}`
  ].join('\n');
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
        <button class="button ghost copy-btn item-copy" data-copy="${escapeHtml(item.script)}">멘트 복사</button>
      </div>
      <p>${item.summary}</p>
      <div class="flow ${expandedAll ? '' : 'hidden'}">
        ${item.principle.map((p, i) => `<div class="flow-step"><b>기준 ${i + 1}</b>${p}</div>`).join('')}
        <div class="script-box"><strong>권장 멘트</strong>\n${item.script}</div>
        <ul class="checklist">${item.checklist.map(c => `<li>${c}</li>`).join('')}</ul>
      </div>
      <div class="row-actions">
        <button class="button ghost toggle-item" data-id="${item.id}">${expandedAll ? '접기' : '자세히 보기'}</button>
        <button class="button ghost item-copy" data-copy="${escapeHtml(buildItemSummary(item))}">요약 복사</button>
      </div>
    </article>
  `).join('') : `<div class="empty">검색 결과가 없어. 키워드나 필터를 바꿔봐.</div>`;

  bindItemActions();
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

function renderQaChips(){
  el.qaCategoryChips.innerHTML = qaCategories.map(cat => `
    <button class="qa-chip ${activeQaCategory === cat.value ? 'active' : ''}" data-qa-chip="${cat.value}">${cat.label}</button>
  `).join('');

  document.querySelectorAll('[data-qa-chip]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeQaCategory = btn.dataset.qaChip;
      el.qaCategoryFilter.value = activeQaCategory;
      renderQaChips();
      renderQaList();
    });
  });
}

function getFilteredQa(){
  const q = (el.qaSearchInput.value || '').trim().toLowerCase();
  const category = activeQaCategory;
  return qaData.filter(item => {
    const categoryOk = category === 'all' || item.category === category;
    const haystack = [item.categoryLabel, item.question, item.answer, ...(item.keywords || [])].join(' ').toLowerCase();
    const searchOk = !q || haystack.includes(q);
    return categoryOk && searchOk;
  });
}

function buildQaText(item){
  return `카테고리: ${item.categoryLabel}\nQ. ${item.question}\nA. ${item.answer}`;
}

function buildQaAllText(list){
  return list.map(item => `${item.categoryLabel}\nQ. ${item.question}\nA. ${item.answer}`).join('\n\n');
}

function renderQaList(){
  const filtered = getFilteredQa();
  el.qaSummary.innerHTML = `
    <span class="qa-counter">총 ${filtered.length}개 질문</span>
    <span>현재 필터: ${qaCategories.find(cat => cat.value === activeQaCategory)?.label || '전체'}${el.qaSearchInput.value.trim() ? ` / 검색어: ${el.qaSearchInput.value.trim()}` : ''}</span>
  `;

  el.qaList.innerHTML = filtered.length ? filtered.map(item => `
    <article class="qa-card">
      <div class="qa-card-top">
        <div>
          <h4>Q. ${item.question}</h4>
          <div class="qa-meta">
            <span class="tag">${item.categoryLabel}</span>
            ${(item.keywords || []).slice(0,4).map(k => `<span class="tag">#${k}</span>`).join('')}
          </div>
        </div>
        <div class="qa-actions">
          <button class="button ghost copy-btn qa-copy" data-copy="${escapeHtml(buildQaText(item))}">질문+답변 복사</button>
          <button class="button ghost copy-btn qa-copy" data-copy="${escapeHtml(item.answer)}">답변만 복사</button>
        </div>
      </div>
      <div class="qa-answer"><strong>A.</strong>${item.answer}</div>
    </article>
  `).join('') : `<div class="empty">조건에 맞는 Q&A가 없어. 검색어나 카테고리를 바꿔봐.</div>`;

  document.querySelectorAll('.qa-copy').forEach(btn => {
    btn.addEventListener('click', () => copyText(unescapeHtml(btn.dataset.copy)));
  });

  el.copyQaAllBtn.onclick = () => copyText(buildQaAllText(filtered));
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
  document.querySelectorAll('.item-copy').forEach(btn => {
    btn.addEventListener('click', () => copyText(unescapeHtml(btn.dataset.copy)));
  });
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
  el.qaSearchInput.addEventListener('input', renderQaList);
  el.qaCategoryFilter.addEventListener('change', (e) => {
    activeQaCategory = e.target.value;
    renderQaChips();
    renderQaList();
  });
}

function init(){
  loadMemo();
  bindGlobalActions();
  renderItems();
  renderTemplates();
  renderFaqs();
  renderQaChips();
  renderQaList();
}

init();