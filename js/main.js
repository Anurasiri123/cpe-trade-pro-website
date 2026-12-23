﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿/* ============================================================
   CPE Trade Pro — Landing site scripts
   ============================================================ */

/* ------------------------------------------------------------
   Windows, macOS and iOS ship v6.6.1; the Android APK ships v6.7.7.
   6.7.7 locks profit in dollars and stops band-chasing. A Futures winner locks
   break-even once it is up 1%, then ratchets its stop up in 0.5 USDT rungs
   (break-even → +0.5 → +1.0 → +1.5 …) and never gives a locked rung back, so a
   green trade can no longer turn red. A FAST MOVE at a Bollinger band now needs
   a real RSI-50 cross and at least two confirms instead of a mandatory volume
   surge, so it no longer buys the upper band or sells the lower band on the
   touch alone, and the Fibonacci 61.8% golden-ratio level is a partial
   take-profit rung of its own.
   6.7.5 makes the phone build honest about direction and about risk. Spot trades
   now follow the day chart: a buy needs 15m, 30m, 1H and 4H all reading up plus
   a 1D uptrend, the entry is taken at or near the 1D lower Bollinger band, TP1
   is the 1D mid band and TP2 the 1D upper band, buyers have to actually show up
   (SMC bullish bias, a golden cross or a confirmed 15m/30m trend, a volume burst
   and a green candle), and at most 10 Spot entries are taken per UTC day; once
   TP2 is passed a 1D turn down closes the trade. Futures keeps the 30m + 1H
   direction read, and every early exit — a 1H reversal, a failed support or
   resistance hold, a wrong entry, a 1D turn — only banks a real profit of at
   least 0.3% and never closes a red trade. An opt-in Pyramid-on-profit switch
   (off by default, Futures only) adds one same-side order to a winner that is
   already up 0.5%, sized 10x the parent's order by default and sharing the
   parent's locked stop so a reversal closes both at the same price.
   6.7.4 closed the last gaps on the phone build. A FAST MOVE signal needed a
   real location behind it — a valid support/resistance level or a Bollinger
   band — before it can be graded STRONG or auto-traded, so a fast spike with no
   level under it is held back. The Android bundle now also ships the
   multi-timeframe trend-line and support/resistance overlays, Setup Watch and
   the journal / hour-of-day edge models the desktop build already has, so every
   readout on the phone matches the desktop.
   6.7.3 trusts the confirmation gate and lets winners run. Every higher-timeframe
   confirmation reading down now hard-blocks a long (no buying into a falling
   market), and the FAST MOVE path is put through the same 15m/30m + BTC gate — a
   coin whose own confirmations agree may still trade when it decouples from BTC.
   On the profit side the pre-target TP1-fade close and the peak-giveback close
   are loosened so a winning trade runs to its target instead of being banked on a
   normal wobble, while the stop still locks the profit when the market truly
   turns. The app now asks for the battery-optimization exemption on first launch
   and re-arms the background engine on resume, so auto-trade keeps running with
   the phone locked or the screen off.
   6.7.2 fixed stuck "exchange fill pending" limit orders: a limit entry is only
   placed within 5% of the live price, a resting limit that drifts past it (or
   waits 12 h unfilled) is auto-cancelled, and each pending row now has its own
   Cancel button. 6.7.1 keeps the engine alive with the phone screen off: a
   foreground service plus a partial wake lock stop Android from freezing the
   WebView, so signals and auto-trade keep running while the display is off /
   locked. 6.7.0 ended the "App isn't responding" dialog for good: on the phone
   the paper signal book is stored through localStorage, and rewriting the
   multi-MB book froze the WebView UI thread — the mobile book is now capped
   small, open rows are capped too, and the temp-file + rename write is skipped
   (one synchronous write instead of two). 6.7.0 also carries 6.6.11's safety
   work: a SELL into extreme fear (Fear & Greed ≤ 15) or against an up
   higher-timeframe is hard-blocked (late-short risk), and a winning close is
   never taken below its round-trip fees. 6.6.10 fixed the buy/sell direction
   engine, and the daily loss cap ($2.50 by default) plus a 0.50 USDT per-trade
   cap remain — only a HIGHER STRONG "sure" signal can still trade once the cap
   is hit. TP-ladder profit protection, hour-of-day volatility filter and
   breakeven stop lock are included on every build.
   ------------------------------------------------------------ */
const DOWNLOADS = {
  windows:  "https://github.com/Anurasiri123/cpe-trade-pro-website/releases/download/v6.6.1/CPE-Trade-Pro-Setup-6.6.1.exe",
  macX64:   "https://github.com/Anurasiri123/cpe-trade-pro-website/releases/download/v6.6.1/CPE-Trade-Pro-6.6.1-x64.dmg",
  macArm:   "https://github.com/Anurasiri123/cpe-trade-pro-website/releases/download/v6.6.1/CPE-Trade-Pro-6.6.1-arm64.dmg",
  android:  "https://github.com/Anurasiri123/cpe-trade-pro-website/releases/download/v6.7.7/CPE-Trade-Pro-6.7.7.apk",
  ios:      "https://github.com/Anurasiri123/cpe-trade-pro-website/releases/download/v6.6.1/CPE-Trade-Pro-6.6.1-unsigned.ipa"
};

/* ------------------------------------------------------------
   Seasonal pricing (recurs every year automatically)
   - Regular:  1 Month = $20, Lifetime = $999
   - Sale months (January, April, December):
       1 Month first-month discount => $10, Lifetime = $750
   - Black Friday (4th Friday of November):
       1 Month first month FREE, Lifetime = $750
   ------------------------------------------------------------ */
