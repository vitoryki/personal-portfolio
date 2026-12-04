(function () {
  var KEY = "setting-language";
  var DEFAULT = "en";

  var LOCALES = {
  en: "en-US",
  pt: "pt-BR",
  ja: "ja-JP",
  fr: "fr-CA"
};

  var dict = {
    en: {
      "menu.about": "about this page",
      "menu.contact": "contact me",
      "menu.contactItem": "contact me",
      "menu.help": "help",
      "menu.helpItem": "help",
      "win.music": "music",
      "win.settings": "settings",
      "win.about": "about this page",
      "win.contact": "contact me",
      "win.help": "help",
      "contact.email": "e-mail:",
      "settings.general": "general",
      "settings.clickSound": "mouse click sound",
      "settings.language": "language",
      "browser.back": "back",
      "browser.forward": "forward",
      "browser.home": "home",
      "browser.projects": "projects",
      "browser.address": "address:",
      "browser.go": "Go",
      "browser.now": "à la une",
      "player.source": "source",
      "player.library": "library",
      "player.search": "search",
      "player.shuffle": "shuffle",
      "player.repeat": "repeat",
      "player.song": "song",
      "player.time": "time",
      "player.artist": "artist",
      "player.album": "album",
      "player.notPlaying": "not playing",
      "player.empty": "no songs found. add .mp3 files to the music folder.",
      "player.statusOne": "{n} song, {time} total time",
"player.statusMany": "{n} songs, {time} total time",
"player.timeFmt": "{m}:{ss}",
      "about.text": "Inspired by mac OS 8 and 9 and other early 2000s operating systems. Made with HTML, CSS and JS.<br>By Vitor Guilherme.",
      "help.text": "internet explorer: use it to see the pages \"home\", \"projects\" and \"à la une\".<br>music: a lil' music player for ya' with hand-picked songs ;D<br>settings: you can use to enable/disable things like the mouse click sound.",
      "post.by": "Vitor at",
      "now.title": "now",
      "now.recent": "&gt; Recent posts"
    },
    pt: {
      "menu.about": "sobre esta página",
      "menu.contact": "fale comigo",
      "menu.contactItem": "fale comigo",
      "menu.help": "ajuda",
      "menu.helpItem": "ajuda",
      "win.music": "música",
      "win.settings": "configurações",
      "win.about": "sobre esta página",
      "win.contact": "fale comigo",
      "win.help": "ajuda",
      "contact.email": "e-mail:",
      "settings.general": "geral",
      "settings.clickSound": "som de clique do mouse",
      "settings.language": "idioma",
      "browser.back": "voltar",
      "browser.forward": "avançar",
      "browser.home": "início",
      "browser.projects": "projetos",
      "browser.address": "endereço:",
      "browser.go": "Ir",
      "browser.now": "à la une",
      "player.source": "fonte",
      "player.library": "biblioteca",
      "player.search": "buscar",
      "player.shuffle": "aleatório",
      "player.repeat": "repetir",
      "player.song": "música",
      "player.time": "tempo",
      "player.artist": "artista",
      "player.album": "álbum",
      "player.notPlaying": "nada tocando",
      "player.empty": "nenhuma música encontrada. adicione arquivos .mp3 na pasta music.",
      "player.statusOne": "{n} música, {time} de duração total",
"player.statusMany": "{n} músicas, {time} de duração total",
"player.timeFmt": "{m}:{ss}",
      "about.text": "Inspirado no Mac OS 8 e 9 e em outros sistemas operacionais do início dos anos 2000. Feito com HTML, CSS e JS.<br>Por Vitor Guilherme.",
      "help.text": "internet explorer: use para ver as páginas \"início\", \"projetos\" e \"à la une\" (tipo um blog).<br>música: um pequeno music player com músicas escolhidas a dedo ;D<br>configurações: use para ativar ou desativar coisas como o som de clique do mouse e escolher idiomas.",
      "post.by": "Vitor às",
      "now.title": "agora",
      "now.recent": "&gt; Posts recentes"
    },
    ja: {
      "menu.about": "このページについて",
      "menu.contact": "連絡先",
      "menu.contactItem": "連絡先",
      "menu.help": "ヘルプ",
      "menu.helpItem": "ヘルプ",
      "win.music": "ミュージック",
      "win.settings": "設定",
      "win.about": "このページについて",
      "win.contact": "連絡先",
      "win.help": "ヘルプ",
      "contact.email": "メール:",
      "settings.general": "一般",
      "settings.clickSound": "マウスのクリック音",
      "settings.language": "言語",
      "browser.back": "戻る",
      "browser.forward": "進む",
      "browser.home": "ホームページ",
      "browser.projects": "個人プロジェクト",
      "browser.address": "アドレス:",
      "browser.go": "移動",
      "browser.now": "近況",
      "player.source": "ソース",
      "player.library": "ライブラリ",
      "player.search": "検索",
      "player.shuffle": "シャッフル",
      "player.repeat": "リピート",
      "player.song": "曲名",
      "player.time": "時間",
      "player.artist": "アーティスト",
      "player.album": "アルバム",
      "player.notPlaying": "再生していません",
      "player.empty": "曲が見つかりません。musicフォルダに.mp3ファイルを追加してください。",
      "player.statusOne": "{n}曲、合計{time}",
"player.statusMany": "{n}曲、合計{time}",
"player.timeFmt": "{m}分{s}秒",
      "about.text": "Mac OS 8/9 や 2000年代初期の OS に着想を得ました。HTML、CSS、JS で作っています。<br>Vitor Guilherme 制作。",
      "help.text": "internet explorer: 「ホーム」「プロジェクト」「à la une（自分のニュース）」のページを見るときに使います。<br>ミュージック: 厳選した曲が入った小さな音楽プレーヤーです ;D<br>設定: マウスのクリック音などのオン/オフを切り替えられます。",
      "post.by": "ビトル",
      "now.title": "いま",
      "now.recent": "&gt; 最近の投稿"
    },
        fr: {
      "menu.about": "à propos de cette page",
      "menu.contact": "me contacter",
      "menu.contactItem": "me contacter",
      "menu.help": "aide",
      "menu.helpItem": "aide",
      "win.music": "musique",
      "win.settings": "paramètres",
      "win.about": "à propos de cette page",
      "win.contact": "me contacter",
      "win.help": "aide",
      "contact.email": "courriel\u00a0:",
      "settings.general": "général",
      "settings.clickSound": "son de clic de la souris",
      "settings.language": "langue",
      "browser.back": "précédent",
      "browser.forward": "suivant",
      "browser.home": "accueil",
      "browser.projects": "projets",
      "browser.address": "adresse\u00a0:",
      "browser.go": "Aller",
      "browser.now": "à la une",
      "player.source": "source",
      "player.library": "bibliothèque",
      "player.search": "rechercher",
      "player.shuffle": "aléatoire",
      "player.repeat": "répéter",
      "player.song": "titre",
      "player.time": "durée",
      "player.artist": "artiste",
      "player.album": "album",
      "player.notPlaying": "aucune lecture",
      "player.empty": "aucune chanson trouvée. ajoutez des fichiers .mp3 dans le dossier music.",
      "player.statusOne": "{n} chanson, {time} au total",
      "player.statusMany": "{n} chansons, {time} au total",
      "player.timeFmt": "{m}:{ss}",
      "about.text": "Inspiré de Mac OS 8 et 9 et d'autres systèmes d'exploitation du début des années 2000. Fait avec HTML, CSS et JS.<br>Par Vitor Guilherme.",
      "help.text": "internet explorer\u00a0: sert à consulter les pages «\u00a0accueil\u00a0», «\u00a0projets\u00a0» et «\u00a0à la une\u00a0» (un peu comme un blogue).<br>musique\u00a0: un petit lecteur de musique avec des chansons choisies à la main ;D<br>paramètres\u00a0: permet d'activer ou de désactiver des choses comme le son de clic de la souris, et de choisir la langue.",
      "post.by": "Vitor à",
      "now.title": "en ce moment",
      "now.recent": "&gt; Publications récentes"
    }
  };

  function stored() {
    try {
      return localStorage.getItem(KEY);
    } catch (err) {
      return null;
    }
  }

  function detect() {
    var saved = stored();
    if (saved && dict[saved]) return saved;
    var nav = (navigator.language || DEFAULT).slice(0, 2).toLowerCase();
    return dict[nav] ? nav : DEFAULT;
  }

  var lang = detect();

  function t(key) {
    var d = dict[lang] || {};
    if (d[key] !== undefined) return d[key];
    var f = dict[DEFAULT];
    return f[key] !== undefined ? f[key] : key;
  }

  function applyBlocks(root) {
    var parents = [];
    root.querySelectorAll("[data-lang]").forEach(function (el) {
      if (parents.indexOf(el.parentNode) === -1) parents.push(el.parentNode);
    });
    parents.forEach(function (p) {
      var kids = Array.prototype.filter.call(p.children, function (c) {
        return c.hasAttribute("data-lang");
      });
      var has = kids.some(function (c) {
        return c.getAttribute("data-lang") === lang;
      });
      var use = has ? lang : DEFAULT;
      kids.forEach(function (c) {
        c.hidden = c.getAttribute("data-lang") !== use;
      });
    });
  }

  function apply() {
    var root = document;
    document.documentElement.lang = lang;

    root.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n"));
    });

    root.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":");
        if (p.length === 2) el.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });

    root.querySelectorAll("[data-time]").forEach(function (el) {
      var d = new Date(el.getAttribute("data-time"));
      var loc = LOCALES[lang] || lang;
      var time = d.toLocaleTimeString(loc, { hour: "numeric", minute: "2-digit" });
      var date = d.toLocaleDateString(loc, { year: "numeric", month: "short", day: "numeric" });
      el.textContent = "> " + t("post.by") + " " + time + " · " + date;
    });

    applyBlocks(root);

    var select = document.getElementById("setting-language");
    if (select) select.value = lang;

    document.dispatchEvent(new CustomEvent("i18n-change"));
  }

  function set(next) {
    if (!dict[next]) return;
    lang = next;
    try {
      localStorage.setItem(KEY, next);
    } catch (err) {}
    apply();
  }

  window.addEventListener("storage", function (e) {
    if (e.key !== KEY) return;
    lang = detect();
    apply();
  });

  var select = document.getElementById("setting-language");
  if (select) {
    select.addEventListener("change", function () {
      set(select.value);
    });
  }

  window.i18n = {
    t: t,
    set: set,
    get: function () {
      return lang;
    }
  };

  apply();
})();