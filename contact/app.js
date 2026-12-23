/* Refined HQ — Contact (KR / EN). No cookies, no libraries. */
(function () {
  'use strict';

  var I18N = {
    en: {
      title: 'Contact — Refined Studio (리파인드)',
      desc: 'Contact Refined Studio (리파인드 · Refined HQ) — Korean or English. Free sample requests for a store lookbook or cafe cost sheet, Launch Leak Check audits, global distribution, brand partnerships and B2B work. Replies by email.',
      skip: 'Skip to content',
      langAria: 'Language / 언어',
      eyebrow: 'REFINED STUDIO (리파인드) · CONTACT',
      h1a: 'Tell us what',
      h1b: 'you need',
      sub: 'One form for store lookbooks, cafe cost sheets, audits, partnerships and B2B work — by Refined Studio (리파인드). Korean or English — we reply by email.',
      nextTitle: 'What happens next',
      s1t: 'Send the form',
      s1p: 'Pick a topic and tell us what you need. Name and company are optional.',
      s2t: 'We reply by email',
      s2p: 'A short answer, a quote, or a follow-up question — sent to the address you give us.',
      s3t: 'Nothing else',
      s3p: 'Your email is used only to reply. No newsletter, no ads, no sharing.',
      noticeTitle: 'PRIVACY NOTICE',
      noticeMain: 'No passwords, API keys, or sensitive personal IDs.',
      noticeSub: 'Your email is only used to reply. This form is delivered through Google Forms to our inbox.',
      formTitle: 'INQUIRY FORM',
      formAlt: 'KR · EN',
      lName: 'Name / Company',
      optional: '(optional)',
      phName: 'Jane Doe · Acme Inc.',
      lEmail: 'Email',
      lTopic: 'Topic',
      sampleNote: 'Free sample (store lookbook · cafe cost sheet): after sending this form, email your photos or recipe sheet to refinedhq.official@gmail.com.',
      lMessage: 'Message',
      phMessage: 'Briefly, what do you need?',
      submit: 'Send message',
      sending: 'Sending…',
      formNote: 'Your email is used only to reply.',
      offline: "You're offline. Check your connection and try again.",
      okTitle: 'Message sent',
      okBody: "Thanks — we'll reply to your email.",
      again: 'Send another message',
      noscript: "JavaScript is off — submitting will open a Google confirmation page.",
      terms: 'Terms',
      home: 'Home',
      brandline: 'Refined Studio (Refined HQ) · 503, 90-24 Gangnam-daero 6-gil, Seocho-gu, Seoul, Republic of Korea'
    },
    ko: {
      title: '문의하기 — Refined Studio (리파인드)',
      desc: 'Refined Studio(리파인드 · Refined HQ) 통합 문의폼 — 매장 룩북·카페 원가표 무료 샘플 신청, Launch Leak Check 점검, 해외 유통·브랜드 제휴, 크몽·B2B 리테이너 문의를 이메일로 답변드립니다.',
      skip: '본문으로 건너뛰기',
      langAria: '언어 선택',
      eyebrow: 'REFINED STUDIO(리파인드) · CONTACT',
      h1a: '무엇이든',
      h1b: '문의하세요',
      sub: '매장 룩북·카페 원가표부터 점검·제휴·B2B까지, 리파인드(Refined Studio)가 이 폼 하나로. 한국어와 English 모두 가능하며 이메일로 답변드립니다.',
      nextTitle: '진행 순서',
      s1t: '문의 보내기',
      s1p: '주제를 고르고 필요한 내용을 적어 주세요. 이름·회사는 선택이에요.',
      s2t: '이메일로 답변',
      s2p: '짧은 답장, 견적, 또는 추가 질문을 입력하신 이메일로 보내드려요.',
      s3t: '그 외의 연락은 없어요',
      s3p: '이메일은 답변용으로만 씁니다. 뉴스레터·광고·제3자 제공 없음.',
      noticeTitle: '개인정보 안내',
      noticeMain: '비밀번호·API 키·민감한 개인정보는 적지 마세요.',
      noticeSub: '이메일은 답변 목적으로만 사용합니다. 이 폼은 Google Forms를 통해 저희 메일함으로 전달됩니다.',
      formTitle: 'INQUIRY FORM',
      formAlt: 'KR · EN',
      lName: '이름 / 회사',
      optional: '(선택)',
      phName: '홍길동 · 회사명',
      lEmail: '이메일',
      lTopic: '주제',
      sampleNote: '무료 샘플(매장 룩북·카페 원가표) 신청 시 사진·레시피는 refinedhq.official@gmail.com으로 보내주세요.',
      lMessage: '메시지',
      phMessage: '무엇이 필요하신지 간단히 적어 주세요.',
      submit: '문의 보내기',
      sending: '보내는 중…',
      formNote: '이메일은 답변 목적으로만 사용됩니다.',
      offline: '오프라인 상태입니다. 연결을 확인한 뒤 다시 시도해 주세요.',
      okTitle: '문의가 접수되었어요',
      okBody: '감사합니다. 입력하신 이메일로 답변드릴게요.',
      again: '다시 문의하기',
      noscript: '자바스크립트가 꺼져 있어요. 전송하면 Google 확인 페이지로 이동합니다.',
      terms: '이용약관',
      home: '홈',
      brandline: '리파인드 (Refined Studio · Refined HQ) · 서울특별시 서초구 강남대로6길 90-24, 503호(양재동)'
    }
  };

  var current = window.__RHQ_LANG__ === 'ko' ? 'ko' : 'en';
  var langBtns = document.querySelectorAll('.lang-btn');
  var langInput = document.getElementById('f-lang');
  var optionEls = document.querySelectorAll('select option[data-ko]');

  for (var i = 0; i < optionEls.length; i++) {
    optionEls[i].setAttribute('data-en', optionEls[i].textContent.trim());
  }

  function apply(lang) {
    current = I18N[lang] ? lang : 'en';
    var d = I18N[current];
    document.documentElement.lang = current;
    document.title = d.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', d.desc);

    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute('data-i18n');
      if (d[k] != null) els[i].textContent = d[k];
    }
    var phs = document.querySelectorAll('[data-i18n-ph]');
    for (var j = 0; j < phs.length; j++) {
      var pk = phs[j].getAttribute('data-i18n-ph');
      if (d[pk] != null) phs[j].setAttribute('placeholder', d[pk]);
    }
    var ars = document.querySelectorAll('[data-i18n-aria]');
    for (var m = 0; m < ars.length; m++) {
      var ak = ars[m].getAttribute('data-i18n-aria');
      if (d[ak] != null) ars[m].setAttribute('aria-label', d[ak]);
    }
    for (var o = 0; o < optionEls.length; o++) {
      var txt = optionEls[o].getAttribute(current === 'ko' ? 'data-ko' : 'data-en');
      if (txt != null) optionEls[o].textContent = txt;
    }
    for (var b = 0; b < langBtns.length; b++) {
      langBtns[b].setAttribute('aria-pressed', String(langBtns[b].getAttribute('data-lang') === current));
    }
    if (langInput) langInput.value = current;
    try { localStorage.setItem('rhq_lang', current); } catch (e) {}
  }

  for (var t = 0; t < langBtns.length; t++) {
    langBtns[t].addEventListener('click', function () {
      apply(this.getAttribute('data-lang'));
    });
  }

  apply(current);

  /* ---------- Form submit → Google Forms (hidden iframe) → styled confirmation ---------- */
  var form = document.getElementById('contact-form');
  var frame = document.getElementById('gform_iframe');
  var hp = document.getElementById('hp-website');
  var errEl = document.getElementById('form-error');
  var submitBtn = document.getElementById('submit-btn');
  var submitLabel = document.getElementById('submit-label');
  var success = document.getElementById('success');
  var againBtn = document.getElementById('again-btn');
  var card = document.querySelector('.form-card');
  var pending = false;

  function showSuccess() {
    pending = false;
    form.hidden = true;
    success.hidden = false;
    submitBtn.disabled = false;
    var heading = document.getElementById('success-title');
    if (heading && heading.focus) { try { heading.focus({ preventScroll: true }); } catch (e) {} }
    if (card && card.scrollIntoView) { try { card.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
  }

  form.addEventListener('submit', function (ev) {
    /* Honeypot: a bot filled the hidden field — pretend it worked, send nothing. */
    if (hp && hp.value.trim() !== '') {
      ev.preventDefault();
      showSuccess();
      return;
    }
    if (navigator.onLine === false) {
      ev.preventDefault();
      if (errEl) errEl.hidden = false;
      return;
    }
    if (errEl) errEl.hidden = true;
    if (langInput) langInput.value = current;
    form.target = 'gform_iframe';
    pending = true;
    submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = I18N[current].sending;
  });

  frame.addEventListener('load', function () {
    if (!pending) return;
    showSuccess();
  });

  againBtn.addEventListener('click', function () {
    form.reset();
    pending = false;
    submitBtn.disabled = false;
    if (errEl) errEl.hidden = true;
    success.hidden = true;
    form.hidden = false;
    form.removeAttribute('target');
    apply(current);
    var first = document.getElementById('f-name');
    if (first && first.focus) { try { first.focus(); } catch (e) {} }
  });
})();
