// js/channels.js
const MEQUE_CHANNELS = [
  {
    id: "ch-1",
    number: 1,
    name: "MEQUE Kids TV",
    category: "Infantil",
    logo: "https://via.placeholder.com/160x90/1e293b/ffffff?text=MEQUE+KIDS",
    url: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
    description: "Canciones educativas, cuentos en 3D y aventuras para niños."
  },
  {
    id: "ch-2",
    number: 2,
    name: "Yailen y Amigos",
    category: "Infantil",
    logo: "https://via.placeholder.com/160x90/0f172a/38bdf8?text=YAILEN+TV",
    url: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
    description: "Aprende jugando, rondas y sonidos de los animales."
  },
  {
    id: "ch-3",
    number: 3,
    name: "Tambora y Caribe",
    category: "Cultura",
    logo: "https://via.placeholder.com/160x90/1e1b4b/facc15?text=CARIBE+TV",
    url: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
    description: "Tradiciones, relatos del río y música folclórica."
  },
  {
    id: "ch-4",
    number: 4,
    name: "MEQUE Música",
    category: "Música",
    logo: "https://via.placeholder.com/160x90/172554/4ade80?text=MUSICA+TV",
    url: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
    description: "Especiales musicales, villancicos y ritmos en vivo."
  }
];

const MequePlayer = (() => {
  let currentIndex = 0;
  let activeCategory = "Todos";
  let hlsInstance = null;

  const getVideoEl = () => document.getElementById("tv-video");
  const getListEl = () => document.getElementById("channel-list");
  const getTitleEl = () => document.getElementById("now-playing-title");
  const getDescEl = () => document.getElementById("now-playing-desc");
  const getBadgeEl = () => document.getElementById("now-playing-number");

  function getFilteredChannels() {
    if (activeCategory === "Todos") return MEQUE_CHANNELS;
    return MEQUE_CHANNELS.filter((ch) => ch.category === activeCategory);
  }

  function playStream(url) {
    const video = getVideoEl();
    if (!video || !url) return;

    if (hlsInstance) {
      hlsInstance.destroy();
      hlsInstance = null;
    }

    const isHls = url.includes(".m3u8");
    if (isHls && window.Hls && window.Hls.isSupported()) {
      hlsInstance = new window.Hls({ enableWorker: true });
      hlsInstance.loadSource(url);
      hlsInstance.attachMedia(video);
      hlsInstance.on(window.Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });
    } else {
      video.src = url;
      video.play().catch(() => {});
    }
  }

  function selectChannelByIndex(index, filtered = getFilteredChannels()) {
    if (!filtered.length) return;
    currentIndex = ((index % filtered.length) + filtered.length) % filtered.length;
    const channel = filtered[currentIndex];

    if (getTitleEl()) getTitleEl().textContent = channel.name;
    if (getDescEl()) getDescEl().textContent = channel.description || "";
    if (getBadgeEl()) getBadgeEl().textContent = `CH ${String(channel.number).padStart(2, "0")}`;

    playStream(channel.url);
    renderChannels();
    if (window.MequeRemote) {
      window.MequeRemote.syncFocusToActiveChannel();
    }
  }

  function nextChannel() {
    const filtered = getFilteredChannels();
    selectChannelByIndex(currentIndex + 1, filtered);
  }

  function prevChannel() {
    const filtered = getFilteredChannels();
    selectChannelByIndex(currentIndex - 1, filtered);
  }

  function setCategory(category) {
    activeCategory = category;
    currentIndex = 0;
    renderCategories();
    renderChannels();
    const filtered = getFilteredChannels();
    if (filtered.length) {
      selectChannelByIndex(0, filtered);
    }
  }

  function renderCategories() {
    const container = document.getElementById("category-bar");
    if (!container) return;

    const categories = ["Todos", ...new Set(MEQUE_CHANNELS.map((c) => c.category))];
    container.innerHTML = "";

    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `focusable category-btn ${cat === activeCategory ? "active" : ""}`;
      btn.textContent = cat;
      btn.dataset.category = cat;
      btn.addEventListener("click", () => setCategory(cat));
      container.appendChild(btn);
    });
  }

  function renderChannels() {
    const list = getListEl();
    if (!list) return;

    const filtered = getFilteredChannels();
    list.innerHTML = "";

    filtered.forEach((channel, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `focusable channel-card ${idx === currentIndex ? "playing" : ""}`;
      card.dataset.index = String(idx);
      card.innerHTML = `
        <img src="${channel.logo}" alt="${channel.name}" class="channel-logo" loading="lazy" />
        <div class="channel-meta">
          <span class="channel-num">CH ${String(channel.number).padStart(2, "0")}</span>
          <strong class="channel-name">${channel.name}</strong>
          <span class="channel-cat">${channel.category}</span>
        </div>
      `;
      card.addEventListener("click", () => selectChannelByIndex(idx, filtered));
      list.appendChild(card);
    });
  }

  function init() {
    renderCategories();
    renderChannels();
    const filtered = getFilteredChannels();
    if (filtered.length) {
      selectChannelByIndex(0, filtered);
    }
  }

  return {
    init,
    selectChannelByIndex,
    nextChannel,
    prevChannel,
    setCategory,
    getFilteredChannels
  };
})();

document.addEventListener("DOMContentLoaded", () => {
  MequePlayer.init();
});