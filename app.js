/* =============================================
   CYCLE CARE – app.js  v5
   Wheel improvements:
   · 2× retina canvas (crisp on all screens)
   · Each of the 28 days drawn as its own arc segment
   · White gaps between every day segment
   · Outer number ring drawn as separate thin band
   · Phase labels centered in the middle of each arc
   · Current day: glowing highlight segment + dot
   · All logic unchanged
   ============================================= */

/* ---- PHASE DATA ---- */
var phaseInfo = {
  Menstrual: {
    emoji: "🌙",
    short: "Rest and take care of your body.",
    full: "This is a time to slow down, reflect, and allow your body to recover. Be gentle with yourself — warmth, rest, and nourishing foods are your best friends right now."
  },
  Follicular: {
    emoji: "🌸",
    short: "You may feel more energetic and creative.",
    full: "This phase is great for starting new things and feeling motivated. Energy is rising, your mind is sharp — the perfect time to begin new projects."
  },
  Ovulation: {
    emoji: "🔥",
    short: "You may feel confident and social.",
    full: "This is your peak energy phase, great for communication and connection. You may feel your most confident — use this time for important conversations and collaboration."
  },
  Luteal: {
    emoji: "🌊",
    short: "You may feel more introspective.",
    full: "This phase is ideal for slowing down, organizing, and self-care. Your intuition is strong — focus on completing tasks and nurturing your inner world."
  }
};

/* ---- PHASE CONFIG ---- */
var phases = [
  {
    name:      "Menstrual",
    startDay:  1,
    endDay:    5,
    baseColor: "#E07095",   /* rich, saturated for outer ring */
    midColor:  "#EFA0BA",   /* main donut band */
    lightColor:"#F5C8D8"    /* inner fade */
  },
  {
    name:      "Follicular",
    startDay:  6,
    endDay:    13,
    baseColor: "#8B72C8",
    midColor:  "#B8A9D9",
    lightColor:"#D8D0EE"
  },
  {
    name:      "Ovulation",
    startDay:  14,
    endDay:    14,
    baseColor: "#4A7FE0",
    midColor:  "#7BA4E8",
    lightColor:"#AACAF4"
  },
  {
    name:      "Luteal",
    startDay:  15,
    endDay:    28,
    baseColor: "#5898CC",
    midColor:  "#88BEE0",
    lightColor:"#C0DCEE"
  }
];

/* Quick lookup: which phase does a given day belong to? */
function getPhaseForDay(day) {
  for (var i = 0; i < phases.length; i++) {
    if (day >= phases[i].startDay && day <= phases[i].endDay) {
      return phases[i];
    }
  }
  return phases[3]; /* fallback */
}

/* =============================================
   CANVAS SETUP — 2× resolution for retina
   Canvas element is 300×300 CSS px
   We draw at 600×600 then scale down via CSS
   ============================================= */
var canvas  = document.getElementById("cycleWheel");
var DPR     = 2;           /* device pixel ratio multiplier */
var CSS_SIZE = 300;        /* CSS display size */

/* Set physical pixel size */
canvas.width  = CSS_SIZE * DPR;
canvas.height = CSS_SIZE * DPR;

/* Keep CSS display size */
canvas.style.width  = CSS_SIZE + "px";
canvas.style.height = CSS_SIZE + "px";

var ctx = canvas.getContext("2d");
ctx.scale(DPR, DPR);       /* scale all drawing commands to 2× */

var W  = CSS_SIZE;
var H  = CSS_SIZE;
var cx = W / 2;            /* center x = 150 */
var cy = H / 2;            /* center y = 150 */

/* ---- RADII (in CSS px — the 2× scale handles the rest) ---- */
var R_OUTER_NUM  = 143;   /* outer edge of day-number ring */
var R_INNER_NUM  = 127;   /* inner edge of day-number ring */
var R_OUTER_BAND = 124;   /* outer edge of main donut */
var R_INNER_BAND = 72;    /* inner edge of main donut (hole) */
var R_CENTER     = 68;    /* white center disc */

var TOTAL        = 28;
var GAP_DEG      = 1.2;   /* degrees of white gap between each day segment */
var GAP_RAD      = (GAP_DEG * Math.PI) / 180;

