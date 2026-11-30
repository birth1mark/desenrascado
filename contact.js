/* desenrascado.pt | Minimal anti-spam email reveal & clipboard helper */
(() => {
  const decodeEmail = () =>
    atob("aGk=") + String.fromCharCode(64) + atob("YmlydGgxbWFyay5jb20=");

  const showToast = (msg) => {
    let toast = document.getElementById("contact-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "contact-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => toast.classList.remove("show"), 3500);
  };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-contact]");
    if (!btn) return;
    const addr = decodeEmail();
    const prefix = btn.getAttribute("data-toast-prefix") || "Email copiado: ";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(addr).then(
        () => showToast(prefix + addr),
        () => {}
      );
    }
    window.location.href = atob("bWFpbHRvOg==") + addr;
  });
})();
