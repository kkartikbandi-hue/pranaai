document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header");
  const menuButton = header?.querySelector("button.md\\:hidden");

  if (!header || !menuButton) return;

  menuButton.setAttribute("type", "button");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-controls", "mobile-menu");
  menuButton.setAttribute("aria-label", "Open navigation menu");

  const menu = document.createElement("nav");
  menu.id = "mobile-menu";
  menu.className = "hidden md:hidden border-t border-white/10 bg-slate-950/95 px-6 py-5";
  menu.innerHTML = `
    <div class="flex flex-col gap-2">
      <a class="px-3 py-3 rounded text-sm uppercase tracking-wide text-slate-200 hover:bg-white/5" href="index.html">Home</a>
      <a class="px-3 py-3 rounded text-sm uppercase tracking-wide text-slate-200 hover:bg-white/5" href="web-development.html">Web Development</a>
      <a class="px-3 py-3 rounded text-sm uppercase tracking-wide text-slate-200 hover:bg-white/5" href="ai-receptionist.html">AI Receptionist</a>
      <a class="px-3 py-3 rounded text-sm uppercase tracking-wide text-slate-200 hover:bg-white/5" href="seo-services.html">SEO Services</a>
      <a class="px-3 py-3 rounded text-sm uppercase tracking-wide text-slate-200 hover:bg-white/5" href="whatsapp-automation.html">WhatsApp Automation</a>
      <a class="px-3 py-3 rounded text-sm uppercase tracking-wide text-slate-200 hover:bg-white/5" href="pricing.html">Pricing</a>
      <a class="px-3 py-3 rounded text-sm uppercase tracking-wide text-slate-200 hover:bg-white/5" href="contact.html">Contact</a>
      <div class="grid grid-cols-2 gap-3 pt-3">
        <a class="rounded bg-primary px-4 py-3 text-center text-sm font-bold uppercase text-on-primary" href="tel:+919175324827">Call Now</a>
        <a class="rounded border border-[#25D366]/70 px-4 py-3 text-center text-sm font-bold uppercase text-[#25D366]" href="https://wa.me/919175324827" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
    </div>
  `;

  header.appendChild(menu);

  menuButton.addEventListener("click", () => {
    const isOpen = !menu.classList.contains("hidden");
    menu.classList.toggle("hidden", isOpen);
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  });
});
