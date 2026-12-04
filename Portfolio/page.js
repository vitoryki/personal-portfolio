(function () {
  var KEY = "setting-click-sound";
  var src = "mouseclick.mp3";

  function soundOn() {
    try {
      return localStorage.getItem(KEY) !== "off";
    } catch (err) {
      return true;
    }
  }

  var preload = new Audio(src);
  preload.preload = "auto";

  document.addEventListener("pointerdown", function () {
    if (!soundOn()) return;
    var s = new Audio(src);
    s.play().catch(function () {});
  });
})();