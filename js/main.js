/* foundation — nav toggle, scroll reveals, goal gauge, wallet copy */

(() => {
  // mobile nav
  const toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll(".site-nav a").forEach((a) =>
      a.addEventListener("click", () => {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // scroll reveals
  const revealables = document.querySelectorAll(".scroll-reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealables.forEach((el) => io.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add("in"));
  }

  // goal gauge — single source of truth for the first goal
  const GOAL_USD = 10000;
  const RAISED_USD = 0; // update by hand as contributions arrive

  const fill = document.querySelector("[data-goal-fill]");
  const raisedEl = document.querySelector("[data-goal-raised]");
  const pctEl = document.querySelector("[data-goal-pct]");
  if (fill) {
    const pct = Math.min(100, (RAISED_USD / GOAL_USD) * 100);
    const fmt = (n) => "$" + n.toLocaleString("en-US");
    if (raisedEl) raisedEl.textContent = fmt(RAISED_USD) + " RAISED";
    if (pctEl) pctEl.textContent = pct.toFixed(0) + "% OF " + fmt(GOAL_USD);
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              fill.style.width = pct + "%";
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      io.observe(fill.parentElement);
    } else {
      fill.style.width = pct + "%";
    }
  }

  // crypto wallet copy buttons
  const copyText = (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();

    return copied
      ? Promise.resolve()
      : Promise.reject(new Error("Clipboard unavailable"));
  };

  document.querySelectorAll("[data-wallet-copy]").forEach((button) => {
    const card = button.closest("[data-wallet-card]");
    const addressEl = card?.querySelector("[data-wallet-address]");
    const getAddress = () =>
      (addressEl?.dataset.walletAddress || addressEl?.textContent || "").trim();

    const address = getAddress();
    const pending = !address || /wallet pending/i.test(address);
    button.disabled = pending;
    card?.classList.toggle("is-pending", pending);
    if (pending) return;

    const initialLabel = button.textContent;
    button.addEventListener("click", async () => {
      try {
        await copyText(getAddress());
        button.textContent = "COPIED";
        button.dataset.copyState = "done";
      } catch {
        button.textContent = "FAILED";
        button.dataset.copyState = "error";
      }

      window.setTimeout(() => {
        button.textContent = initialLabel;
        delete button.dataset.copyState;
      }, 1600);
    });
  });
})();
