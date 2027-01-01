"use strict";

const PASSWORD = "651998";
const WHATSAPP_NUMBER = "201044169317";
const TYPE_SPEED_MS = 22;

const SMILE_MOMENTS = [
  {
    q: "فاكرة لما كنا بنتكلم في مليون موضوع ونرجع لنفس الموضوع؟",
    a: "ونفضل نضحك كأننا لسه بنحكيه لأول مرة 😂❤️"
  },
  {
    q: "مين اللي كان بيستنى أي حاجة تافهة تحصل في يومه عشان يحكيها؟",
    a: "أنا طبعًا… لمجرد إني عايز أتكلم معاكي وخلاص."
  },
  {
    q: "إيه أكتر حاجة كانت بتخليني أضحك حتى وأنا بحاول أبان متضايق؟",
    a: "ضحكتك يا بنتي، مكنش ينفع أمثّل الزعل قدامها كتير."
  },
  {
    q: "لو الزمن رجع بيا، إيه أول حاجة هختارها في الخلافات؟",
    a: "إني أختار أحافظ عليكي بدل ما أعاند وأحاول أكسب الخناقة."
  }
];

const FLIP_CONFESSIONS = [
  {
    front: "آسف على العند...",
    back: "في أوقات كتير كنت مركز إني أثبت إني صح، ونسيت إني بكده بوجع الإنسانة اللي بحبها."
  },
  {
    front: "آسف على القسوة وقت الغضب...",
    back: "اللي بيحب بجد مش المفروض يطلّع ضيقه على قلب اللي بيحبه."
  },
  {
    front: "آسف إني فهمت متأخر...",
    back: "كان نفسي أستوعب قيمة راحتك من غير ما تضطري تزعلي عشان أفهم."
  }
];

