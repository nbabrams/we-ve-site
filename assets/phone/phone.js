/* WE'VE hero phone loop.
   Usage:  <div class="wv-phone" data-wv-phone></div>  +  phone.css  +  this file.
   Every name, group and answer here is made up. */
(function () {
  "use strict";

  var BASE = (document.currentScript && document.currentScript.src.replace(/[^/]+$/, "")) || "assets/phone/";
  var IMG = BASE + "img/";

  // ---- content (edit copy here) ---------------------------------------
  var GROUP = "The Porch";
  var QUESTION = "What song instantly takes you back to high school?";
  var EXAMPLE = "Example: The one that was always on in my best friend’s car.";
  var TYPED = "Hey Ya! Windows down on the way to school. I still know every word.";
  var PAUSE_AFTER = "school."; // short human pause after this
  var SAT = {
    q: "What\u2019s your ideal way to spend a Saturday?",
    eg: "Example: Farmers market, then a long nap.",
    maya: "Slow coffee, a long walk, zero plans.",
    you: "Pancakes, then the trail with the dog."
  };
  var HOME = [
    { name: "Sunday Supper Club", img: "group-supper", date: "11/28/2026", q: "What’s a phrase you use that nobody else says?" },
    { name: GROUP, img: "group-porch", date: "12/1/2026", q: "What’s your ideal way to spend a Saturday?", tap: true },
    { name: "College Roomies", img: "group-roomies", date: "11/30/2026", q: "Do you find it easier to give hard feedback or receive it?", first: true },
    { name: "Trail Moms", img: "group-trail", date: "11/30/2026", q: "What’s a lesson you learned the hard way as a kid?", first: true }
  ];

  // ---- timing (ms) -----------------------------------------------------
  var T = {
    intro: 900, homeHold: 1500, press: 430,
    slide: 500, readHold: 2300,
    tap: 380, fold: 650, betweenTaps: 350, songHold: 1900,
    scroll: 850, focus: 380,
    charsPerSec: 28, sentencePause: 480, afterType: 520,
    submitPress: 190, submittedHold: 2500, toastOut: 450,
    back: 650
  };

  // ---- icons -----------------------------------------------------------
  function ico(d) { return '<svg class="wv-ico" viewBox="0 0 24 24" aria-hidden="true">' + d + "</svg>"; }
  var I = {
    back: ico('<path d="m15 18-6-6 6-6"/>'),
    gear: ico('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'),
    search: ico('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    reply: ico('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'),
    home: ico('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z"/>'),
    groups: ico('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
    book: ico('<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>'),
    check: ico('<path d="M20 6 9 17l-5-5"/>')
  };
  var LOGO = '<svg viewBox="0 0 31 36" fill="#363F2D" aria-hidden="true"><path d="M22.3903 1.52588e-05C25.6606 0.023625 25.354 4.31822 25.2359 6.72641C25.0929 7.72982 25.3609 9.42735 25.2723 10.4284C25.0679 11.6868 24.8476 13.8211 24.4615 15.037C23.1102 18.4651 17.3417 16.9848 14.4234 17.0674C13.3855 17.0037 12.4135 16.9541 11.3915 16.9801C10.1606 17.0084 8.74123 17.0249 7.78738 16.0687C7.27412 15.5824 7.01976 14.8292 6.4679 14.4656C5.65258 13.958 4.07192 14.3712 3.78804 14.8623C3.22028 15.8468 3.36108 18.3612 3.14987 19.4496C2.80013 21.3951 2.97727 22.3985 3.16804 24.3652C3.19529 25.378 3.75398 26.6742 4.44438 25.1726C5.07346 23.4963 4.7487 22.7078 5.31647 21.0622C5.84335 19.4284 7.52394 18.7555 8.9865 18.6658C10.0107 18.5714 11.0146 18.5147 12.0933 18.5525C15.0321 18.6115 18.1616 18.8098 21.0913 19.2702C23.2056 19.6031 23.2578 21.2204 24.0709 21.5344C25.0679 21.9216 27.0074 18.1133 27.5365 14.3122C27.9203 11.5593 27.18 5.64981 27.6819 4.52835C28.2337 3.29829 30.2005 4.33239 30.5162 5.69939C31.4791 9.88066 31.2724 18.8499 27.6047 22.755C26.8598 23.5483 25.6856 24.6178 25.3359 25.2836C24.9589 26.0013 26.0444 27.2975 26.0331 28.3056C26.083 29.3374 26.0558 30.4022 25.9718 31.4315C25.8264 32.6498 25.7378 34.2505 25.1633 35.3696C24.4661 36.6752 22.9104 35.6978 22.5266 34.6283C22.2768 34.0144 22.3449 33.3203 22.4335 32.671C22.6969 30.6335 23.3646 27.4628 22.6901 26.1194C22.1859 25.116 19.7104 25.7652 18.3433 25.7534C17.5052 25.8077 16.6491 25.8927 15.8701 26.2398C14.7164 26.6529 13.758 27.34 13.5559 28.6149C13.2561 29.9913 12.4748 31.7054 11.1576 32.1587C10.2424 32.468 8.85478 31.8518 8.49368 31.0373C8.3279 30.6571 8.54365 30.2912 8.73669 29.9583C9.12731 29.2689 9.64965 28.3151 10.0698 27.6233C11.7367 24.8374 12.5657 23.383 16.02 23.3075C17.3713 23.272 18.9178 23.3169 20.2737 23.0407C20.7892 22.9155 21.0163 21.8767 20.6734 21.4942C19.7809 20.7009 18.316 21.0999 17.2509 21.0173C16.054 20.9937 14.8549 21.0976 13.6649 21.2086C11.7685 21.3408 9.31581 21.3809 8.28247 23.3688C7.89866 24.2731 7.5035 25.2883 7.06973 26.1878C6.49288 27.4651 6.49969 28.2395 5.43002 29.1792C3.78804 30.4635 1.03551 30.0527 0.569952 27.7107C0.295153 26.7427 0.367827 25.7817 0.326948 24.7901C0.258816 23.6073 0.0385231 23.3972 0.0498784 22.2828C-0.0477773 20.8709 0.0339809 18.3683 0.217937 16.9683C0.301966 16.0286 0.247461 14.926 0.576765 14.0501C1.88035 11.0682 4.3876 12.1306 5.4868 10.4331C5.86379 9.79803 5.92966 7.91162 5.37779 7.41345C4.78051 6.92709 3.595 7.20333 3.04086 6.61545C2.18467 5.98271 2.27324 4.86361 3.02724 4.17421C3.8698 3.43523 4.53295 3.73271 5.62306 3.79645C7.97815 3.93339 8.99559 5.46328 8.91156 7.84079C8.82299 10.3221 8.94562 10.3387 10.1402 10.8109C10.7034 11.0352 11.4574 10.9077 12.0615 10.8935C13.5491 10.9242 15.107 10.3528 16.3674 9.74372C17.6006 9.14167 18.3637 8.03911 18.4954 6.606C18.609 5.76078 18.8838 4.93444 19.0269 4.11518C19.4243 1.7188 19.6787 0.306941 22.3608 1.52588e-05H22.3903ZM23.3759 6.50684C23.3805 5.55065 23.6462 4.50473 23.2329 3.61466C22.5016 2.41529 21.5841 3.3455 21.3888 4.42683C21.005 6.13853 21.0867 8.0934 20.494 9.78621C19.1041 13.9911 13.0131 12.5887 9.65874 13.0231C8.9161 13.1695 8.6504 14.5247 9.56335 14.8599C10.9055 15.2967 12.4226 14.7844 13.7557 14.8528C15.4636 14.8717 17.537 14.7395 19.2154 14.3924C23.3759 13.5331 23.3714 7.2954 23.3759 6.5092V6.50684Z"/><path d="M14.5482 3.26285C15.9563 3.57922 16.8988 5.24843 16.3583 6.6532C16.138 7.22692 15.5543 7.50787 15.0479 7.7723C14.3188 8.13589 13.6852 8.30115 12.9698 8.21616C11.2484 7.93993 10.8464 6.35336 11.589 4.84706C12.1023 3.66658 13.2651 2.89927 14.5142 3.25341L14.5482 3.26285Z"/><path d="M19.8832 27.2337C20.5781 27.7106 20.5736 28.7306 20.4123 29.5262C20.3396 30.0433 20.3851 30.5792 20.2306 31.0656C19.9377 31.9911 18.8771 32.6828 17.955 32.5695C17.1601 32.468 16.2676 32.0218 15.9497 31.212C15.6908 30.4659 16.1086 29.6325 16.3221 28.8793C16.69 27.3801 18.541 26.3153 19.8559 27.2125L19.8809 27.2314L19.8832 27.2337Z"/></svg>';

  function av(name) { return '<img class="wv-av" src="' + IMG + name + '.jpg" alt="" width="112" height="112" decoding="async">'; }

  function resp(img, name, when, text, cls) {
    return '<div class="wv-resp' + (cls ? " " + cls : "") + '"><div class="wv-resp-meta">' + av(img) + "<b>" + name + "</b><time>" + when + "</time></div><p>" + text + "</p>" +
      '<span class="wv-reply">' + I.reply + "Reply</span></div>";
  }
  function prompt(id, date, q, stack, body, open) {
    return '<div class="wv-prompt' + (open ? " is-open" : "") + '" data-p="' + id + '">' +
      '<div class="wv-prompt-top"><span class="wv-prompt-date">' + date + '</span><span class="wv-stack">' + stack + "</span></div>" +
      '<span class="wv-prompt-q">' + q + "</span>" +
      (body ? '<div class="wv-prompt-body"><div>' + body + "</div></div>" : "") + '<span class="wv-ripple"></span></div>';
  }

  function markup() {
    var cards = HOME.map(function (g) {
      return '<div class="wv-gcard"' + (g.tap ? " data-tap" : "") + ">" +
        '<div class="wv-gcard-head">' + av(g.img) + '<span class="wv-gcard-name">' + g.name + "</span></div>" +
        '<div class="wv-gcard-q"><span class="wv-gcard-date">' + g.date + '</span><span class="wv-gcard-text">' + g.q + "</span></div>" +
        (g.first ? '<div class="wv-gcard-first">Be the first to answer</div>' : "") +
        (g.tap ? '<span class="wv-ripple"></span>' : "") + "</div>";
    }).join("");

    return '<div class="wv-stage"><div class="wv-screen">' +
      '<div class="wv-view wv-home"><div class="wv-home-bar">' + LOGO + '</div><div class="wv-home-list">' + cards + "</div></div>" +

      '<div class="wv-view wv-group">' +
        '<div class="wv-group-bar">' + I.back + av("group-porch") +
          '<div class="wv-group-title"><b>' + GROUP + "</b><span>4 members</span></div>" + I.gear + "</div>" +
        '<div class="wv-scroll"><div class="wv-thread">' +
          '<div class="wv-tools"><div class="wv-search">' + I.search + 'Search...</div><span class="wv-next">Next prompt in 1 day</span></div>' +
          '<div class="wv-chips"><span class="wv-chip wv-chip--new">2 New Responses</span><span class="wv-chip wv-chip--gold">0 Unanswered</span></div>' +
          prompt("sat", "12/1", SAT.q, av("maya") + av("you"),
            '<span class="wv-prompt-eg">' + SAT.eg + "</span>" +
            resp("maya", "Maya", "3h ago", SAT.maya) + resp("you", "You", "1h ago", SAT.you), true) +
          prompt("song", "11/30", QUESTION, av("maya") + av("jordan") + av("you").replace('class="wv-av"', 'class="wv-av is-out" data-mine-av'),
            '<span class="wv-prompt-eg">' + EXAMPLE + "</span>" +
            resp("maya", "Maya", "17h ago", "Mr. Brightside. Sophomore homecoming.") +
            resp("jordan", "Jordan", "2h ago", "I can still see you dancing.", "wv-resp--nested") +
            '<div class="wv-mine-wrap"><div>' + resp("you", "You", "Just now", TYPED, "wv-resp--mine") + "</div></div>" +
            '<div class="wv-composer"><div class="wv-textarea"><span class="wv-typed wv-placeholder">Share your thoughts...</span><span class="wv-caret"></span></div>' +
              '<div class="wv-composer-foot"><span class="wv-counter">0/2000 characters</span><span class="wv-submit">Submit</span></div></div>', false) +
          prompt("phrase", "11/29", "What’s a phrase you use that nobody else says?", "", "", false) +
        "</div></div>" +
      "</div>" +

      '<div class="wv-toast">' + I.check + "Shared with " + GROUP + "</div>" +
      '<div class="wv-nav"><div data-tab="home">' + I.home + 'Home</div><div data-tab="groups">' + I.groups + "Groups</div><div>" + I.book + "Resources</div><div>" + I.gear + "Settings</div></div>" +
    "</div></div>";
  }

  var CANCEL = {};

  function mount(root) {
    if (root.__wv) return root.__wv;
    root.setAttribute("aria-hidden", "true");
    root.dataset.view = "home";
    root.innerHTML = markup();

    var $ = function (s) { return root.querySelector(s); };
    var el = {
      stage: $(".wv-stage"), tap: $("[data-tap]"), thread: $(".wv-thread"), sat: $('[data-p="sat"]'), song: $('[data-p="song"]'),
      textarea: $(".wv-textarea"), typed: $(".wv-typed"), counter: $(".wv-counter"), submit: $(".wv-submit"),
      mine: $(".wv-mine-wrap"), mineAv: $("[data-mine-av]"), toast: $(".wv-toast")
    };

    // scale the fixed-size stage to the container
    function fit() { root.style.setProperty("--wv-s", root.clientWidth / 425); }
    fit();
    if ("ResizeObserver" in window) new ResizeObserver(fit).observe(root);
    else window.addEventListener("resize", fit);

    var gen = 0, visible = true, userPaused = false, step = "";
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    var listeners = [];

    function running() { return visible && !userPaused && !document.hidden; }
    function setStep(s) { step = s; listeners.forEach(function (fn) { fn(s); }); }

    // wait that only counts time while the phone is on screen and playing
    function wait(ms, g) {
      return new Promise(function (res, rej) {
        var left = ms, last = performance.now();
        (function tick(now) {
          if (g !== gen) return rej(CANCEL);
          if (running()) left -= Math.min(now - last, 100);
          last = now;
          if (left <= 0) res(); else requestAnimationFrame(tick);
        })(last);
      });
    }

    function setText(n) {
      var empty = n === 0;
      el.typed.textContent = empty ? "Share your thoughts..." : TYPED.slice(0, n);
      el.typed.classList.toggle("wv-placeholder", empty);
      el.counter.textContent = n + "/2000 characters";
      el.submit.classList.toggle("is-ready", !empty);
    }
    function scrollTo(y) { el.thread.style.transform = y ? "translateY(" + -y + "px)" : ""; }
    function composerScroll() { return Math.max(0, el.song.offsetTop - 12); }
    function openPrompt(which) { el.sat.classList.toggle("is-open", which === "sat"); el.song.classList.toggle("is-open", which === "song"); }
    async function tapOn(node, g) { node.classList.add("is-pressed"); await wait(T.tap, g); node.classList.remove("is-pressed"); }

    function reset() {
      root.dataset.view = "home"; openPrompt("sat");
      scrollTo(0); setText(0);
      el.textarea.classList.remove("is-focus", "is-typing");
      el.submit.classList.remove("is-pressed");
      el.mine.classList.remove("is-in"); el.mineAv.classList.add("is-out");
      el.toast.classList.remove("is-in"); el.tap.classList.remove("is-pressed");
    }
    function showSubmitted() { // key frame 05, used as the static state
      root.dataset.view = "group"; openPrompt("song");
      scrollTo(composerScroll()); setText(0);
      el.mine.classList.add("is-in"); el.mineAv.classList.remove("is-out");
    }

    async function loop(g, first) {
      for (;;) {
        // 1. Home
        setStep("home");
        if (first) {
          root.classList.add("is-intro"); await wait(60, g);
          root.classList.add("is-settling"); root.classList.remove("is-intro");
          await wait(T.intro, g); root.classList.remove("is-settling"); first = false;
        }
        await wait(T.homeHold, g);
        el.tap.classList.add("is-pressed"); await wait(T.press, g); el.tap.classList.remove("is-pressed");

        // 2. Group opens on the question that was tapped
        setStep("group"); root.dataset.view = "group";
        await wait(T.slide + T.readHold, g);

        // 3. Close it, open the song question, read Maya's answer
        setStep("switch"); await tapOn(el.sat, g); openPrompt(null); await wait(T.fold + T.betweenTaps, g);
        await tapOn(el.song, g); openPrompt("song"); await wait(T.fold + T.songHold, g);

        // Scroll to composer
        setStep("scroll"); scrollTo(composerScroll()); await wait(T.scroll, g);

        // 4. Typing
        setStep("typing"); el.textarea.classList.add("is-focus"); await wait(T.focus, g);
        el.textarea.classList.add("is-typing");
        var per = 1000 / T.charsPerSec, pauseAt = TYPED.indexOf(PAUSE_AFTER) + PAUSE_AFTER.length;
        for (var i = 1; i <= TYPED.length; i++) {
          setText(i);
          var d = per * (0.55 + Math.random() * 0.9);
          if (TYPED[i - 1] === " ") d *= 1.25;
          if (i === pauseAt) { el.textarea.classList.remove("is-typing"); d += T.sentencePause; }
          else if (i === pauseAt + 1) el.textarea.classList.add("is-typing");
          await wait(d, g);
        }
        el.textarea.classList.remove("is-typing"); await wait(T.afterType, g);

        // 5. Submit
        setStep("submit"); el.submit.classList.add("is-pressed"); await wait(T.submitPress, g);
        el.submit.classList.remove("is-pressed"); el.textarea.classList.remove("is-focus"); setText(0);
        el.mine.classList.add("is-in"); el.mineAv.classList.remove("is-out");
        await wait(350, g); el.toast.classList.add("is-in");
        await wait(T.submittedHold, g); el.toast.classList.remove("is-in"); await wait(T.toastOut, g);

        // 6. Back home, reset out of sight
        setStep("back"); root.dataset.view = "home"; await wait(T.back, g);
        root.classList.add("is-static"); reset(); void root.offsetWidth; root.classList.remove("is-static");
      }
    }

    function start(first) {
      var g = ++gen;
      root.classList.remove("is-static", "is-intro", "is-settling");
      if (reduce && reduce.matches) { root.classList.add("is-static"); showSubmitted(); setStep("static"); return; }
      root.classList.add("is-static"); reset(); void root.offsetWidth; root.classList.remove("is-static");
      loop(g, first).catch(function (e) { if (e !== CANCEL) throw e; });
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.15 }).observe(root);
    }
    if (reduce && reduce.addEventListener) reduce.addEventListener("change", function () { start(false); });

    var api = root.__wv = {
      restart: function () { userPaused = false; start(true); },
      pause: function () { userPaused = true; },
      play: function () { userPaused = false; },
      get paused() { return userPaused; },
      get step() { return step; },
      onStep: function (fn) { listeners.push(fn); },
      timing: T
    };
    start(true);
    return api;
  }

  function init() { Array.prototype.forEach.call(document.querySelectorAll("[data-wv-phone]"), mount); }
  window.WevePhone = { mount: mount, init: init };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