/* Convert day number to the START angle of that day's slice */
function dayStartAngle(day) {
  /* Day 1 starts at the top (−90°), clockwise */
  return ((day - 1) / TOTAL) * 2 * Math.PI - Math.PI / 2;
}

/* Mid-angle of a day's slice */
function dayMidAngle(day) {
  return dayStartAngle(day) + (Math.PI / TOTAL);
}

/* =============================================
   DRAW WHEEL
   ============================================= */
function drawWheel(highlightDay) {
  ctx.clearRect(0, 0, W, H);

  /* ============================================
     LAYER 1 — Background disc (soft grey ring area)
     ============================================ */
  ctx.beginPath();
  ctx.arc(cx, cy, R_OUTER_NUM, 0, 2 * Math.PI);
  ctx.fillStyle = "#F0EEF8";
  ctx.fill();

  /* ============================================
     LAYER 2 — Individual day segments (main donut)
     Each of the 28 days gets its own arc segment.
     White gaps separate them.
     ============================================ */
  for (var day = 1; day <= TOTAL; day++) {
    var phase       = getPhaseForDay(day);
    var startAngle  = dayStartAngle(day) + GAP_RAD / 2;
    var endAngle    = dayStartAngle(day + 1) - GAP_RAD / 2;
    var isHighlight = (day === highlightDay);

    /* Draw the main donut segment */
    ctx.beginPath();
    ctx.arc(cx, cy, R_OUTER_BAND, startAngle, endAngle);
    ctx.arc(cx, cy, R_INNER_BAND, endAngle, startAngle, true);
    ctx.closePath();

    if (isHighlight) {
      /* Highlighted day: bright white fill, will be drawn on top later */
      ctx.fillStyle = "#ffffff";
    } else {
      /* Radial gradient from inner (light) to outer (rich) */
      var grad = ctx.createRadialGradient(cx, cy, R_INNER_BAND, cx, cy, R_OUTER_BAND);
      grad.addColorStop(0,   phase.lightColor);
      grad.addColorStop(0.5, phase.midColor);
      grad.addColorStop(1,   phase.baseColor);
      ctx.fillStyle = grad;
    }
    ctx.fill();
  }

  /* ============================================
     LAYER 3 — Highlighted day segment (glowing)
     Drawn after all others so it sits on top.
     ============================================ */
  if (highlightDay !== null && highlightDay >= 1 && highlightDay <= 28) {
    var phase      = getPhaseForDay(highlightDay);
    var startAngle = dayStartAngle(highlightDay) + GAP_RAD / 2;
    var endAngle   = dayStartAngle(highlightDay + 1) - GAP_RAD / 2;

    /* Glow shadow behind the highlighted segment */
    ctx.save();
    ctx.shadowColor = phase.baseColor;
    ctx.shadowBlur  = 14;

    ctx.beginPath();
    ctx.arc(cx, cy, R_OUTER_BAND + 3, startAngle, endAngle);
    ctx.arc(cx, cy, R_INNER_BAND - 3, endAngle, startAngle, true);
    ctx.closePath();
    ctx.fillStyle = phase.baseColor;
    ctx.fill();

    ctx.restore();

    /* Bright inner highlight line */
    ctx.beginPath();
    ctx.arc(cx, cy, R_OUTER_BAND + 3, startAngle, endAngle);
    ctx.arc(cx, cy, R_INNER_BAND - 3, endAngle, startAngle, true);
    ctx.closePath();
    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    ctx.lineWidth   = 1.5;
    ctx.stroke();
  }

  /* ============================================
     LAYER 4 — Outer day-number ring
     A thin separate ring outside the main donut.
     ============================================ */
  for (var day = 1; day <= TOTAL; day++) {
    var phase       = getPhaseForDay(day);
    var startAngle  = dayStartAngle(day) + GAP_RAD / 2;
    var endAngle    = dayStartAngle(day + 1) - GAP_RAD / 2;
    var isHighlight = (day === highlightDay);

    ctx.beginPath();
    ctx.arc(cx, cy, R_OUTER_NUM, startAngle, endAngle);
    ctx.arc(cx, cy, R_INNER_NUM, endAngle, startAngle, true);
    ctx.closePath();

    if (isHighlight) {
      ctx.fillStyle = "#0B1956";
    } else {
      /* Slightly muted version of phase color */
      ctx.fillStyle = phase.midColor + "88"; /* 53% opacity */
    }
    ctx.fill();
  }

  /* ============================================
     LAYER 5 — Day numbers drawn over the number ring
     ============================================ */
  ctx.textAlign    = "center";
  ctx.textBaseline = "middle";
  var R_NUM_LABEL  = (R_OUTER_NUM + R_INNER_NUM) / 2; /* midpoint of number ring */

  for (var day = 1; day <= TOTAL; day++) {
    var angle       = dayMidAngle(day);
    var nx          = cx + R_NUM_LABEL * Math.cos(angle);
    var ny          = cy + R_NUM_LABEL * Math.sin(angle);
    var isHighlight = (day === highlightDay);

    if (isHighlight) {
      ctx.font      = "bold 7.5px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = "#ffffff";
    } else {
      ctx.font      = "6.5px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = "rgba(30,20,80,0.75)";
    }
    ctx.fillText(day, nx, ny);
  }

  /* ============================================
     LAYER 6 — Phase name labels inside the donut band
     Curved along the arc, one per phase.
     ============================================ */
  var phaseLabels = [
    { name: "MENSTRUAL",  midDay: 3,  textR: 100 },
    { name: "FOLLICULAR", midDay: 10, textR: 100 },
    { name: "OVULATORY",  midDay: 14, textR: 100 },
    { name: "LUTEAL",     midDay: 22, textR: 100 }
  ];

  for (var p = 0; p < phaseLabels.length; p++) {
    var lbl       = phaseLabels[p];
    var angle     = dayMidAngle(lbl.midDay);
    var lx        = cx + lbl.textR * Math.cos(angle);
    var ly        = cy + lbl.textR * Math.sin(angle);

    /* Rotate label to follow the ring direction */
    var textAngle = angle + Math.PI / 2;
    if (angle > Math.PI / 2 && angle < 3 * Math.PI / 2) {
      textAngle += Math.PI; /* flip so text doesn't appear upside down */
    }

    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(textAngle);
    ctx.font      = "bold 6px 'Plus Jakarta Sans', sans-serif";
    ctx.fillStyle = "rgba(50,30,100,0.55)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(lbl.name, 0, 0);
    ctx.restore();
  }

  /* ============================================
     LAYER 7 — White center disc (punches out hole)
     Also draws a soft inner shadow ring.
     ============================================ */

  /* Inner shadow ring */
  var innerShadowGrad = ctx.createRadialGradient(cx, cy, R_CENTER - 10, cx, cy, R_CENTER + 4);
  innerShadowGrad.addColorStop(0, "rgba(87,133,231,0.00)");
  innerShadowGrad.addColorStop(1, "rgba(87,133,231,0.10)");
  ctx.beginPath();
  ctx.arc(cx, cy, R_CENTER + 4, 0, 2 * Math.PI);
  ctx.fillStyle = innerShadowGrad;
  ctx.fill();

  /* White disc */
  ctx.beginPath();
  ctx.arc(cx, cy, R_CENTER, 0, 2 * Math.PI);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  /* Subtle border on white disc */
  ctx.beginPath();
  ctx.arc(cx, cy, R_CENTER, 0, 2 * Math.PI);
  ctx.strokeStyle = "rgba(87,133,231,0.12)";
  ctx.lineWidth   = 1;
  ctx.stroke();

  /* ============================================
     LAYER 8 — Phase transition dividers
     Bold white lines at the start of each phase.
     ============================================ */
  var phaseDividers = [1, 6, 14, 15];
  for (var d = 0; d < phaseDividers.length; d++) {
    var angle = dayStartAngle(phaseDividers[d]);
    ctx.beginPath();
    ctx.moveTo(cx + R_INNER_BAND * Math.cos(angle), cy + R_INNER_BAND * Math.sin(angle));
    ctx.lineTo(cx + R_OUTER_NUM  * Math.cos(angle), cy + R_OUTER_NUM  * Math.sin(angle));
    ctx.strokeStyle = "rgba(255,255,255,0.95)";
    ctx.lineWidth   = 2;
    ctx.stroke();
  }
}

