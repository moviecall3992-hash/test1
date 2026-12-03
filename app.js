const DUTY_DATA = {
  complaint: {
    pill: "국민의 고충 해결",
    title: "고충민원 조사·처리 및 집단민원 조정",
    desc: "행정기관 등의 위법·부당하거나 소극적인 처분, 불합리한 행정제도로 인해 국민의 권리가 침해되거나 불편·부담을 겪을 때 이를 조사·확인하여 시정권고, 의견표명, 합의·조정 등으로 해결합니다.",
    examples: [
      "인허가 지연, 부당한 행정처분 등 공공기관의 소극행정으로 피해를 입은 경우",
      "도로·환경·주거 등 다수 국민이 관련된 집단·갈등 민원의 중재가 필요한 경우",
      "법령은 맞지만 현실에 맞지 않아 억울한 사정이 발생한 경우"
    ],
    methods: [
      "현장조사 및 관계기관 협의",
      "시정권고 및 제도개선 권고",
      "고충민원 조정·중재를 통한 합의 도출"
    ],
    channel: "국민신문고(온라인), 정부민원안내콜센터(110), 방문·우편 접수"
  },
  anticorruption: {
    pill: "청렴 사회 구현",
    title: "부패·공익신고 접수 및 신고자 보호·지원",
    desc: "공직자의 부패행위, 청탁금지법·이해충돌방지법 위반, 국민의 건강·안전·환경·소비자 이익을 침해하는 공익침해행위를 접수·처리하고, 신고자가 불이익을 받지 않도록 철저히 보호합니다.",
    examples: [
      "공직자의 금품·향응 수수, 직권남용, 공공예산 낭비 및 부정수급 발견 시",
      "식품·의약품 안전 위협, 환경오염, 산업안전 미준수 등 공익침해행위 목격 시",
      "신고로 인한 인사상 불이익, 신분 노출 우려에 대한 보호조치가 필요한 경우"
    ],
    methods: [
      "신고자 비밀보장 및 신변보호 조치",
      "불이익조치 금지·원상회복 및 책임감면",
      "부패·공익신고 보상금·포상금·구조금 지급"
    ],
    channel: "청렴포털(온라인), 부패·공익신고 상담전화(1398 / 110)"
  },
  appeal: {
    pill: "신속·무료 권리구제",
    title: "행정심판 (중앙행정심판위원회)",
    desc: "행정청의 위법하거나 부당한 처분으로 권리나 이익을 침해받은 국민이 법원 행정소송보다 빠르고 비용 부담 없이 권리를 구제받을 수 있는 준사법적 권리구제 제도입니다.",
    examples: [
      "영업정지, 과징금, 과태료, 면허·자격 취소 등 행정처분에 이의가 있는 경우",
      "정보공개 거부처분, 국가유공자 등록 거부 등 처분의 취소·변경을 원하는 경우",
      "경제적 여건으로 대리인 선임이 어려워 국선대리인 지원이 필요한 경우"
    ],
    methods: [
      "인지대·송달료 등 심판청구 수수료 무료",
      "처분의 위법성뿐만 아니라 부당성까지 폭넓게 심사",
      "온라인 행정심판을 통한 간편한 청구 및 진행 조회"
    ],
    channel: "온라인 행정심판 시스템, 중앙행정심판위원회"
  },
  improvement: {
    pill: "사전 예방적 권익 보호",
    title: "불합리한 제도개선 및 국민소통",
    desc: "반복적으로 발생하는 민원과 부패 유발 요인을 분석하여 법령·제도 자체를 근본적으로 개선하고, 국민생각함 등을 통해 국민의 정책 제안을 수렴합니다.",
    examples: [
      "생활 속 불편을 초래하거나 현실과 동떨어진 행정규제 개선이 필요한 경우",
      "공공기관 사규·자치법규 속 부패 유발 요인(부패영향평가) 개선",
      "정책 수립 과정에서 국민의 다양한 의견과 아이디어를 제안하고 싶은 경우"
    ],
    methods: [
      "법령·제도개선 권고 및 이행실태 점검",
      "부패영향평가 및 법령 부패유발요인 정비",
      "국민생각함·국민신문고 정책참여 운영"
    ],
    channel: "국민생각함, 국민신문고 국민제안, 정책소통 창구"
  }
};

