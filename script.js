const navLinks = document.querySelectorAll(".main-nav a");
const sections = [...navLinks]
  .filter((link) => link.getAttribute("href").startsWith("#"))
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");

    if (!href.startsWith("#")) return;

    const target = document.querySelector(href);

    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const setActiveLink = () => {
  if (!sections.length) return;

  let currentSection = sections[0];

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 140) {
      currentSection = section;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      currentSection && link.getAttribute("href") === `#${currentSection.id}`
    );
  });
};

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);

const promoModal = document.querySelector("#promoModal");
const promoClose = document.querySelector(".promo-close");
const promoImage = promoModal ? promoModal.querySelector("img") : null;

if (promoModal && promoClose) {
  // Codigo de la promocion: edita la imagen y fecha en index.html, dentro de data-promo-src y data-expiration-date.
  const promoSource = promoModal.dataset.promoSrc;
  const promoExpirationValue = promoModal.dataset.expirationDate;
  const promoExpirationDate = new Date(`${promoExpirationValue}T00:00:00`);
  const today = new Date();
  const shouldShowPromo = today < promoExpirationDate;

  if (promoImage && promoSource) {
    promoImage.src = promoSource;
  }

  if (!shouldShowPromo) {
    promoModal.remove();
  }

  window.addEventListener("load", () => {
    if (!shouldShowPromo) return;

    promoModal.classList.add("show");
    promoModal.setAttribute("aria-hidden", "false");
  });

  const closePromo = () => {
    promoModal.classList.remove("show");
    promoModal.setAttribute("aria-hidden", "true");
  };

  promoClose.addEventListener("click", closePromo);

  promoModal.addEventListener("click", (event) => {
    if (event.target === promoModal) {
      closePromo();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closePromo();
    }
  });
}

const productSizeOptions = document.querySelectorAll(".product-sizes span");

productSizeOptions.forEach((sizeOption) => {
  const selectSize = () => {
    const sizeGroup = sizeOption.closest(".product-sizes");
    const productCard = sizeOption.closest(".catalog-card");
    const productImage = productCard ? productCard.querySelector("img") : null;
    const productPrice = productCard ? productCard.querySelector(".product-price") : null;
    const selectedImage = sizeOption.dataset.imageSrc;
    const selectedAlt = sizeOption.dataset.imageAlt;

    if (!sizeGroup) return;

    sizeGroup.querySelectorAll("span").forEach((option) => {
      option.classList.remove("active");
      option.textContent = option.dataset.sizeLabel || option.textContent;
    });

    sizeOption.classList.add("active");

    if (productPrice && sizeOption.dataset.price) {
      productPrice.textContent = `${sizeOption.dataset.sizeLabel} - ${sizeOption.dataset.price}`;
      productPrice.classList.add("show");
    }

    if (productImage && selectedImage) {
      productImage.src = selectedImage;
      productImage.alt = selectedAlt || productImage.alt;
    }
  };

  sizeOption.addEventListener("click", selectSize);
  sizeOption.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectSize();
    }
  });
});

const productDetailButtons = document.querySelectorAll(".product-detail-toggle");

productDetailButtons.forEach((detailButton) => {
  detailButton.addEventListener("click", () => {
    const productCard = detailButton.closest(".catalog-card");
    const detailBox = productCard ? productCard.querySelector(".product-detail-box") : null;

    if (!detailBox) return;

    const isOpen = !detailBox.hasAttribute("hidden");
    detailBox.toggleAttribute("hidden", isOpen);
    detailButton.setAttribute("aria-expanded", String(!isOpen));
    detailButton.textContent = isOpen ? "Ver detalles" : "Ocultar detalles";
  });
});

const productCarousel = document.querySelector("[data-carousel]");

if (productCarousel) {
  const carouselTrack = productCarousel.querySelector(".carousel-track");
  const carouselSlides = [...productCarousel.querySelectorAll(".carousel-slide")];
  const carouselDots = [...productCarousel.querySelectorAll("[data-carousel-dot]")];
  const carouselPrev = productCarousel.querySelector("[data-carousel-prev]");
  const carouselNext = productCarousel.querySelector("[data-carousel-next]");
  const carouselInterval = Number(productCarousel.dataset.carouselInterval) || 5000;
  let currentSlide = 0;

  const showSlide = (slideIndex) => {
    if (!carouselTrack || !carouselSlides.length) return;

    currentSlide = (slideIndex + carouselSlides.length) % carouselSlides.length;
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    carouselSlides.forEach((slide, index) => {
      slide.classList.toggle("active", index === currentSlide);
    });

    carouselDots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentSlide);
    });
  };

  if (carouselPrev) {
    carouselPrev.addEventListener("click", () => {
      showSlide(currentSlide - 1);
    });
  }

  if (carouselNext) {
    carouselNext.addEventListener("click", () => {
      showSlide(currentSlide + 1);
    });
  }

  carouselDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
    });
  });

  if (carouselInterval > 0) {
    setInterval(() => {
      showSlide(currentSlide + 1);
    }, carouselInterval);
  }
}