/* Draw empty wheel on load */
drawWheel(null);

/* =============================================
   SHOW TODAY'S DATE in the top-section label
   ============================================= */
(function showTodayDate() {
  var today = new Date();
  var opts  = { weekday: "long", month: "long", day: "numeric" };
  var label = document.getElementById("today-label");
  if (label) {
    label.textContent = today.toLocaleDateString("en-US", opts);
  }
})();

/* ---- SET MAX DATE on input ---- */
function getTodayString() {
  var t = new Date();
  return t.getFullYear() + "-" +
    String(t.getMonth() + 1).padStart(2, "0") + "-" +
    String(t.getDate()).padStart(2, "0");
}
document.getElementById("period-date").setAttribute("max", getTodayString());

/* ---- LOAD SAVED DATE ---- */
function loadSavedDate() {
  var saved = localStorage.getItem("lastPeriodDate");
  if (saved) {
    document.getElementById("period-date").value = saved;
  }
}

/* ---- MAIN: CHECK PHASE ---- */
function checkPhase() {
  var inputValue = document.getElementById("period-date").value;

  if (!inputValue) {
    alert("Please select the first day of your last period.");
    return;
  }

  localStorage.setItem("lastPeriodDate", inputValue);

  var start = new Date(inputValue);
  var today = new Date();
  start.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  var diff = Math.floor((today - start) / (1000 * 60 * 60 * 24));

  if (diff < 0) {
    alert("Please select a past date.");
    return;
  }

  var cycleDay = (diff % 28) + 1;

  var phase = "";
  if (cycleDay >= 1 && cycleDay <= 5) {
    phase = "Menstrual";
  } else if (cycleDay >= 6 && cycleDay <= 13) {
    phase = "Follicular";
  } else if (cycleDay === 14) {
    phase = "Ovulation";
  } else {
    phase = "Luteal";
  }

  showResult(phase, cycleDay);
}

