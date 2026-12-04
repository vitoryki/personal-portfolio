(function () {
  if (window.self !== window.top) {
    document.documentElement.classList.add("embedded");
  }
})();

(function () {
  var grid = [
    ".......##....",
    "......##.....",
    "...#######...",
    "..#########..",
    ".##########.",
    ".#########.",
    ".########.",
    ".#########.",
    "..#########.",
    "..#########.",
    "..#########.",
    "...########..",
    "...##...##..."
  ];


  var green  = "#61BB46",
      yellow = "#FDB827",
      orange = "#F5821F",
      red    = "#E03A3E",
      purple = "#963D97",
      blue   = "#009DDC";

  var rowColors = [
    green, green, green,      
    yellow, yellow,
    orange, orange,
    red, red,
    purple, purple,
    blue, blue
  ];

  var rects = "";
  grid.forEach(function (row, y) {
    for (var x = 0; x < row.length; x++) {
      if (row[x] === "#") {
        rects += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + rowColors[y] + '"/>';
      }
    }
  });

  document.getElementById("apple-logo").innerHTML =
    '<svg width="' + 13 * 1.4 + '" height="' + 13 * 1.4 +
    '" viewBox="0 0 13 13" shape-rendering="crispEdges" aria-hidden="true">' +
    rects + '</svg>';
})();

(function () {
  var menus = document.querySelectorAll(".menu");

  function closeAll() {
    menus.forEach(function (m) {
      m.classList.remove("open");
      var b = m.querySelector("button");
      if (b) b.setAttribute("aria-expanded", "false");
    });
  }

  menus.forEach(function (menu) {
    var btn = menu.querySelector("button");
    if (!btn) return;

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var wasOpen = menu.classList.contains("open");
      closeAll();
      if (!wasOpen) {
        menu.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });

    menu.addEventListener("mouseleave", function () {
      menu.classList.remove("dismissed");
    });

    menu.querySelectorAll(".dropdown a").forEach(function (a) {
      a.addEventListener("click", function () {
        menu.classList.add("dismissed");
      });
    });
  });

  document.addEventListener("click", closeAll);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll();
  });
})();

(function () {
  var KEY = "setting-click-sound";
  var src = "mouseclick.mp3?v=" + Date.now();

  function soundOn() {
    try {
      return localStorage.getItem(KEY) !== "off";
    } catch (err) {
      return true;
    }
  }

  var preload = new Audio(src);
  preload.preload = "auto";

  function play() {
    if (!soundOn()) return;
    var s = new Audio(src);
    s.play().catch(function (err) {
      console.error("erro no áudio:", err);
    });
  }

  document.addEventListener("pointerdown", play);

  document.addEventListener("click", function (e) {
    if (!soundOn()) return;
    var a = e.target.closest("a[href]");
    if (!a) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target === "_blank") return;
    if (a.origin !== location.origin) return;
    if (a.hash && a.pathname === location.pathname) return;
    e.preventDefault();
    setTimeout(function () {
      location.href = a.href;
    }, 200);
  });
})();

(function () {
  var all = Array.prototype.slice.call(document.querySelectorAll(".window"));

  function front(w) {
    all.forEach(function (o) {
      o.classList.toggle("front", o === w);
    });
  }

  all.forEach(function (win) {
    var KEY = "window-state-" + win.id;
    var trigger = document.querySelector('[data-window="' + win.id + '"]');
    var title = win.querySelector(".window-title");
    var close = win.querySelector(".window-close");
    var collapse = win.querySelector(".window-collapse");
    var dx = 0;
    var dy = 0;
    var dragging = false;

    function save() {
      try {
        sessionStorage.setItem(KEY, JSON.stringify({
          open: !win.hidden,
          collapsed: win.classList.contains("collapsed"),
          left: win.style.left,
          top: win.style.top
        }));
      } catch (err) {}
    }

    function setCollapsed(state) {
      win.classList.toggle("collapsed", state);
      collapse.setAttribute("aria-expanded", state ? "false" : "true");
    }

    function restore() {
      var data = null;
      try {
        data = JSON.parse(sessionStorage.getItem(KEY));
      } catch (err) {}
      if (!data) return;
      if (data.left) win.style.left = data.left;
      if (data.top) win.style.top = data.top;
      setCollapsed(!!data.collapsed);
      win.hidden = !data.open;
      if (data.open) front(win);
    }

    restore();

    if (trigger) {
      trigger.addEventListener("click", function (e) {
        e.preventDefault();
        setCollapsed(false);
        win.hidden = false;
        front(win);
        save();
      });
    }

    close.addEventListener("click", function () {
      win.hidden = true;
      save();
    });

    collapse.addEventListener("click", function () {
      setCollapsed(!win.classList.contains("collapsed"));
      save();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !win.hidden && win.classList.contains("front")) {
        win.hidden = true;
        save();
      }
    });

    win.addEventListener("pointerdown", function () {
      front(win);
    });

    title.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      var r = win.getBoundingClientRect();
      dx = e.clientX - r.left;
      dy = e.clientY - r.top;
      dragging = true;
      title.setPointerCapture(e.pointerId);
    });

    title.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var x = Math.min(Math.max(e.clientX - dx, 0), window.innerWidth - win.offsetWidth);
      var y = Math.min(Math.max(e.clientY - dy, 44), window.innerHeight - 30);
      win.style.left = x + "px";
      win.style.top = y + "px";
    });

    title.addEventListener("pointerup", function () {
      if (dragging) save();
      dragging = false;
    });

    title.addEventListener("pointercancel", function () {
      dragging = false;
    });
  });
})();