const PRICING = {
  regular: { month1: 20, lifetime: 999, month1Note: "1 month · All markets", lifetimeNote: "Lifetime · Everything" },
  sale:    { month1: 10, lifetime: 750, month1Note: "1 month · First-month sale", lifetimeNote: "Lifetime · Seasonal price" },
  black:   { month1: 0,  lifetime: 750, month1Note: "1 month · First month FREE", lifetimeNote: "Lifetime · Black Friday price" }
};

function getSaleMode(){
  const now = new Date();
  const m = now.getMonth(); // 0=Jan ... 11=Dec
  // Black Friday: 4th Friday of November
  if(m === 10){
    const first = new Date(now.getFullYear(), 10, 1);
    const firstFri = first.getDate() + ((5 - first.getDay() + 7) % 7);
    const bf = new Date(now.getFullYear(), 10, firstFri + 21);
    const bfEnd = new Date(now.getFullYear(), 10, bf.getDate() + 4); // Mon after BF
    if(now >= bf && now <= bfEnd) return "black";
  }
  // Sale months: January (0), April (3), December (11)
  if(m === 0 || m === 3 || m === 11) return "sale";
  return "regular";
}

function applySeasonalPricing(){
  const mode = getSaleMode();
  const p = PRICING[mode];
  document.querySelectorAll("[data-plan]").forEach(card => {
    const plan = card.dataset.plan;
    const amt = card.querySelector(".price .amt");
    const sub = card.querySelector(".price-sub");
    const oldEl = card.querySelector(".price-old");
    const newEl = card.querySelector(".price-new");
    if(!amt) return;
    if(plan === "trial") return;
    if(plan === "month1"){
      amt.textContent = p.month1;
      if(sub) sub.textContent = p.month1Note;
      // Discount display: in sale/black mode, strike $20 and show discounted price
      if(mode === "regular"){
        if(oldEl) oldEl.style.display = "none";
        if(newEl) newEl.style.display = "none";
      } else {
        if(oldEl){ oldEl.textContent = "20"; oldEl.style.display = "inline"; }
        if(newEl){
          newEl.textContent = p.month1 === 0 ? "FREE" : `$${p.month1}`;
          newEl.style.display = "inline";
        }
        amt.style.opacity = "0"; // hide the plain amount, show struck + new
      }
      const btn = card.querySelector("a.btn");
      if(btn){
        const label = p.month1 === 0 ? "Get 1 Month (1st month FREE)" : `Get 1 Month — $${p.month1}`;
        btn.textContent = label;
        btn.href = `https://wa.me/94774940944?text=Hi%2C%20I%20want%20the%201%20Month%20package%20(${encodeURIComponent(p.month1 === 0 ? "first month FREE" : p.month1 + " USDT")})`;
      }
    } else if(plan === "lifetime"){
      amt.textContent = p.lifetime;
      if(sub) sub.textContent = p.lifetimeNote;
      if(mode === "regular"){
        if(oldEl) oldEl.style.display = "none";
        if(newEl) newEl.style.display = "none";
      } else {
        if(oldEl){ oldEl.textContent = "999"; oldEl.style.display = "inline"; }
        if(newEl){ newEl.textContent = `$${p.lifetime}`; newEl.style.display = "inline"; }
        amt.style.opacity = "0";
      }
      const btn = card.querySelector("a.btn");
      if(btn){
        btn.textContent = `Get Lifetime — $${p.lifetime}`;
        btn.href = `https://wa.me/94774940944?text=Hi%2C%20I%20want%20the%20Lifetime%20package%20(${p.lifetime}%20USD)`;
      }
    }
  });
  // Sale badge
  const badge = document.getElementById("saleBadge");
  if(badge){
    if(mode === "regular"){ badge.style.display = "none"; }
    else {
      badge.style.display = "inline-block";
      badge.textContent = mode === "black" ? "🎉 Black Friday — First month FREE" : "🎉 Seasonal Sale — First month $10 USDT";
    }
  }
}

/* ------------------------------------------------------------
   Testimonials — add REAL customer quotes only.
   Each item: { quote, name, role, avatar }
   Leave the list empty and the section stays hidden.
   ------------------------------------------------------------ */
const TESTIMONIALS = [
  // { quote: "…", name: "Real Name", role: "Crypto trader", avatar: "" }
];

/* ------------------------------------------------------------
   Apply download URLs to the cards
   ------------------------------------------------------------ */
function setDownloads(){
  document.querySelectorAll("[data-dl]").forEach(el => {
    const url = DOWNLOADS[el.dataset.dl];
    if(!url) return;
    el.href = url;
    el.setAttribute("download","");
  });
}

/* ------------------------------------------------------------
   Detect visitor OS & highlight the matching download card
   ------------------------------------------------------------ */
function detectOS(){
  const ua = navigator.userAgent || "";
  const p  = navigator.platform || "";
  let os = "windows", label = "Windows";
  if(/Mac|iPad|iPhone|iPod/i.test(ua) || /Mac/i.test(p)){
    os = "mac";
    // Apple Silicon vs Intel
    if(/Mac OS X 10_1[5-9]|Mac OS X 1[1-9]/i.test(ua) && /Apple/i.test(ua)){
      os = "macarm";
    }
    label = "macOS";
  } else if(/Android/i.test(ua)){
    os = "android"; label = "Android";
  } else if(/Win/i.test(ua) || /Win/i.test(p)){
    os = "windows"; label = "Windows";
  }
  // hero button now opens the modal with all platforms,
  // but we still show the detected OS as a hint in the sub-label
  const nameEl = document.getElementById("heroOsName");
  if(nameEl) nameEl.textContent = label;

  // highlight the matching card in the Download section
  const targets = {
    windows: "dlWin",
    mac:     "dlMacX64",
    macarm:  "dlMacArm",
    android: "dlAnd"
  };
  const cardId = targets[os];
  if(cardId){
    const card = document.getElementById(cardId);
    if(card) card.classList.add("recommended");
  }
}

