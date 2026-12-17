(function () {
  const videoEl = document.getElementById("tvPlayer");
  const overlayEl = document.getElementById("playerOverlay");
  const titleEl = document.getElementById("nowPlayingTitle");
  const groupEl = document.getElementById("nowPlayingGroup");
  const messageEl = document.getElementById("nowPlayingMessage");
  const statusBarEl = document.getElementById("statusBar");

  let overlayTimer = null;
  let currentChannel = null;

  function setStatus(text) {
    if (statusBarEl) {
      statusBarEl.textContent = text;
    }
  }

  function showOverlay(title, group, message, autoHideMs = 4500) {
    titleEl.textContent = title;
    groupEl.textContent = group || "General";
    messageEl.textContent = message || "";
    overlayEl.classList.remove("hidden");

    clearTimeout(overlayTimer);
    if (autoHideMs > 0) {
      overlayTimer = setTimeout(() => {
        overlayEl.classList.add("hidden");
      }, autoHideMs);
    }
  }

  function playChannel(channel) {
    if (!channel || !channel.url) {
      showOverlay("Sin enlace", "Error", "Este canal no tiene una URL válida.", 0);
      return;
    }

    currentChannel = channel;
    setStatus(`Cargando: ${channel.name}`);
    showOverlay(channel.name, channel.group, "Conectando con la transmisión...", 0);

    try {
      videoEl.pause();
      videoEl.removeAttribute("src");
      videoEl.src = channel.url;
      videoEl.load();

      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.catch(() => {
          showOverlay(
            channel.name,
            channel.group,
            "Presiona OK o Reproducir para iniciar el video.",
            0
          );
        });
      }
    } catch (err) {
      setStatus(`Error al iniciar ${channel.name}`);
      showOverlay(channel.name, channel.group, "No se pudo abrir el flujo de video.", 0);
    }
  }

  function toggleFullscreen() {
    const target = document.getElementById("app") || document.documentElement;
    if (!document.fullscreenElement) {
      if (target.requestFullscreen) {
        target.requestFullscreen().catch(() => {});
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  videoEl.addEventListener("playing", () => {
    if (!currentChannel) return;
    setStatus(`En vivo: ${currentChannel.name}`);
    showOverlay(currentChannel.name, currentChannel.group, "Reproduciendo", 3500);
  });

  videoEl.addEventListener("waiting", () => {
    if (!currentChannel) return;
    setStatus(`Almacenando búfer: ${currentChannel.name}`);
  });

  videoEl.addEventListener("error", () => {
    if (!currentChannel) return;
    setStatus(`Sin señal: ${currentChannel.name}`);
    showOverlay(
      currentChannel.name,
      currentChannel.group,
      "El enlace no está disponible o no es compatible con este reproductor.",
      0
    );
  });

  window.MequePlayer = {
    playChannel,
    toggleFullscreen,
    setStatus
  };
})();