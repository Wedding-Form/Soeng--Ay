document.addEventListener("DOMContentLoaded", function () {
  const openInvitationBtn =
    document.getElementById("openInvitationBtn") ||
    document.getElementById("openBtn");
  const coverPage = document.getElementById("coverPage");
  const mainContent = document.getElementById("mainContent");
  const weddingAudio = document.getElementById("weddingMusic");
  const aboutSection = document.getElementById("weddingAbout");

  if (openInvitationBtn) {
    openInvitationBtn.addEventListener("click", function () {
      if (weddingAudio) {
        weddingAudio.currentTime = 0;
        weddingAudio.play().catch((error) => {
          console.log("Audio play error:", error);
        });
      }

      if (coverPage) {
        coverPage.classList.add("fade-soft");
      }

      setTimeout(() => {
        if (coverPage) coverPage.style.display = "none";

        if (mainContent) {
          mainContent.style.display = "block";
          setTimeout(() => {
            mainContent.classList.add("fade-in-soft");
            if (typeof AOS !== "undefined") {
              AOS.refresh();
            }
            observeCoupleBg();
          }, 50);
        }

        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 900);
    });
  }

  function observeCoupleBg() {
    if (!aboutSection) return;

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const mainVisible =
              mainContent && getComputedStyle(mainContent).display !== "none";
            aboutSection.classList.toggle(
              "couple-bg-active",
              mainVisible && entry.isIntersecting,
            );
          });
        },
        { threshold: 0.05 },
      );
      observer.observe(aboutSection);
    } else {
      const onScroll = () => {
        const mainVisible =
          mainContent && getComputedStyle(mainContent).display !== "none";
        const rect = aboutSection.getBoundingClientRect();
        const active =
          mainVisible && rect.top < window.innerHeight && rect.bottom > 0;
        aboutSection.classList.toggle("couple-bg-active", active);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  observeCoupleBg();
});