/* ------------------------------------------------------------
   Mobile nav toggle
   ------------------------------------------------------------ */
function initNav(){
  const toggle = document.getElementById("navToggle");
  const links  = document.getElementById("navLinks");
  if(!toggle || !links) return;
  toggle.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => links.classList.remove("open"))
  );
}

/* ------------------------------------------------------------
   Screenshot lightbox
   ------------------------------------------------------------ */
function initLightbox(){
  const lb   = document.getElementById("lightbox");
  const img  = document.getElementById("lbImg");
  const cap  = document.getElementById("lbCap");
  const close= document.getElementById("lbClose");
  if(!lb) return;
  document.querySelectorAll(".slide").forEach(s => {
    s.addEventListener("click", () => {
      img.src = s.dataset.img;
      img.alt = s.querySelector("img")?.alt || "";
      cap.textContent = s.dataset.cap || "";
      lb.classList.add("open");
    });
  });
  const hide = () => lb.classList.remove("open");
  close.addEventListener("click", hide);
  lb.addEventListener("click", e => { if(e.target === lb) hide(); });
  document.addEventListener("keydown", e => { if(e.key === "Escape") hide(); });
}

/* ------------------------------------------------------------
   Screenshot slider — slow auto-rotate (5s), fade transition
   ------------------------------------------------------------ */
function initSlider(){
  const slider = document.getElementById("shotSlider");
  if(!slider) return;
  const slides = slider.querySelectorAll(".slide");
  const dots   = slider.querySelectorAll(".dot");
  const prev   = slider.querySelector(".prev");
  const next   = slider.querySelector(".next");
  if(!slides.length) return;

  let cur = 0;
  let timer = null;
  const INTERVAL = 5000; // 5 seconds per slide

  function go(i){
    slides[cur].classList.remove("active");
    dots[cur]?.classList.remove("active");
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add("active");
    dots[cur]?.classList.add("active");
  }
  function start(){ stop(); timer = setInterval(() => go(cur + 1), INTERVAL); }
  function stop(){ if(timer){ clearInterval(timer); timer = null; } }

  prev?.addEventListener("click", () => { go(cur - 1); start(); });
  next?.addEventListener("click", () => { go(cur + 1); start(); });
  dots.forEach(d => d.addEventListener("click", () => {
    go(parseInt(d.dataset.i, 10)); start();
  }));

  // pause on hover
  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", start);

  // keyboard arrows when slider in view
  document.addEventListener("keydown", e => {
    if(!slider.matches(":hover")) return;
    if(e.key === "ArrowLeft"){ go(cur - 1); start(); }
    if(e.key === "ArrowRight"){ go(cur + 1); start(); }
  });

  start();
}

/* ------------------------------------------------------------
   FAQ: only one open at a time
   ------------------------------------------------------------ */
function initFAQ(){
  const items = document.querySelectorAll(".faq-item");
  items.forEach(it => it.addEventListener("toggle", () => {
    if(it.open) items.forEach(o => { if(o !== it) o.open = false; });
  }));
}

/* ------------------------------------------------------------
   Year in footer
   ------------------------------------------------------------ */
function setYear(){
  const y = document.getElementById("year");
  if(y) y.textContent = new Date().getFullYear();
}

/* ------------------------------------------------------------
   Reveal-on-scroll animation
   ------------------------------------------------------------ */
function initReveal(){
  const els = document.querySelectorAll(".card, .market-card, .price-card, .dl-card, .faq-item");
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if(en.isIntersecting){
        en.target.style.opacity = 1;
        en.target.style.transform = "translateY(0)";
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.08 });
  els.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = "translateY(14px)";
    el.style.transition = "opacity .35s ease, transform .35s ease";
    io.observe(el);
  });
}

/* ------------------------------------------------------------
   Download modal — opens on any "Download" button
   ------------------------------------------------------------ */
function initModal(){
  const modal = document.getElementById("dlModal");
  if(!modal) return;
  // map modal cards to download URLs
  const mdlMap = {
    mdlWin: DOWNLOADS.windows,
    mdlMacX64: DOWNLOADS.macX64,
    mdlMacArm: DOWNLOADS.macArm,
    mdlAnd: DOWNLOADS.android,
    mdlIos: DOWNLOADS.ios
  };
  for(const id in mdlMap){
    const el = document.getElementById(id);
    if(!el) continue;
    el.href = mdlMap[id];
    el.setAttribute("download","");
    // warn if URL not set
    if(mdlMap[id].indexOf("releases/download/") === -1){
      el.addEventListener("click", function(e){
        e.preventDefault();
        alert("Download link not set yet. Please upload the installer to a GitHub Release first.");
      });
    }
  }
  // open triggers
  document.querySelectorAll(".dl-trigger").forEach(btn => {
    btn.addEventListener("click", e => {
      // if it's a normal download link in the download section, don't hijack
      if(btn.closest("#download")) return;
      e.preventDefault();
      modal.classList.add("open");
    });
  });
  // close
  modal.querySelectorAll("[data-close]").forEach(el =>
    el.addEventListener("click", () => modal.classList.remove("open"))
  );
  document.addEventListener("keydown", e => { if(e.key === "Escape") modal.classList.remove("open"); });
}

/* ------------------------------------------------------------
   Animated counters in hero stats
   ------------------------------------------------------------ */
function initCounters(){
  const nums = document.querySelectorAll(".stat-num[data-count]");
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if(!en.isIntersecting) return;
      const el = en.target;
      const target = parseInt(el.dataset.count, 10) || 0;
      let cur = 0;
      const step = Math.max(1, Math.ceil(target / 40));
      const t = setInterval(() => {
        cur += step;
        if(cur >= target){ cur = target; clearInterval(t); }
        el.textContent = cur;
      }, 30);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  nums.forEach(n => io.observe(n));
}