const FINDER_DATA = {
  unfair: {
    title: "행정심판 (중앙행정심판위원회)",
    desc: "행정청의 위법·부당한 처분으로 권리나 이익을 침해받은 경우, 법원 소송보다 빠르고 비용 부담 없이(인지대·송달료 무료) 권리를 구제받을 수 있는 제도입니다.",
    deadline: "처분이 있음을 안 날부터 90일 이내 (있었던 날부터 180일 이내)",
    channel: "온라인 행정심판 시스템 / 중앙행정심판위원회"
  },
  passive: {
    title: "고충민원 신청 (국민신문고)",
    desc: "공공기관의 소극행정, 인허가 지연, 다수인 관련 갈등 등 행정으로 인한 불편과 권리 침해를 조사·조정하여 해결해 드립니다.",
    deadline: "상시 신청 가능 (사안별 조사·조정 진행)",
    channel: "국민신문고(온라인) / 정부민원안내콜센터(110)"
  },
  corruption: {
    title: "부패·공익신고 (청렴포털)",
    desc: "공직자 부패, 청탁금지법 위반, 공익침해행위를 신고하시면 조사기관 이첩과 함께 신고자 비밀보장, 신변보호, 보상금 지원이 이루어집니다.",
    deadline: "상시 신고 가능 (비실명 대리신고 제도 운영)",
    channel: "청렴포털(온라인) / 상담전화 1398 또는 110"
  },
  law: {
    title: "제도개선 제안 (국민생각함 · 국민신문고)",
    desc: "불합리한 법령이나 행정규제에 대한 개선 의견을 제안하시면, 국민권익위원회가 타당성을 검토하여 관계기관에 제도개선을 권고합니다.",
    deadline: "상시 제안 가능",
    channel: "국민생각함 / 국민신문고 국민제안"
  }
};

function renderDuty(key) {
  const data = DUTY_DATA[key];
  if (!data) return;

  document.querySelectorAll(".duty-tab").forEach((tab) => {
    const isActive = tab.dataset.duty === key;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  document.getElementById("dutyPill").textContent = data.pill;
  document.getElementById("dutyTitle").textContent = data.title;
  document.getElementById("dutyDesc").textContent = data.desc;
  document.getElementById("dutyChannel").textContent = data.channel;

  const examplesList = document.getElementById("dutyExamplesList");
  examplesList.innerHTML = data.examples.map((item) => `<li>${item}</li>`).join("");

  const methodsList = document.getElementById("dutyMethodsList");
  methodsList.innerHTML = data.methods.map((item) => `<li>${item}</li>`).join("");
}

function renderFinder(key) {
  const data = FINDER_DATA[key];
  if (!data) return;

  document.querySelectorAll(".finder-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.case === key);
  });

  document.getElementById("finderTitle").textContent = data.title;
  document.getElementById("finderDesc").textContent = data.desc;
  document.getElementById("finderDeadline").textContent = data.deadline;
  document.getElementById("finderChannel").textContent = data.channel;
}

function handleKeywordSearch(rawQuery) {
  const query = rawQuery.trim();
  const feedback = document.getElementById("searchFeedback");
  if (!query) {
    feedback.textContent = "검색할 업무 키워드를 입력해 주세요.";
    return;
  }

  const lower = query.toLowerCase();
  let targetDuty = null;

  if (lower.includes("고충") || lower.includes("민원") || lower.includes("소극") || lower.includes("신문고")) {
    targetDuty = "complaint";
  } else if (lower.includes("부패") || lower.includes("공익") || lower.includes("신고") || lower.includes("청탁") || lower.includes("청렴")) {
    targetDuty = "anticorruption";
  } else if (lower.includes("심판") || lower.includes("처분") || lower.includes("과태료") || lower.includes("영업정지")) {
    targetDuty = "appeal";
  } else if (lower.includes("제도") || lower.includes("개선") || lower.includes("소통") || lower.includes("제안")) {
    targetDuty = "improvement";
  } else if (lower.includes("110") || lower.includes("전화") || lower.includes("상담")) {
    feedback.textContent = `'${query}' 관련 안내: 하단 '110 상담·신고' 섹션으로 이동합니다.`;
    document.getElementById("contact-channels").scrollIntoView({ behavior: "smooth" });
    return;
  }

  if (targetDuty) {
    renderDuty(targetDuty);
    feedback.textContent = `'${query}' 관련 업무(${DUTY_DATA[targetDuty].title})로 안내합니다.`;
    document.getElementById("core-duties").scrollIntoView({ behavior: "smooth" });
  } else {
    feedback.textContent = `'${query}'에 대한 정확한 일치 항목이 없어 '맞춤 서비스 찾기'로 이동합니다.`;
    document.getElementById("service-finder").scrollIntoView({ behavior: "smooth" });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // 모바일 메뉴
  const menuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");
  menuBtn?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // 핵심 업무 탭
  document.querySelectorAll(".duty-tab").forEach((tab) => {
    tab.addEventListener("click", () => renderDuty(tab.dataset.duty));
  });

  // 히어로 빠른 창구 카드
  document.querySelectorAll("[data-duty-jump]").forEach((card) => {
    card.addEventListener("click", () => renderDuty(card.dataset.dutyJump));
  });

  // 상황별 맞춤 서비스 찾기
  document.querySelectorAll(".finder-btn").forEach((btn) => {
    btn.addEventListener("click", () => renderFinder(btn.dataset.case));
  });

  // 검색 폼 및 추천 태그
  document.getElementById("heroSearchForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("serviceSearchInput");
    handleKeywordSearch(input.value);
  });

  document.querySelectorAll(".tag-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById("serviceSearchInput");
      input.value = btn.dataset.keyword;
      handleKeywordSearch(btn.dataset.keyword);
    });
  });

  // FAQ 아코디언
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const answer = btn.nextElementSibling;
      btn.setAttribute("aria-expanded", String(!expanded));
      btn.querySelector(".faq-icon").textContent = expanded ? "+" : "−";
      answer.hidden = expanded;
    });
  });
});