(function () {
  var win = document.getElementById("explorer-window");
  if (!win) return;
  if (window.self !== window.top) return;

  var frame = win.querySelector(".browser-frame");
  var input = win.querySelector(".browser-url");
  var form = win.querySelector(".browser-address");
  var back = win.querySelector('[data-action="back"]');
  var forward = win.querySelector('[data-action="forward"]');
  var links = win.querySelectorAll("[data-url]");
  var HOME = "home.html";
  var stack = [HOME];
  var index = 0;

  function normalize(value) {
    var v = value.trim();
    if (!v) return "";
    if (/^[\w\-./]+\.html?$/i.test(v)) return v;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(v)) v = "https://" + v;
    try {
      var u = new URL(v);
      if (u.protocol !== "http:" && u.protocol !== "https:") return "";
      return u.href;
    } catch (err) {
      return "";
    }
  }

  function sync() {
    back.disabled = index <= 0;
    forward.disabled = index >= stack.length - 1;
  }

  function show(url) {
    frame.src = url;
    input.value = url;
    sync();
  }

  function go(url) {
    if (stack[index] === url) {
      show(url);
      return;
    }
    stack = stack.slice(0, index + 1);
    stack.push(url);
    index = stack.length - 1;
    show(url);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var url = normalize(input.value);
    if (url) go(url);
  });

  back.addEventListener("click", function () {
    if (index > 0) {
      index--;
      show(stack[index]);
    }
  });

  forward.addEventListener("click", function () {
    if (index < stack.length - 1) {
      index++;
      show(stack[index]);
    }
  });

  links.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var url = btn.getAttribute("data-url");
      if (url.indexOf("http") === 0) url = normalize(url);
      if (url) go(url);
    });
  });

  frame.src = HOME;
  input.value = HOME;
  sync();
})();

(function () {
  if (window.self !== window.top) return;

  var win = document.getElementById("explorer-window");
  if (!win) return;

  var handle = win.querySelector(".browser-resize");
  var page = win.querySelector(".browser-page");
  var KEY = "explorer-size";
  var MIN_W = 360;
  var MIN_H = 120;
  var startX = 0;
  var startY = 0;
  var startW = 0;
  var startH = 0;
  var resizing = false;

  function save() {
    try {
      sessionStorage.setItem(KEY, JSON.stringify({
        width: win.style.width,
        height: page.style.height
      }));
    } catch (err) {}
  }

  function restore() {
    var data = null;
    try {
      data = JSON.parse(sessionStorage.getItem(KEY));
    } catch (err) {}
    if (!data) return;
    if (data.width) win.style.width = data.width;
    if (data.height) page.style.height = data.height;
  }

  restore();

  handle.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    startX = e.clientX;
    startY = e.clientY;
    startW = win.offsetWidth;
    startH = page.offsetHeight;
    resizing = true;
    handle.setPointerCapture(e.pointerId);
  });

  handle.addEventListener("pointermove", function (e) {
    if (!resizing) return;
    var r = win.getBoundingClientRect();
    var chrome = win.offsetHeight - page.offsetHeight;
    var maxW = window.innerWidth - r.left;
    var maxH = window.innerHeight - r.top - chrome;
    var w = Math.min(Math.max(startW + e.clientX - startX, MIN_W), Math.max(maxW, MIN_W));
    var h = Math.min(Math.max(startH + e.clientY - startY, MIN_H), Math.max(maxH, MIN_H));
    win.style.width = w + "px";
    page.style.height = h + "px";
  });

  handle.addEventListener("pointerup", function () {
    if (resizing) save();
    resizing = false;
  });

  handle.addEventListener("pointercancel", function () {
    resizing = false;
  });
})();