/* ------------------------------------------------------------
   $10 paper-trade example — mirrors the app's signal-history fee model
   ------------------------------------------------------------ */
function initPaperCalculator(){
  const form = document.getElementById("paperCalc");
  if(!form) return;
  const fields = ["paperSide","paperMarket","paperEntry","paperExit","paperSymbol"]
    .map(id => document.getElementById(id));
  const fees = { SPOT: 0.20, FUTURES: 0.08, FOREX: 0.03 };
  const byId = id => document.getElementById(id);
  const signed = (value, digits, suffix = "") =>
    `${value >= 0 ? "+" : "−"}${Math.abs(value).toFixed(digits)}${suffix}`;

  function calculate(event){
    event?.preventDefault();
    const side = byId("paperSide").value;
    const market = byId("paperMarket").value;
    const entry = Number(byId("paperEntry").value);
    const exit = Number(byId("paperExit").value);
    const error = byId("paperError");
    const result = byId("paperResult");
    if(!(entry > 0) || !(exit > 0) || !Number.isFinite(entry) || !Number.isFinite(exit)){
      error.hidden = false;
      result.hidden = true;
      return;
    }

    error.hidden = true;
    result.hidden = false;
    const direction = side === "SELL" ? -1 : 1;
    const grossPct = direction * ((exit - entry) / entry) * 100;
    const feePct = fees[market] || 0;
    const netPct = grossPct - feePct;
    const stakeUsd = 10;
    const feeUsd = stakeUsd * feePct / 100;
    const pnlUsd = stakeUsd * netPct / 100;
    const symbol = byId("paperSymbol").value.trim().toUpperCase() || "Example";

    byId("paperPnl").textContent = `${pnlUsd >= 0 ? "+" : "−"}$${Math.abs(pnlUsd).toFixed(2)}`;
    byId("paperGross").textContent = signed(grossPct, 2, "%");
    byId("paperFee").textContent = `$${feeUsd.toFixed(3)}`;
    byId("paperNetPct").textContent = signed(netPct, 2, "%");
    const spotShortNote = market === "SPOT" && side === "SELL"
      ? " · Spot is long-only; short math only"
      : "";
    byId("paperResultNote").textContent =
      `${symbol} · ${side} · hypothetical prices · $10 fixed stake${spotShortNote}`;
    result.classList.toggle("is-negative", pnlUsd < 0);
  }

  form.addEventListener("submit", calculate);
  fields.forEach(field => field.addEventListener("input", calculate));
  fields.forEach(field => field.addEventListener("change", calculate));
  calculate();
}

/* ------------------------------------------------------------
   Per-platform install guide popups.
   Each platform shows its own first-launch security warning steps.
   ------------------------------------------------------------ */
const INSTALL_GUIDES = {
  windows: {
    title: "Install on Windows",
    intro: "Run the installer, then allow the security warning that Windows shows for unsigned apps.",
    warn: "You may see “Windows protected your PC” (SmartScreen). Click More info → Run anyway — the installer is simply not code-signed.",
    steps: [
      "Download and run <strong>CPE-Trade-Pro-Setup-6.6.1.exe</strong>.",
      "On the SmartScreen popup click <strong>More info</strong> → <strong>Run anyway</strong>.",
      "Approve the <strong>User Account Control</strong> prompt (<strong>Yes</strong>).",
      "If antivirus blocks it, choose <strong>Allow / Keep</strong> and run the installer again.",
      "Finish the setup and open CPE Trade Pro from the desktop shortcut."
    ],
    file: "CPE-Trade-Pro-Setup-6.6.1.exe"
  },
  macX64: {
    title: "Install on macOS (Intel)",
    intro: "Drag the app into Applications, then open it past Gatekeeper on first launch.",
    warn: "macOS says the app “cannot be opened because the developer cannot be verified”. This is normal for an unsigned build.",
    steps: [
      "Open the downloaded <strong>.dmg</strong>.",
      "Drag <strong>CPE Trade Pro</strong> into the <strong>Applications</strong> folder.",
      "<strong>Right-click (Control-click)</strong> the app → <strong>Open</strong> → <strong>Open</strong> again.",
      "Or use <strong>System Settings → Privacy &amp; Security → Open Anyway</strong>."
    ],
    file: "CPE-Trade-Pro-6.6.1-x64.dmg"
  },
  macArm: {
    title: "Install on macOS (Apple Silicon)",
    intro: "Drag the app into Applications, then open it past Gatekeeper on first launch.",
    warn: "macOS says the app “cannot be opened because the developer cannot be verified”. This is normal for an unsigned build.",
    steps: [
      "Open the downloaded <strong>.dmg</strong>.",
      "Drag <strong>CPE Trade Pro</strong> into the <strong>Applications</strong> folder.",
      "<strong>Right-click (Control-click)</strong> the app → <strong>Open</strong> → <strong>Open</strong> again.",
      "Or use <strong>System Settings → Privacy &amp; Security → Open Anyway</strong>."
    ],
    file: "CPE-Trade-Pro-6.6.1-arm64.dmg"
  },
  android: {
    title: "Install on Android",
    intro: "The APK is installed outside the Play Store, so Android asks you to allow installs from this source.",
    warn: "Android shows an “unknown apps” or Play Protect warning for any APK installed from a browser. Allow this source, then install.",
    steps: [
      "Download the <strong>.apk</strong>. If Chrome warns it may harm your device, tap <strong>Download anyway</strong>.",
      "Open the file and enable <strong>Allow from this source</strong> for your browser or Files app.",
      "If <strong>Play Protect</strong> says the app is unsafe, tap <strong>More details → Install anyway</strong>.",
      "Tap <strong>Install</strong>, then <strong>Open</strong>."
    ],
    file: "CPE-Trade-Pro-6.7.7.apk"
  },
  ios: {
    title: "Install on iPhone / iOS",
    intro: "iPhone installs of an unsigned IPA require Sideloadly and your Apple ID.",
    warn: "A free Apple ID signature expires after 7 days. Re-sign with Sideloadly to keep using the app.",
    steps: [
      "Install <strong>Sideloadly</strong> on a Windows PC or Mac.",
      "Connect your iPhone by USB and tap <strong>Trust</strong> on the phone.",
      "Drag the <strong>.ipa</strong> into Sideloadly, enter your Apple ID and click <strong>Start</strong>.",
      "On the iPhone open <strong>Settings → General → VPN &amp; Device Management</strong> and trust the developer profile.",
      "Re-sign every <strong>7 days</strong> with a free Apple ID."
    ],
    file: "CPE-Trade-Pro-6.6.1-unsigned.ipa"
  }
};

