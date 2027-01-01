
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle =
    document.getElementById("menu-toggle") ||
    document.getElementById("menuToggle");

  const navigation =
    document.getElementById("navigation-list") ||
    document.getElementById("nav-links") ||
    document.getElementById("navLinks");

  if (menuToggle && navigation) {
    const closeNavigation = () => {
      navigation.classList.remove("show");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      menuToggle.textContent = "☰";
    };

    const openNavigation = () => {
      navigation.classList.add("show");
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Close navigation menu");
      menuToggle.textContent = "✕";
    };

    menuToggle.addEventListener("click", () => {
      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        closeNavigation();
      } else {
        openNavigation();
      }
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNavigation);
    });

    document.addEventListener("click", (event) => {
      if (
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeNavigation();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeNavigation();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        closeNavigation();
      }
    });
  }

  const menuFilters = document.querySelector(".menu-filters");
  const menuButtons = document.querySelectorAll(
    ".menu-filters [data-filter]"
  );
  const menuSections = document.querySelectorAll(".menu-section");

  if (menuFilters && menuButtons.length && menuSections.length) {
    menuFilters.hidden = false;

    menuButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selectedCategory = button.dataset.filter;

        menuButtons.forEach((item) => {
          item.setAttribute(
            "aria-pressed",
            String(item === button)
          );
        });

        menuSections.forEach((section) => {
          section.hidden =
            selectedCategory !== "all" &&
            section.id !== selectedCategory;
        });
      });
    });
  }

  const reservationForm =
    document.getElementById("reservationForm");

  const successMessage =
    document.getElementById("successMessage");

  const successText =
    document.getElementById("successText");

  const newReservationButton =
    document.getElementById("newReservation");

  const reservationDate =
    document.getElementById("date");

  if (reservationDate) {
    const today = new Date();

    const localToday = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0")
    ].join("-");

    reservationDate.min = localToday;
  }

  if (reservationForm && successMessage) {
    reservationForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!reservationForm.reportValidity()) {
        return;
      }

      const guestName =
        reservationForm.elements.fullName?.value.trim() ||
        "Guest";

      if (successText) {
        successText.textContent =
          `Thank you, ${guestName}. Your demonstration request has been recorded on this page only. No real booking has been made.`;
      }

      reservationForm.hidden = true;
      successMessage.classList.add("is-visible");
      successMessage.setAttribute("tabindex", "-1");
      successMessage.focus();
    });

    if (newReservationButton) {
      newReservationButton.addEventListener("click", () => {
        reservationForm.reset();
        reservationForm.hidden = false;
        successMessage.classList.remove("is-visible");

        reservationForm.querySelector("input")?.focus();
      });
    }
  }

  const popup =
    document.getElementById("welcome-popup");

  const closeButton =
    document.getElementById("popup-close");

  const enterButton =
    document.getElementById("popup-enter");

  if (popup && closeButton && enterButton) {
    const popupShown =
      sessionStorage.getItem("welcomePopupShown");

    if (!popupShown) {
      setTimeout(() => {
        popup.classList.add("show");
      }, 500);

      sessionStorage.setItem(
        "welcomePopupShown",
        "true"
      );
    }

    const closePopup = () => {
      popup.classList.remove("show");
    };

    closeButton.addEventListener("click", closePopup);
    enterButton.addEventListener("click", closePopup);

    popup.addEventListener("click", (event) => {
      if (event.target === popup) {
        closePopup();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closePopup();
      }
    });
  }

  const cards = document.querySelectorAll(".reveal-card");

  if (!("IntersectionObserver" in window)) {
    cards.forEach((card) => {
      card.classList.add("active");
    });
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15
      }
    );

    cards.forEach((card) => {
      observer.observe(card);
    });
  }
});


const popup = document.getElementById("welcome-popup");
const closeButton = document.getElementById("popup-close");
const enterButton = document.getElementById("popup-enter");

if (popup && closeButton && enterButton) {
    const closePopup = () => {
        popup.classList.remove("show");
    };

    const popupShown = sessionStorage.getItem("welcomePopupShown");

    if (!popupShown) {
        setTimeout(() => {
            popup.classList.add("show");
        }, 500);

        sessionStorage.setItem("welcomePopupShown", "true");
    }

    closeButton.addEventListener("click", closePopup);
    enterButton.addEventListener("click", closePopup);

    popup.addEventListener("click", (event) => {
        if (event.target === popup) {
            closePopup();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closePopup();
        }
    });
}

