// Scale the fixed 1920px design stage to fit the viewport width.
// Keeps the layout pixel-faithful while never overflowing horizontally.
(function () {
  var DESIGN_WIDTH = 1920;
  var stage = document.querySelector(".stage");
  var frame = document.getElementById("frame");
  if (!stage || !frame) return;

  function fit() {
    var scale = Math.min(1, window.innerWidth / DESIGN_WIDTH);
    stage.style.transform = "scale(" + scale + ")";
    // Collapse the frame to the scaled height so there's no empty space below.
    frame.style.height = stage.offsetHeight * scale + "px";
  }

  fit();
  window.addEventListener("resize", fit);
  window.addEventListener("load", fit); // re-fit once images settle
})();