function initInstallGuides(){
  const modal = document.getElementById("guideModal");
  if(!modal) return;
  const titleEl = document.getElementById("guideTitle");
  const introEl = document.getElementById("guideIntro");
  const warnEl  = document.getElementById("guideWarn");
  const stepsEl = document.getElementById("guideSteps");
  const dlEl    = document.getElementById("guideDownload");

  function open(key){
    const g = INSTALL_GUIDES[key];
    if(!g) return;
    titleEl.textContent = g.title;
    introEl.textContent = g.intro;
    warnEl.innerHTML = g.warn;
    warnEl.classList.toggle("show", !!g.warn);
    stepsEl.innerHTML = g.steps.map(s => `<li>${s}</li>`).join("");
    dlEl.href = DOWNLOADS[key] || "#";
    dlEl.textContent = g.file ? `Download ${g.file}` : "Download now";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden","false");
  }
  function close(){
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden","true");
  }

  document.querySelectorAll("[data-guide-open]").forEach(btn =>
    btn.addEventListener("click", () => open(btn.dataset.guideOpen))
  );
  modal.querySelectorAll("[data-guide-close]").forEach(el =>
    el.addEventListener("click", close)
  );
  document.addEventListener("keydown", e => { if(e.key === "Escape") close(); });

  const iosLink = document.getElementById("iosGuideLink");
  if(iosLink){
    iosLink.addEventListener("click", e => { e.preventDefault(); open("ios"); });
  }
}

/* ------------------------------------------------------------
   Testimonials — rendered only from real customer quotes
   ------------------------------------------------------------ */
function initTestimonials(){
  const section = document.getElementById("testimonials");
  const grid = document.getElementById("testimonialGrid");
  if(!section || !grid) return;
  if(!Array.isArray(TESTIMONIALS) || TESTIMONIALS.length === 0) return;

  section.hidden = false;
  grid.innerHTML = TESTIMONIALS.map(t => {
    const name = (t.name || "").trim();
    const initial = name ? name.charAt(0).toUpperCase() : "•";
    const avatar = t.avatar
      ? `<img class="t-avatar" src="${t.avatar}" alt="${name}" loading="lazy" />`
      : `<span class="t-avatar">${initial}</span>`;
    return `<figure class="t-card">${avatar}
      <blockquote>${t.quote || ""}</blockquote>
      <figcaption><strong>${name}</strong><span>${t.role || ""}</span></figcaption>
    </figure>`;
  }).join("");
}

/* ------------------------------------------------------------
   Conversion tracking — pushes events to the GTM / GA4 dataLayer.
   Events: whatsapp_click · email_click · download_click · download_open
   ------------------------------------------------------------ */
function track(event, params){
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(Object.assign({ event }, params || {}));
}

function initTracking(){
  document.addEventListener("click", (e) => {
    const el = e.target.closest("a, button");
    if(!el) return;
    const href = el.getAttribute("href") || "";
    const text = (el.textContent || "").trim().slice(0, 80);

    if(el.classList.contains("whats-float") || el.classList.contains("btn-whats") || /wa\.me|whatsapp/i.test(href)){
      track("whatsapp_click", { link_text: text, link_url: href || "https://wa.me/94774940944" });
      return;
    }
    if(/^mailto:/i.test(href)){
      track("email_click", { link_text: text, link_url: href });
      return;
    }
    if(el.hasAttribute("data-dl") || el.classList.contains("dl-modal-card")){
      const platform = el.getAttribute("data-dl") || String(el.id || "").replace(/^mdl/, "").toLowerCase() || "unknown";
      track("download_click", { platform, link_url: href });
      return;
    }
    if(el.classList.contains("dl-trigger")){
      track("download_open", { link_text: text });
    }
  }, true);
}

/* ------------------------------------------------------------
   Custom Google Translate switcher.
   Injected just below the sticky header on every page (root
   pages + blog) so the language switcher is easy to find.
   Google's own language list lives inside an iframe, so it can
   NOT be styled/enlarged with CSS — the visible list here is our
   own large dropdown, and picking a language drives Google's
   hidden engine directly.
   ------------------------------------------------------------ */

