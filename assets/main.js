// Shared navigation, reveal effects and contact form behaviour.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    const icon = menuButton.querySelector("i");
    if (icon) icon.className = isOpen ? "ri-close-line" : "ri-menu-3-line";
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      const icon = menuButton.querySelector("i");
      if (icon) icon.className = "ri-menu-3-line";
    });
  });
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}

document.querySelectorAll("#year").forEach(node => {
  node.textContent = new Date().getFullYear();
});

const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`${data.get("subject")} — ${data.get("name")}`);
    const body = encodeURIComponent(
      `Hello Kelech,\n\n${data.get("message")}\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}`
    );
    window.location.href = `mailto:hello@kelech.me?subject=${subject}&body=${body}`;
  });
}