/* ---- SHOW RESULT ---- */
function showResult(phase, cycleDay) {
  var data = phaseInfo[phase];

  /* Redraw wheel with highlight */
  drawWheel(cycleDay);

  /* Wheel center — Day X of 28 + phase name */
  document.getElementById("wc-day").textContent   = "Day " + cycleDay + " of 28";
  document.getElementById("wc-phase").textContent = phase;

  /* Result card content */
  document.getElementById("result-emoji").textContent      = data.emoji;
  document.getElementById("result-phase-name").textContent = phase;
  document.getElementById("result-short").textContent      = data.short;
  document.getElementById("result-full").textContent       = data.full;

  /* Show result card with fade-up animation */
  var card = document.getElementById("result-card");
  card.style.display   = "block";
  card.style.animation = "none";
  void card.offsetHeight; /* force reflow */
  card.style.animation = "";

  /* Reset learn more */
  document.getElementById("full-info").classList.remove("open");
  document.getElementById("learn-arrow").textContent = "↓";

  /* Scroll to result */
  setTimeout(function() {
    card.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, 120);
}

/* ---- TOGGLE LEARN MORE ---- */
function toggleLearnMore() {
  var fi  = document.getElementById("full-info");
  var arr = document.getElementById("learn-arrow");
  if (fi.classList.contains("open")) {
    fi.classList.remove("open");
    arr.textContent = "↓";
  } else {
    fi.classList.add("open");
    arr.textContent = "↑";
  }
}

/* ---- ON LOAD ---- */
window.addEventListener("load", function() {
  loadSavedDate();
  var saved = localStorage.getItem("lastPeriodDate");
  if (saved) {
    checkPhase();
  }
});

/* ---- SERVICE WORKER ---- */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function() {
    navigator.serviceWorker
      .register("sw.js")
      .then(function(r) { console.log("✅ SW:", r.scope); })
      .catch(function(e) { console.log("❌ SW:", e); });
  });
}