/* Every language Google Translate offers (code + English name). */
const GT_LANGS = [
  ["af","Afrikaans"],["sq","Albanian"],["am","Amharic"],["ar","Arabic"],["hy","Armenian"],
  ["as","Assamese"],["ay","Aymara"],["az","Azerbaijani"],["bm","Bambara"],["eu","Basque"],
  ["be","Belarusian"],["bn","Bengali"],["bho","Bhojpuri"],["bs","Bosnian"],["bg","Bulgarian"],
  ["ca","Catalan"],["ceb","Cebuano"],["ny","Chichewa"],["zh-CN","Chinese (Simplified)"],
  ["zh-TW","Chinese (Traditional)"],["co","Corsican"],["hr","Croatian"],["cs","Czech"],
  ["da","Danish"],["dv","Dhivehi"],["doi","Dogri"],["nl","Dutch"],["en","English"],
  ["eo","Esperanto"],["et","Estonian"],["ee","Ewe"],["tl","Filipino"],["fi","Finnish"],
  ["fr","French"],["fy","Frisian"],["gl","Galician"],["ka","Georgian"],["de","German"],
  ["el","Greek"],["gn","Guarani"],["gu","Gujarati"],["ht","Haitian Creole"],["ha","Hausa"],
  ["haw","Hawaiian"],["he","Hebrew"],["hi","Hindi"],["hmn","Hmong"],["hu","Hungarian"],
  ["is","Icelandic"],["ig","Igbo"],["ilo","Ilocano"],["id","Indonesian"],["ga","Irish"],
  ["it","Italian"],["ja","Japanese"],["jw","Javanese"],["kn","Kannada"],["kk","Kazakh"],
  ["km","Khmer"],["rw","Kinyarwanda"],["gom","Konkani"],["ko","Korean"],["kri","Krio"],
  ["ku","Kurdish (Kurmanji)"],["ckb","Kurdish (Sorani)"],["ky","Kyrgyz"],["lo","Lao"],
  ["la","Latin"],["lv","Latvian"],["ln","Lingala"],["lt","Lithuanian"],["lg","Luganda"],
  ["lb","Luxembourgish"],["mk","Macedonian"],["mai","Maithili"],["mg","Malagasy"],["ms","Malay"],
  ["ml","Malayalam"],["mt","Maltese"],["mi","Maori"],["mr","Marathi"],
  ["mni-Mtei","Meiteilon (Manipuri)"],["lus","Mizo"],["mn","Mongolian"],["my","Myanmar (Burmese)"],
  ["ne","Nepali"],["no","Norwegian"],["or","Odia (Oriya)"],["om","Oromo"],["ps","Pashto"],
  ["fa","Persian"],["pl","Polish"],["pt","Portuguese"],["pa","Punjabi"],["qu","Quechua"],
  ["ro","Romanian"],["ru","Russian"],["sm","Samoan"],["sa","Sanskrit"],["gd","Scots Gaelic"],
  ["nso","Sepedi"],["sr","Serbian"],["st","Sesotho"],["sn","Shona"],["sd","Sindhi"],
  ["si","Sinhala"],["sk","Slovak"],["sl","Slovenian"],["so","Somali"],["es","Spanish"],
  ["su","Sundanese"],["sw","Swahili"],["sv","Swedish"],["tg","Tajik"],["ta","Tamil"],
  ["tt","Tatar"],["te","Telugu"],["th","Thai"],["ti","Tigrinya"],["ts","Tsonga"],
  ["tr","Turkish"],["tk","Turkmen"],["ak","Twi"],["uk","Ukrainian"],["ur","Urdu"],
  ["ug","Uyghur"],["uz","Uzbek"],["vi","Vietnamese"],["cy","Welsh"],["xh","Xhosa"],
  ["yi","Yiddish"],["yo","Yoruba"],["zu","Zulu"]
];

function googleTranslateElementInit(){
  if(!(window.google && google.translate && google.translate.TranslateElement)) return;
  new google.translate.TranslateElement({
    pageLanguage: "en",
    layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
    autoDisplay: false
  }, "google_translate_element");
}

/* Language Google is currently applying (from the googtrans cookie). */
function currentLangCode(){
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([^;]+)/);
  return m ? decodeURIComponent(m[1]) : "";
}

/* Persist the choice so it survives navigation between pages. */
function writeGoogTrans(code){
  const host = location.hostname;
  const suffixes = ["", "; domain=" + host, "; domain=." + host];
  suffixes.forEach(function(s){
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + s;
  });
  if(code && code !== "en"){
    suffixes.forEach(function(s){
      document.cookie = "googtrans=/en/" + code + "; path=/" + s;
    });
  }
}

function gtLangName(code){
  for(let i = 0; i < GT_LANGS.length; i++){ if(GT_LANGS[i][0] === code) return GT_LANGS[i][1]; }
  return code;
}

/* Reflect the active language on the trigger + highlight the row. */
let renderedLangCode;
function updateLangTrigger(code){
  if(renderedLangCode === code) return;
  renderedLangCode = code;
  const label = document.querySelector("#langTrigger .lang-label");
  if(label) label.textContent = (code && code !== "en") ? gtLangName(code) : "Read in your language";
  document.querySelectorAll(".lang-item").forEach(function(b){
    b.classList.toggle("active", b.getAttribute("data-code") === code);
  });
}

/* The active language can also change from outside our dropdown — the browser's
   own "translate this page" and Google's banner rewrite the page in place.
   Read Google's own <select> when it exists, then fall back to the googtrans
   cookie, and treat the removal of Google's "translated-…" marker on <html> as
   "we are back on the original text" so a stale name never sticks. */
let sawTranslated = false;
function detectActiveLang(){
  const combo = document.querySelector(".goog-te-combo");
  if(combo && typeof combo.value === "string" && combo.value){
    return combo.value === "en" ? "" : combo.value;
  }
  const translated = /(?:^|\s)translated-(?:ltr|rtl)(?:\s|$)/.test(document.documentElement.className || "");
  if(translated) sawTranslated = true;
  if(!translated && sawTranslated) return "";
  return currentLangCode();
}

function syncLangLabel(){ updateLangTrigger(detectActiveLang()); }

function setPrefLang(code){ try { localStorage.setItem("cpe_lang_pref", code || "en"); } catch(e){} }