const LETTER_PARTS = [
  {
    title: "أنا آسف يا حبيبتي",
    paragraphs: [
      "أنا مش عارف أبدأ كلامي معاكي منين، ولا عارف إزاي أقولك كل اللي جوايا من غير ما أحس إن الكلام مهما كان كتير مش هيكفي. بس عارف إن في كلام كان لازم أقولهولك من زمان من غير خناق ومن غير دفاع عن نفسي ومن غير ما أحاول أطلع نفسي صح.",
      "أنا آسف يا حبيبتي. آسف على كل مرة زعلتك فيها وأنا كنت السبب في زعلك، وعلى كل مرة عيطتي بسببي، وعلى كل مرة نمتي وإنتي مضايقة مني، وعلى كل مرة كان نفسك تسمعي مني كلمة تطمنك وأنا بدل ما أعمل كده زودت عليكي وجعك.",
      "آسف على كل مرة خليتك تحسي إنك لوحدك وإنتي المفروض كنتي تحسي إن عندك حد بيحبك ويطمنك. أنا مش هقولك إني كنت كويس طول الوقت عشان ده مش حقيقي، وليا غلطات كتير خلت الدنيا بينا أصعب.",
      "يمكن أنا كنت بحبك بجد، بس محبتش بالطريقة اللي كان يستاهلها قلبك في أوقات كتير. ودي أكتر حاجة واجعاني دلوقتي."
    ]
  },
  {
    title: "إزاي وصلنا لكده؟",
    paragraphs: [
      "بقالي فترة بفكر فينا كتير أوي، وبفكر إزاي اتنين كان بينهم كل الحب ده وصلوا لمرحلة إنهم يبقوا خايفين على علاقتهم بالشكل ده، وإن المكالمة اللي الواحد كان يستناها بفارغ الصبر بقت ساعات بتبدأ بخناق وتنتهي بزعل وسكوت.",
      "أنا فاكر إن كان في وقت مجرد وجودك في يومي بيفرق معايا. كان في ضحك وكلام مالوش أي لازمة بس كنا بنحب نكمله، وتفاصيل صغيرة يمكن محدش غيرنا يفهم إحنا ليه كنا بنضحك عليها.",
      "بفتكر إن ساعات مكنش بيكون عندي كلام أقوله أصلا، بس كنت عايزك موجودة. ولما أبقى مضايق من الدنيا كلها ألاقي نفسي عايز أجيلك وأحكيلك وأضحك معاكي.",
      "واللي يوجعني إن البنت اللي عندها الذكريات الحلوة دي معايا، هي نفسها البنت اللي أنا زعلتها كتير أوي."
    ]
  },
  {
    title: "الفرق بين الخناقة وبينك",
    paragraphs: [
      "أنا مش ههرب من مسؤوليتي وأقول إننا الاتنين غلطنا وخلاص. أنا عارف إن في أوقات كنتي محتاجة مني أسمعك للآخر وأنا كنت بدافع عن نفسي، وأوقات كنتي محتاجة أحسسك إن مشاعرك مهمة وأنا كنت مركز في إني أثبت إني صح.",
      "آسف إني في أوقات كتير خليت الخناقة أهم من إننا نفضل كويسين مع بعض، وآسف إني كنت بستوعب كلامك بعد ما الدنيا تهدى وبعد ما تكوني إنتي اتوجعتي خلاص.",
      "الحقيقة بتبان لما الاتنين يختلفوا، وأنا في أوقات كتير مكنتش الشخص اللي يعرف يختلف معاكي من غير ما يجرحك. كان المفروض كل مرة أزعل أسأل نفسي: أنا عايز أكسب الخناقة ولا عايز أحافظ عليكي؟ وكان المفروض أختار أحافظ عليكي."
    ]
  },
  {
    title: "كلام كتير اتراكم",
    paragraphs: [
      "أنا عارف إن كلمة آسف اتقالت قبل كده، وإن الثقة لما بتتعب محتاجة أفعال مش كلام. أنا شايف غلطاتي ومش بعتبر زعلك حاجة بسيطة، ولا شايف إنك كنتي بتكبري المواضيع.",
      "آسف على كل مرة خليتك تسألي نفسك إذا كنتي مهمة عندي ولا لأ، وعلى كل مرة كان المفروض أطمنك فيها وأنا زودت خوفك، وعلى كل مرة حسستك إن لازم تختاري بين إنك تعبري عن زعلك وبين إننا نفضل كويسين.",
      "زعلان على كل مرة ضحكنا فيها وبعدها زعلنا، وعلى كل حاجة حلوة بينا بقت محاطة بذكريات وحشة كان ممكن متحصلش لو كنت اتصرفت أحسن. وزعلان كمان على النسخة اللي كان ممكن أكونها معاكي لو اتعلمت بدري إزاي أحبك بطريقة أحن."
    ]
  },
  {
    title: "الحلو اللي كان بينا مكنش كدب",
    paragraphs: [
      "وسط كل الزعل ده، أنا عمري ما هقدر أبص على علاقتنا وأقول إنها كانت كلها وجع. الحلو اللي كان بينا مكنش كدب، والضحك اللي ضحكناه كان حقيقي، وحبي ليكي كان حقيقي حتى لو تصرفاتي في أوقات كتير مكنتش بتعرف تثبتلك ده.",
      "يمكن أكتر حاجة هتوجعني لو بعدنا إن التفاصيل العادية أوي هتبقى فجأة حاجات نفسي ترجع. إن يبقى عندي موقف وأفكر أحكيلهولك وبعدين أفتكر إن يمكن مبقاش ليا مكان في يومك، أو أبقى عايز أطمن عليكي وأعرف أكلتي ولا لأ ونمتي كويس ولا كنتي زعلانة.",
      "خايف من فكرة إن اسمك اللي كان بيفرحني لما يظهر قدامي يبقى مرتبط بذكرى إننا مكملناش. بس أنا عارف إن الخوف من الفراق مش سبب كفاية عشان أطلب منك تفضلي."
    ]
  },
  {
    title: "نفسي نكون كويسين بجد",
    paragraphs: [
      "أنا مش هطلب منك تنسي ولا نرمي اللي فات ورا ضهرنا كأن مفيش حاجة حصلت. أنا نفسي لو لسه في فرصة نصلح، نصلح بجد مش لمجرد إننا خايفين من البعد ونرجع لنفس الخناقات.",
      "نفسي لو لسه في مكان ليا في قلبك نقدر نبني حاجة أحسن فيها احترام واهتمام وصبر وتغيير حقيقي، وأثبتلك بأفعالي إني فهمت الحاجات اللي كنت مقصر فيها، وإني مش مجرد شخص بيعتذر بعد ما يوجعك.",
      "لكن لو إنتي خلاص تعبتي ومبقتيش قادرة تكملي، فأنا مش هحاول أحملك مسؤولية إن قلبي موجوع ولا هقولك إنك بتضيعي حبنا. هزعل أكيد وهفتقدك أكيد، بس ده وجعي أنا مش ذنب لازم تتحمليه إنتي."
    ]
  },
  {
    title: "لو دي آخر رسالة بينا",
    paragraphs: [
      "مهما كانت النهاية اللي هنوصل ليها، أنا مش عايزك تفتكري إنك كنتي قليلة أو إنك مكنتيش كفاية. إنتي كنتي تستاهلي مني حاجات كتير كان لازم أعملها من نفسي من غير ما تطلبيها.",
      "شكرا على كل مرة ضحكتيني فيها، وعلى كل لحظة حسيت فيها إن الدنيا أخف لمجرد إنك موجودة، وعلى كل ذكرى حلوة حتى لو مش هقدر أرجع أعيشها تاني.",
      "أنا آسف على كل حاجة وجعتك مني، ويا ريتني كنت فهمت بدري إن الإنسان اللي بيحبك مش المفروض يخليكي تحاربي عشان تحسي بحبه.",
      "بحبك يا حبيبتي، وهفضل أتمنى من قلبي إنك تبقي بخير وتلاقي كل الراحة والأمان اللي تستحقيهم، حتى لو الخير ده مش هيكون معايا."
    ]
  }
];

