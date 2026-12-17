// js/remote.js
window.MequeRemote = (() => {
  let focusedIndex = 0;

  function getFocusableElements() {
    return Array.from(document.querySelectorAll(".focusable")).filter((el) => {
      const style = window.getComputedStyle(el);
      return style.display !== "none" && style.visibility !== "hidden" && !el.disabled;
    });
  }

  function focusElementAt(index) {
    const elements = getFocusableElements();
    if (!elements.length) return;

    focusedIndex = ((index % elements.length) + elements.length) % elements.length;
    const target = elements[focusedIndex];
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });

    elements.forEach((el, i) => {
      el.classList.toggle("tv-focused", i === focusedIndex);
    });
  }

  function moveSpatial(direction) {
    const elements = getFocusableElements();
    if (!elements.length) return;

    const currentEl = document.activeElement && elements.includes(document.activeElement)
      ? document.activeElement
      : elements[focusedIndex] || elements[0];

    const currentRect = currentEl.getBoundingClientRect();
    const cx = currentRect.left + currentRect.width / 2;
    const cy = currentRect.top + currentRect.height / 2;

    let bestCandidate = null;
    let bestScore = Infinity;

    elements.forEach((el, idx) => {
      if (el === currentEl) return;
      const r = el.getBoundingClientRect();
      const tx = r.left + r.width / 2;
      const ty = r.top + r.height / 2;
      const dx = tx - cx;
      const dy = ty - cy;

      let valid = false;
      if (direction === "ArrowRight" && dx > 8) valid = true;
      if (direction === "ArrowLeft" && dx < -8) valid = true;
      if (direction === "ArrowDown" && dy > 8) valid = true;
      if (direction === "ArrowUp" && dy < -8) valid = true;

      if (!valid) return;

      // Prioriza alineación en el eje perpendicular y cercanía en el eje de movimiento
      const primaryDist = (direction === "ArrowLeft" || direction === "ArrowRight") ? Math.abs(dx) : Math.abs(dy);
      const secondaryDist = (direction === "ArrowLeft" || direction === "ArrowRight") ? Math.abs(dy) : Math.abs(dx);
      const score = primaryDist + secondaryDist * 2.5;

      if (score < bestScore) {
        bestScore = score;
        bestCandidate = { el, idx };
      }
    });

    if (bestCandidate) {
      focusElementAt(bestCandidate.idx);
    } else if (direction === "ArrowRight" || direction === "ArrowDown") {
      focusElementAt(focusedIndex + 1);
    } else if (direction === "ArrowLeft" || direction === "ArrowUp") {
      focusElementAt(focusedIndex - 1);
    }
  }

  function syncFocusToActiveChannel() {
    const activeCard = document.querySelector(".channel-card.playing");
    if (!activeCard) return;
    const elements = getFocusableElements();
    const idx = elements.indexOf(activeCard);
    if (idx !== -1) {
      focusedIndex = idx;
      activeCard.classList.add("tv-focused");
    }
  }

  function toggleFullscreen() {
    const video = document.getElementById("tv-video");
    const target = video ? video.parentElement || video : document.documentElement;
    if (!document.fullscreenElement) {
      target.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function handleKeyDown(e) {
    const key = e.key;
    const keyCode = e.keyCode;

    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(key)) {
      e.preventDefault();
      moveSpatial(key);
      return;
    }

    if (key === "Enter" || keyCode === 13) {
      const active = document.activeElement;
      if (active && active.classList.contains("focusable")) {
        e.preventDefault();
        active.click();
      }
      return;
    }

    // Subir / bajar canal desde control remoto o teclado
    if (key === "ChannelUp" || key === "PageUp" || key === "+" || keyCode === 427 || keyCode === 33) {
      e.preventDefault();
      window.MequePlayer?.nextChannel();
      return;
    }

    if (key === "ChannelDown" || key === "PageDown" || key === "-" || keyCode === 428 || keyCode === 34) {
      e.preventDefault();
      window.MequePlayer?.prevChannel();
      return;
    }

    // Pantalla completa con F o botón rojo/verde según teclado
    if (key === "f" || key === "F") {
      e.preventDefault();
      toggleFullscreen();
      return;
    }

    // Atrás / Escape (webOS keyCode 461, Android Back keyCode 4 / Escape)
    if (key === "Escape" || keyCode === 461 || keyCode === 27) {
      const video = document.getElementById("tv-video");
      if (document.fullscreenElement) {
        e.preventDefault();
        document.exitFullscreen?.().catch(() => {});
      } else if (video && video.paused) {
        video.play().catch(() => {});
      }
    }
  }

  function init() {
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("focusin", (e) => {
      const elements = getFocusableElements();
      const idx = elements.indexOf(e.target);
      if (idx !== -1) {
        focusedIndex = idx;
        elements.forEach((el, i) => el.classList.toggle("tv-focused", i === idx));
      }
    });

    setTimeout(() => focusElementAt(0), 100);
  }

  return {
    init,
    focusElementAt,
    syncFocusToActiveChannel,
    toggleFullscreen
  };
})();

document.addEventListener("DOMContentLoaded", () => {
  window.MequeRemote.init();
});