/* Apply the choice by reloading once with the googtrans cookie set. Google's
   widget is created with InlineLayout.SIMPLE, which replaces the
   .goog-te-combo <select> with its own menu markup, so there is no select to
   drive. With the cookie present Google translates the page on load instead.
   The reload only ever runs from a click and the guard skips a repeat click
   for the language already applied, so it cannot loop. */
function applyLang(code){
  const target = (code && code !== "en") ? code : "";
  setPrefLang(target || "en");
  writeGoogTrans(target);
  updateLangTrigger(target);
  const stamp = (target || "en") + "@" + location.pathname;
  try {
    if(sessionStorage.getItem("cpe_lang_applied") === stamp) return;
    sessionStorage.setItem("cpe_lang_applied", stamp);
  } catch(e){}
  location.reload();
}

function bindLangSwitcher(){
  const trigger = document.getElementById("langTrigger");
  const menu    = document.getElementById("langMenu");
  const search  = document.getElementById("langSearch");
  const list    = document.getElementById("langList");
  if(!trigger || !menu || !list) return;

  function filterList(q){
    const term = q.trim().toLowerCase();
    list.querySelectorAll(".lang-item").forEach(function(btn){
      btn.style.display = (!term || btn.textContent.toLowerCase().indexOf(term) !== -1) ? "" : "none";
    });
  }

  function setOpen(state){
    menu.hidden = !state;
    trigger.setAttribute("aria-expanded", state ? "true" : "false");
    trigger.classList.toggle("open", state);
    if(state){
      if(search){ search.value = ""; filterList(""); }
      setTimeout(function(){ if(search) search.focus(); }, 30);
    }
  }

  trigger.addEventListener("click", function(e){
    e.preventDefault();
    e.stopPropagation();
    setOpen(menu.hidden);
  });
  if(search) search.addEventListener("input", function(){ filterList(search.value); });
  list.addEventListener("click", function(e){
    const btn = e.target.closest(".lang-item");
    if(!btn) return;
    applyLang(btn.getAttribute("data-code"));
    setOpen(false);
  });
  document.addEventListener("click", function(e){
    if(menu.hidden) return;
    if(!menu.contains(e.target) && !trigger.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape" && !menu.hidden) setOpen(false);
  });
}

function initTranslate(){
  if(document.getElementById("langTrigger")) return;
  const header = document.getElementById("nav");
  if(!header) return;

  const langItems = GT_LANGS.map(function(l){
    return '<button type="button" class="lang-item" role="option" data-code="' + l[0] + '">' +
             '<span class="lang-name">' + l[1] + '</span>' +
             '<span class="lang-code">' + l[0] + '</span>' +
           '</button>';
  }).join("");

  const bar = document.createElement("div");
  bar.className = "lang-bar";
  bar.innerHTML =
    '<div class="container">' +
      '<div class="tick-strip notranslate" id="tickGainers" translate="no" aria-label="Top gaining coins"></div>' +
      '<div class="custom-translate-wrapper notranslate" translate="no">' +
        '<button class="lang-trigger" id="langTrigger" type="button" aria-haspopup="true" aria-expanded="false">' +
          '<span class="translate-icon" aria-hidden="true">🌐</span>' +
          '<span class="lang-label">Read in your language</span>' +
          '<span class="lang-caret" aria-hidden="true">▾</span>' +
        '</button>' +
        '<div class="lang-menu" id="langMenu" role="listbox" aria-label="Choose a language" hidden>' +
          '<div class="lang-search-wrap">' +
            '<input type="search" id="langSearch" class="lang-search" placeholder="Search language…" aria-label="Search language" autocomplete="off" />' +
          '</div>' +
          '<div class="lang-list" id="langList">' + langItems + '</div>' +
        '</div>' +
        '<div id="google_translate_element" class="gt-hidden" aria-hidden="true"></div>' +
      '</div>' +
      '<div class="tick-strip reverse notranslate" id="tickLosers" translate="no" aria-label="Top losing coins"></div>' +
    '</div>';
  header.insertAdjacentElement("afterend", bar);

  bindLangSwitcher();
  syncLangLabel();

  // Keep the label in step when the language is switched from outside our
  // dropdown (browser translate / Google's banner). Google toggles a class on
  // <html>, so watch that, with a light poll as a safety net.
  try {
    new MutationObserver(syncLangLabel).observe(document.documentElement, {
      attributes: true, attributeFilter: ["class", "lang"]
    });
  } catch(e){}
  setInterval(syncLangLabel, 1500);

  // Load the Google Translate engine only after the page has finished
  // loading, so it never competes with the first paint.
  const loadEngine = () => {
    if(document.getElementById("google-translate-script")) return;
    const s = document.createElement("script");
    s.id = "google-translate-script";
    s.async = true;
    s.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    document.head.appendChild(s);
  };
  if(document.readyState === "complete") loadEngine();
  else window.addEventListener("load", loadEngine, { once: true });
}

/* ------------------------------------------------------------
   Live market ticker — top gainers / losers from Binance's public
   24h stats. A curated symbol list keeps the payload small so the
   ticker stays light on phones.
   ------------------------------------------------------------ */
const TICKER_BASES = [
  "BTC","ETH","BNB","SOL","XRP","ADA","DOGE","AVAX","LINK","DOT",
  "TRX","LTC","BCH","SHIB","UNI","ATOM","XLM","ETC","FIL","APT",
  "ARB","OP","NEAR","INJ","SUI","SEI","TIA","RUNE","AAVE","IMX",
  "GRT","ALGO","VET","ICP","HBAR","EOS","SAND","MANA","AXS","GALA",
  "CHZ","ENJ","CRV","MKR","SNX","COMP","ZEC","DASH","NEO","IOTA",
  "THETA","EGLD","KSM","ZIL","ONE","ROSE","CFX","LDO","PEPE","WIF",
  "BONK","FLOKI","JUP","PYTH","STRK","WLD","ORDI","FET","TAO","ENA","ETHFI"
];
const TICKER_HOSTS = [
  "https://api.binance.com/api/v3/ticker/24hr",
  "https://data-api.binance.vision/api/v3/ticker/24hr"
];
const TICKER_MS = 15000;
const TICKER_MIN_VOLUME = 300000;

function tickerUrl(host){
  const want = TICKER_BASES.map(function(b){ return b + "USDT"; });
  return host + "?type=MINI&symbols=" + encodeURIComponent(JSON.stringify(want));
}

function fetchTickers(hostIndex){
  const i = hostIndex || 0;
  return fetch(tickerUrl(TICKER_HOSTS[i]), { cache: "no-store" }).then(function(r){
    if(!r.ok) throw new Error("HTTP " + r.status);
    return r.json();
  }).catch(function(e){
    if(i + 1 < TICKER_HOSTS.length) return fetchTickers(i + 1);
    throw e;
  });
}

function rankTickers(rows){
  const list = [];
  rows.forEach(function(t){
    const last = parseFloat(t.lastPrice), open = parseFloat(t.openPrice), vol = parseFloat(t.quoteVolume);
    if(!isFinite(last) || !isFinite(open) || open <= 0 || !isFinite(vol)) return;
    if(vol < TICKER_MIN_VOLUME) return;
    list.push({ sym: t.symbol.replace(/USDT$/, ""), price: last, pct: ((last - open) / open) * 100 });
  });
  list.sort(function(a, b){ return b.pct - a.pct; });
  return { gainers: list.slice(0, 10), losers: list.slice(-10).reverse() };
}

function fmtPrice(n){
  const abs = Math.abs(n);
  const d = abs >= 1000 ? 2 : abs >= 1 ? 3 : abs >= 0.01 ? 4 : abs >= 0.0001 ? 6 : 8;
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}

function fmtPct(p){ return (p >= 0 ? "+" : "-") + Math.abs(p).toFixed(2) + "%"; }

/* Rewrite the track's children only, so the marquee animation keeps running. */
function fillStrip(el, items){
  if(!el || !items.length) return;
  let track = el.querySelector(".tick-track");
  if(!track){
    track = document.createElement("div");
    track.className = "tick-track";
    el.appendChild(track);
  }
  const half = items.map(function(it){
    return '<span class="tick ' + (it.pct >= 0 ? "up" : "down") + '">' +
             '<span class="tick-sym">' + it.sym + '</span>' +
             '<span class="tick-price">' + fmtPrice(it.price) + '</span>' +
             '<span class="tick-pct">' + fmtPct(it.pct) + '</span>' +
           '</span>';
  }).join("");
  track.innerHTML = half + half;
}

/* Home page only: share one background layer across the movers and hero. */
function buildMovers(){
  if(!/^\/(index\.html)?$/.test(location.pathname)) return null;
  const hero = document.querySelector(".hero");
  const heroBg = hero && hero.querySelector(".hero-bg");
  if(!hero || !heroBg || !hero.parentNode) return null;
  const host = document.createElement("section");
  host.className = "movers-bar";
  host.style.display = "none";
  host.innerHTML =
    '<div class="container">' +
      '<div class="movers notranslate" id="heroMovers" translate="no"></div>' +
    '</div>';
  const stage = document.createElement("div");
  stage.className = "hero-stage";
  hero.parentNode.insertBefore(stage, hero);
  stage.appendChild(heroBg);
  stage.appendChild(host);
  stage.appendChild(hero);
  return host;
}

function moverHtml(label, it, dir){
  return '<span class="mover ' + dir + '">' +
           '<span class="m-label">' + label + '</span>' +
           '<span class="m-sym">' + it.sym + '</span>' +
           '<span class="m-price">' + fmtPrice(it.price) + '</span>' +
           '<span class="m-pct">' + fmtPct(it.pct) + '</span>' +
         '</span>';
}

function fillMovers(host, top, bottom){
  if(!host || !top || !bottom) return;
  host.querySelector("#heroMovers").innerHTML =
    moverHtml("Top gainer", top, "up") + moverHtml("Top loser", bottom, "down");
  host.style.display = "";
}

function initMarketTicker(){
  const left   = document.getElementById("tickGainers");
  const right  = document.getElementById("tickLosers");
  const movers = buildMovers();
  if(!left && !right && !movers) return;

  let timer = null;

  function load(){
    fetchTickers(0).then(function(rows){
      const data = rankTickers(rows);
      fillStrip(left, data.gainers);
      fillStrip(right, data.losers);
      fillMovers(movers, data.gainers[0], data.losers[0]);
    }).catch(function(){ /* keep the last good values */ });
  }

  function start(){
    if(timer) return;
    load();
    timer = setInterval(load, TICKER_MS);
  }
  function stop(){
    if(!timer) return;
    clearInterval(timer);
    timer = null;
  }

  start();
  document.addEventListener("visibilitychange", function(){
    if(document.hidden) stop(); else start();
  });
}

function clearLegacyAutoTranslation(){
  try {
    if(localStorage.getItem("cpe_auto_lang_rollback_v1") === "1") return;
    writeGoogTrans("");
    localStorage.setItem("cpe_auto_lang_rollback_v1", "1");
  } catch(e){}
}
/* ------------------------------------------------------------
   Boot
   ------------------------------------------------------------ */
document.addEventListener("DOMContentLoaded", () => {
  setDownloads();
  detectOS();
  initNav();
  initLightbox();
  initSlider();
  initFAQ();
  initModal();
  initInstallGuides();
  initCounters();
  initTestimonials();
  initPaperCalculator();
  initTracking();
  clearLegacyAutoTranslation();
  initTranslate();
  initMarketTicker();
  setYear();
  initReveal();
  applySeasonalPricing();
});