function initApologySite() {
  const pages = {
    password: document.getElementById("passwordPage"),
    forgiveness: document.getElementById("forgivenessPage"),
    video: document.getElementById("videoPage"),
    smile: document.getElementById("smilePage"),
    envelope: document.getElementById("envelopePage"),
    letter: document.getElementById("letterPage"),
    memories: document.getElementById("memoriesPage"),
    song: document.getElementById("songPage")
  };

  const passwordForm = document.getElementById("passwordForm");
  const passwordInput = document.getElementById("passwordInput");
  const passwordError = document.getElementById("passwordError");
  const hintToggle = document.getElementById("hintToggle");
  const passwordHint = document.getElementById("passwordHint");
  const forgiveButton = document.getElementById("forgiveButton");
  const noForgiveButton = document.getElementById("noForgiveButton");
  const forgivenessButtons = document.getElementById("forgivenessButtons");
  const forgivenessNote = document.getElementById("forgivenessNote");
  const videoGate = document.getElementById("videoGate");
  const revealVideoButton = document.getElementById("revealVideoButton");
  const videoRevealBox = document.getElementById("videoRevealBox");
  const personalVideo = document.getElementById("personalVideo");
  const videoContinueButton = document.getElementById("videoContinueButton");

  const smileCounter = document.getElementById("smileCounter");
  const smileQuestion = document.getElementById("smileQuestion");
  const smileAnswer = document.getElementById("smileAnswer");
  const revealSmileBtn = document.getElementById("revealSmileBtn");
  const nextSmileBtn = document.getElementById("nextSmileBtn");
  const toEnvelopeBtn = document.getElementById("toEnvelopeBtn");

  const openEnvelopeButton = document.getElementById("openEnvelope");
  const letterCard = document.querySelector(".letter-card");
  const letterHeading = document.getElementById("letterHeading");
  const letterText = document.getElementById("letterText");
  const partCounter = document.getElementById("partCounter");
  const letterProgress = document.getElementById("letterProgress");
  const prevPartButton = document.getElementById("prevPartButton");
  const skipTypingButton = document.getElementById("skipTypingButton");
  const continueButton = document.getElementById("continueButton");

  const flipCard = document.getElementById("flipCard");
  const flipBadge = document.getElementById("flipBadge");
  const flipFrontText = document.getElementById("flipFrontText");
  const flipBackText = document.getElementById("flipBackText");
  const prevFlipBtn = document.getElementById("prevFlipBtn");
  const nextFlipBtn = document.getElementById("nextFlipBtn");

  const memoriesContinueButton = document.getElementById("memoriesContinueButton");
  const backgroundSong = document.getElementById("backgroundSong");
  const replyInput = document.getElementById("replyInput");
  const copyReplyButton = document.getElementById("copyReplyButton");
  const sendReplyButton = document.getElementById("sendReplyButton");
  const replyStatus = document.getElementById("replyStatus");
  const replayButton = document.getElementById("replayButton");
  const celebrationLayer = document.getElementById("celebrationLayer");

  let typingTimer = null;
  let isTypingActive = false;
  let noButtonHasMoved = false;
  let noAttempts = 0;
  let currentPart = 0;
  let smileIndex = 0;
  let flipIndex = 0;

  function celebrate(count = 7) {
    if (!celebrationLayer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const symbols = ["♡", "♥", "✨", "💕"];
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const el = document.createElement("span");
        el.className = "burst-heart";
        el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        el.style.left = `${8 + Math.random() * 84}%`;
        el.style.fontSize = `${16 + Math.random() * 16}px`;
        el.style.color = i % 2 === 0 ? "#f29ab6" : "#d9a577";
        celebrationLayer.appendChild(el);
        setTimeout(() => el.remove(), 3300);
      }, i * 160);
    }
  }

  function stopTyping() {
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
    isTypingActive = false;
  }

  function showPage(pageName) {
    stopTyping();
    Object.entries(pages).forEach(([name, page]) => {
      if (!page) return;
      const isCurrent = name === pageName;
      page.hidden = !isCurrent;
      page.style.display = isCurrent ? "block" : "none";
      page.classList.toggle("active", isCurrent);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (pageName === "forgiveness" && noButtonHasMoved) requestAnimationFrame(moveNoButton);
  }

  function startBackgroundSongSoftly() {
    if (!backgroundSong) return;
    backgroundSong.volume = 0.45;
    backgroundSong.play?.().catch(() => {});
  }

  function moveNoButton(event) {
    if (event) event.preventDefault();
    if (pages.forgiveness?.hidden || !forgivenessButtons || !noForgiveButton || !forgiveButton) return;
    noAttempts += 1;
    if (forgivenessNote && noAttempts >= 2) {
      forgivenessNote.textContent = "مفيش ضغط عليكي خالص… بس كمّلي للأخير وبعدين قولي اللي في قلبك.";
    }
    const margin = 12;
    const width = noForgiveButton.offsetWidth;
    const height = noForgiveButton.offsetHeight;
    noForgiveButton.classList.add("is-roaming");
    noButtonHasMoved = true;
    const yesRect = forgiveButton.getBoundingClientRect();
    let newX = margin;
    let newY = margin;
    for (let i = 0; i < 150; i++) {
      newX = margin + Math.random() * Math.max(0, window.innerWidth - width - margin * 2);
      newY = margin + Math.random() * Math.max(0, window.innerHeight - height - margin * 2);
      const overlaps = newX < yesRect.right + 24 && newX + width > yesRect.left - 24 && newY < yesRect.bottom + 24 && newY + height > yesRect.top - 24;
      if (!overlaps) break;
    }
    noForgiveButton.style.left = `${Math.max(margin, Math.min(newX, window.innerWidth - width - margin))}px`;
    noForgiveButton.style.top = `${Math.max(margin, Math.min(newY, window.innerHeight - height - margin))}px`;
  }

  function renderSmileMoment() {
    const item = SMILE_MOMENTS[smileIndex];
    if (!item || !smileQuestion || !smileAnswer || !smileCounter) return;
    smileCounter.textContent = `${smileIndex + 1} / ${SMILE_MOMENTS.length}`;
    smileQuestion.textContent = item.q;
    smileAnswer.textContent = item.a;
    smileAnswer.hidden = true;
    if (revealSmileBtn) revealSmileBtn.hidden = false;
    if (nextSmileBtn) nextSmileBtn.hidden = true;
  }

  function renderFlipCard() {
    const item = FLIP_CONFESSIONS[flipIndex];
    if (!item || !flipBadge || !flipFrontText || !flipBackText) return;
    flipCard?.classList.remove("flipped");
    flipBadge.textContent = `${flipIndex + 1} / ${FLIP_CONFESSIONS.length}`;
    flipFrontText.textContent = item.front;
    flipBackText.textContent = item.back;
  }

  function renderLetterPart(instant = false) {
    const part = LETTER_PARTS[currentPart];
    if (!part || !letterHeading || !partCounter || !letterText || !letterProgress || !continueButton) return;

    stopTyping();
    letterHeading.textContent = part.title;
    partCounter.textContent = `الجزء ${currentPart + 1} من ${LETTER_PARTS.length}`;
    letterProgress.style.width = `${((currentPart + 1) / LETTER_PARTS.length) * 100}%`;
    if (prevPartButton) prevPartButton.disabled = currentPart === 0;
    continueButton.textContent = currentPart === LETTER_PARTS.length - 1 ? "كمّلي للنهاية" : "الجزء اللي بعده";

    letterText.replaceChildren();
    const paragraphsEl = part.paragraphs.map((txt) => {
      const p = document.createElement("p");
      letterText.appendChild(p);
      return { p, txt };
    });

    if (instant) {
      paragraphsEl.forEach(({ p, txt }) => { p.textContent = txt; });
      if (skipTypingButton) skipTypingButton.disabled = true;
      return;
    }

    if (skipTypingButton) skipTypingButton.disabled = false;
    isTypingActive = true;
    let pIndex = 0;
    let cIndex = 0;

    function step() {
      if (!isTypingActive) return;
      if (pIndex >= paragraphsEl.length) {
        isTypingActive = false;
        if (skipTypingButton) skipTypingButton.disabled = true;
        return;
      }
      const current = paragraphsEl[pIndex];
      current.p.textContent = current.txt.slice(0, cIndex + 1);
      cIndex += 1;
      if (cIndex >= current.txt.length) {
        pIndex += 1;
        cIndex = 0;
        typingTimer = setTimeout(step, 140);
      } else {
        typingTimer = setTimeout(step, TYPE_SPEED_MS);
      }
    }
    step();
  }

  passwordForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if ((passwordInput?.value || "").trim() === PASSWORD) {
      if (passwordError) passwordError.hidden = true;
      if (passwordInput) passwordInput.value = "";
      if (passwordHint) passwordHint.hidden = true;
      hintToggle?.setAttribute("aria-expanded", "false");
      startBackgroundSongSoftly();
      celebrate(6);
      showPage("forgiveness");
      return;
    }
    if (passwordError) passwordError.hidden = false;
    passwordInput?.focus();
  });

  hintToggle?.addEventListener("click", () => {
    if (!passwordHint) return;
    const shouldShow = passwordHint.hidden;
    passwordHint.hidden = !shouldShow;
    hintToggle.setAttribute("aria-expanded", String(shouldShow));
    hintToggle.textContent = shouldShow ? "إخفاء التلميح" : "نسيت كلمة السر؟";
  });

  forgiveButton?.addEventListener("click", () => {
    if (videoRevealBox) videoRevealBox.hidden = true;
    if (videoGate) videoGate.hidden = false;
    personalVideo?.pause?.();
    celebrate(6);
    showPage("video");
  });

  revealVideoButton?.addEventListener("click", () => {
    if (videoGate) videoGate.hidden = true;
    if (videoRevealBox) videoRevealBox.hidden = false;
    if (backgroundSong && !backgroundSong.paused) backgroundSong.volume = 0.12;
    personalVideo?.play?.().catch(() => {});
  });

  noForgiveButton?.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") moveNoButton(e); });
  noForgiveButton?.addEventListener("pointerdown", moveNoButton);
  noForgiveButton?.addEventListener("click", moveNoButton);
  window.addEventListener("resize", () => { if (noButtonHasMoved && !pages.forgiveness?.hidden) moveNoButton(); });

  videoContinueButton?.addEventListener("click", () => {
    personalVideo?.pause?.();
    if (backgroundSong && !backgroundSong.paused) backgroundSong.volume = 0.45;
    smileIndex = 0;
    renderSmileMoment();
    showPage("smile");
  });

  revealSmileBtn?.addEventListener("click", () => {
    if (smileAnswer) smileAnswer.hidden = false;
    if (revealSmileBtn) revealSmileBtn.hidden = true;
    if (nextSmileBtn) nextSmileBtn.hidden = false;
    celebrate(4);
  });

  nextSmileBtn?.addEventListener("click", () => {
    smileIndex = (smileIndex + 1) % SMILE_MOMENTS.length;
    renderSmileMoment();
  });

  toEnvelopeBtn?.addEventListener("click", () => showPage("envelope"));
  openEnvelopeButton?.addEventListener("click", () => { currentPart = 0; showPage("letter"); renderLetterPart(false); });

  letterCard?.addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    if (isTypingActive) renderLetterPart(true);
  });

  prevPartButton?.addEventListener("click", () => {
    if (currentPart > 0) {
      currentPart -= 1;
      renderLetterPart(false);
      letterHeading?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  skipTypingButton?.addEventListener("click", () => renderLetterPart(true));

  continueButton?.addEventListener("click", () => {
    if (currentPart < LETTER_PARTS.length - 1) {
      currentPart += 1;
      renderLetterPart(false);
      letterHeading?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    renderFlipCard();
    showPage("memories");
  });

  document.querySelectorAll(".memory-item").forEach((item) => {
    const toggle = () => {
      const extra = item.querySelector(".memory-extra");
      if (!extra) return;
      const isOpen = !extra.hidden;
      extra.hidden = isOpen;
      item.classList.toggle("open", !isOpen);
      item.setAttribute("aria-expanded", String(!isOpen));
    };
    item.addEventListener("click", toggle);
    item.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
  });

  flipCard?.addEventListener("click", () => flipCard.classList.toggle("flipped"));
  flipCard?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flipCard.classList.toggle("flipped"); }
  });
  prevFlipBtn?.addEventListener("click", () => {
    flipIndex = (flipIndex - 1 + FLIP_CONFESSIONS.length) % FLIP_CONFESSIONS.length;
    renderFlipCard();
  });
  nextFlipBtn?.addEventListener("click", () => {
    flipIndex = (flipIndex + 1) % FLIP_CONFESSIONS.length;
    renderFlipCard();
  });

  memoriesContinueButton?.addEventListener("click", () => {
    celebrate(10);
    showPage("song");
  });

  copyReplyButton?.addEventListener("click", async () => {
    const text = (replyInput?.value || "").trim();
    if (!text || !replyStatus) return;
    replyStatus.hidden = false;
    try { await navigator.clipboard.writeText(text); replyStatus.textContent = "تم نسخ الكلمة."; }
    catch { replyStatus.textContent = "تعذر النسخ تلقائيًا، انسخيها يدويًا."; }
  });

  sendReplyButton?.addEventListener("click", () => {
    const text = (replyInput?.value || "").trim();
    if (!text) { if (replyStatus) { replyStatus.hidden = false; replyStatus.textContent = "اكتبي كلمة الأول لو حابة تبعتيها."; } return; }
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`♡ رد من رسالة الاعتذار:\n${text}`)}`, "_blank", "noopener");
  });

  replayButton?.addEventListener("click", () => {
    backgroundSong?.pause?.();
    try { if (backgroundSong) backgroundSong.currentTime = 0; } catch {}
    personalVideo?.pause?.();
    if (videoRevealBox) videoRevealBox.hidden = true;
    if (videoGate) videoGate.hidden = false;
    currentPart = 0;
    showPage("letter");
    renderLetterPart(false);
  });

  renderSmileMoment();
  renderFlipCard();
  showPage("password");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApologySite);
} else {
  initApologySite();
}