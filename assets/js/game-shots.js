(function () {
  "use strict";
  var buttons = document.querySelectorAll(".game-picker [data-shot]");
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      buttons.forEach(function (other) {
        var on = other === button;
        other.setAttribute("aria-pressed", String(on));
        document.getElementById(other.dataset.shot).hidden = !on;
      });
    });
  });
})();
