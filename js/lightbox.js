(function () {
  let overlay = null;
  let initialized = false;

  function ensureLightbox() {
    if (overlay) return overlay;

    overlay = document.createElement("div");
    overlay.id = "lightbox";
    overlay.className = "lightbox";
    overlay.hidden = true;
    overlay.innerHTML = `
      <button type="button" class="lightbox-close" aria-label="Kapat">&times;</button>
      <figure class="lightbox-inner">
        <img class="lightbox-img" alt="">
        <figcaption class="lightbox-caption"></figcaption>
      </figure>
    `;
    document.body.appendChild(overlay);
    return overlay;
  }

  function openLightbox(src, caption) {
    const box = ensureLightbox();
    const img = box.querySelector(".lightbox-img");
    const cap = box.querySelector(".lightbox-caption");

    img.src = src;
    img.alt = caption || "";
    cap.textContent = caption || "";
    cap.hidden = !caption;

    box.hidden = false;
    document.body.classList.add("lightbox-open");
    box.querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    document.body.classList.remove("lightbox-open");
    const img = overlay.querySelector(".lightbox-img");
    img.removeAttribute("src");
  }

  function initLightbox() {
    if (initialized) return;
    initialized = true;
    ensureLightbox();

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-lightbox-src]");
      if (trigger) {
        event.preventDefault();
        openLightbox(trigger.dataset.lightboxSrc, trigger.dataset.lightboxCaption || "");
        return;
      }

      if (event.target.closest(".lightbox-close") || event.target.classList.contains("lightbox")) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeLightbox();
    });
  }

  window.initLightbox = initLightbox;
})();