(function () {
  var box = document.getElementById("setting-click-sound");
  if (!box) return;

  var KEY = "setting-click-sound";

  try {
    box.checked = localStorage.getItem(KEY) !== "off";
  } catch (err) {}

  box.addEventListener("change", function () {
    try {
      localStorage.setItem(KEY, box.checked ? "on" : "off");
    } catch (err) {}
  });
})();

(function () {
  if (window.self !== window.top) return;

  var root = document.getElementById("music-window");
  var t = window.i18n.t;
  if (!root) return;

  var FOLDER = "music/";
  var tracks = [];
  var durations = [];
  var current = -1;
  var query = "";
  var shuffle = false;
  var repeat = false;
  var seeking = false;

  var audio = new Audio();
  audio.preload = "metadata";

  var rows = root.querySelector(".player-rows");
  var search = root.querySelector(".player-search");
  var titleEl = root.querySelector(".player-title");
  var subEl = root.querySelector(".player-sub");
  var elapsedEl = root.querySelector(".player-elapsed");
  var totalEl = root.querySelector(".player-total");
  var seek = root.querySelector(".player-seek");
  var volume = root.querySelector(".player-volume");
  var status = root.querySelector(".player-status");
  var playBtn = root.querySelector('[data-player="play"]');
  var prevBtn = root.querySelector('[data-player="prev"]');
  var nextBtn = root.querySelector('[data-player="next"]');
  var shuffleBtn = root.querySelector('[data-player="shuffle"]');
  var repeatBtn = root.querySelector('[data-player="repeat"]');

  function fmt(s) {
    if (!isFinite(s)) return "0:00";
    var m = Math.floor(s / 60);
    var sec = Math.floor(s % 60);
    return m + ":" + (sec < 10 ? "0" : "") + sec;
  }

    function fmtTotal(s) {
    var m = Math.floor(s / 60);
    var sec = Math.floor(s % 60);
    return t("player.timeFmt")
      .replace("{m}", m)
      .replace("{ss}", sec < 10 ? "0" + sec : sec)
      .replace("{s}", sec);
  }

  function parseName(file) {
    var name = file.replace(/\.mp3$/i, "").replace(/_/g, " ").trim();
    var artist = "";
    var title = name;
    var i = name.indexOf(" - ");
    if (i > 0) {
      artist = name.slice(0, i).trim();
      title = name.slice(i + 3).trim();
    }
    return {
      title: title,
      artist: artist,
      album: "",
      file: FOLDER + encodeURIComponent(file)
    };
  }

  function fromJson() {
    return fetch(FOLDER + "playlist.json", { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("no playlist");
      return r.json();
    });
  }

  function fromListing() {
    return fetch(FOLDER).then(function (r) {
      if (!r.ok) throw new Error("no listing");
      return r.text();
    }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, "text/html");
      var out = [];
      doc.querySelectorAll("a[href]").forEach(function (a) {
        var href = a.getAttribute("href").split("?")[0];
        if (/\.mp3$/i.test(href)) {
          out.push(decodeURIComponent(href.split("/").pop()));
        }
      });
      return out;
    });
  }

  function loadList() {
    return fromJson().catch(fromListing).catch(function () {
      return [];
    });
  }

    function updateStatus() {
    if (!tracks.length) {
      status.textContent = t("player.empty");
      return;
    }
    var total = 0;
    durations.forEach(function (d) {
      total += d || 0;
    });
    var n = tracks.length;
    var key = n === 1 ? "player.statusOne" : "player.statusMany";
    status.textContent = t(key)
      .replace("{n}", n)
      .replace("{time}", fmtTotal(total));
  }

  function render() {
    rows.innerHTML = "";
    tracks.forEach(function (t, i) {
      var hay = (t.title + " " + t.artist + " " + t.album).toLowerCase();
      if (query && hay.indexOf(query) === -1) return;
      var tr = document.createElement("tr");
      tr.dataset.index = i;
      if (i === current) tr.className = "selected";
      [String(i + 1), t.title, durations[i] ? fmt(durations[i]) : "", t.artist, t.album].forEach(function (text) {
        var td = document.createElement("td");
        td.textContent = text;
        tr.appendChild(td);
      });
      rows.appendChild(tr);
    });
    updateStatus();
  }

  function load(i) {
    current = i;
    audio.src = tracks[i].file;
    titleEl.textContent = tracks[i].title;
    subEl.textContent = tracks[i].artist + (tracks[i].album ? " - " + tracks[i].album : "");
    seek.value = 0;
    elapsedEl.textContent = "0:00";
    totalEl.textContent = "0:00";
    render();
  }

  function play(i) {
    if (!tracks.length) return;
    if (typeof i === "number" && i !== current) load(i);
    if (current === -1) load(0);
    audio.play().catch(function () {});
  }

  function next(auto) {
    if (!tracks.length) return;
    var n;
    if (shuffle && tracks.length > 1) {
      do {
        n = Math.floor(Math.random() * tracks.length);
      } while (n === current);
    } else {
      n = current + 1;
      if (n >= tracks.length) {
        if (auto && !repeat) {
          audio.pause();
          return;
        }
        n = 0;
      }
    }
    play(n);
  }

  function prev() {
    if (!tracks.length) return;
    if (current === -1) {
      play(0);
      return;
    }
    if (audio.currentTime > 3 || current === 0) {
      audio.currentTime = 0;
      return;
    }
    play(current - 1);
  }

  function readDurations() {
    tracks.forEach(function (t, i) {
      var a = new Audio();
      a.preload = "metadata";
      a.addEventListener("loadedmetadata", function () {
        durations[i] = a.duration;
        render();
      });
      a.src = t.file;
    });
  }

  playBtn.addEventListener("click", function () {
    if (audio.paused) play();
    else audio.pause();
  });

  prevBtn.addEventListener("click", prev);

  nextBtn.addEventListener("click", function () {
    next(false);
  });

  shuffleBtn.addEventListener("click", function () {
    shuffle = !shuffle;
    shuffleBtn.setAttribute("aria-pressed", shuffle ? "true" : "false");
  });

  repeatBtn.addEventListener("click", function () {
    repeat = !repeat;
    repeatBtn.setAttribute("aria-pressed", repeat ? "true" : "false");
  });

  rows.addEventListener("click", function (e) {
    var tr = e.target.closest("tr");
    if (!tr) return;
    play(parseInt(tr.dataset.index, 10));
  });

  search.addEventListener("input", function () {
    query = search.value.trim().toLowerCase();
    render();
  });

  volume.addEventListener("input", function () {
    audio.volume = parseFloat(volume.value);
  });

  seek.addEventListener("input", function () {
    seeking = true;
    if (isFinite(audio.duration)) {
      elapsedEl.textContent = fmt(audio.duration * seek.value / 100);
    }
  });

  seek.addEventListener("change", function () {
    if (isFinite(audio.duration)) {
      audio.currentTime = audio.duration * seek.value / 100;
    }
    seeking = false;
  });

  audio.addEventListener("loadedmetadata", function () {
    totalEl.textContent = fmt(audio.duration);
  });

  audio.addEventListener("timeupdate", function () {
    if (seeking || !isFinite(audio.duration)) return;
    seek.value = audio.currentTime / audio.duration * 100;
    elapsedEl.textContent = fmt(audio.currentTime);
  });

  audio.addEventListener("play", function () {
    playBtn.classList.add("playing");
    playBtn.setAttribute("aria-label", "pause");
  });

  audio.addEventListener("pause", function () {
    playBtn.classList.remove("playing");
    playBtn.setAttribute("aria-label", "play");
  });

  audio.addEventListener("ended", function () {
    playBtn.classList.remove("playing");
    next(true);
  });

 titleEl.textContent = t("player.notPlaying");

document.addEventListener("i18n-change", function () {
  if (current === -1) titleEl.textContent = t("player.notPlaying");
  updateStatus();
});

  loadList().then(function (names) {
    names.sort(function (a, b) {
      return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
    });
    tracks = names.map(parseName);
    durations = [];
    render();
    readDurations();
  });
})();