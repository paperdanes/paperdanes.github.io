'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

    testimonialsModalFunc();

  });

}

// add click event to modal close button
if (modalCloseBtn && overlay && modalContainer) {
  modalCloseBtn.addEventListener("click", testimonialsModalFunc);
  overlay.addEventListener("click", testimonialsModalFunc);
}



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

if (select) {
  select.addEventListener("click", function () { elementToggleFunc(this); });
}

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
if (form && formBtn && formInputs.length) {
  for (let i = 0; i < formInputs.length; i++) {
    formInputs[i].addEventListener("input", function () {
      if (form.checkValidity()) {
        formBtn.removeAttribute("disabled");
      } else {
        formBtn.setAttribute("disabled", "");
      }
    });
  }
}


// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}


// ================= Project Modal =================

const projectCards = document.querySelectorAll("[data-project-card]");
const projectModalContainer = document.querySelector("[data-project-modal-container]");
const projectModalOverlay = document.querySelector("[data-project-modal-overlay]");
const projectModalCloseBtn = document.querySelector("[data-project-modal-close-btn]");

const projectModalImg = document.querySelector("[data-project-modal-img]");
const projectModalTitle = document.querySelector("[data-project-modal-title]");
const projectModalCategory = document.querySelector("[data-project-modal-category]");
const projectModalText = document.querySelector("[data-project-modal-text]");
const projectModalLink = document.querySelector("[data-project-modal-link]");
const projectModalVideoLink = document.querySelector("[data-project-modal-video-link]");

const openProjectModal = function () {
  projectModalContainer.classList.add("active");
  projectModalOverlay.classList.add("active");
};

const closeProjectModal = function () {
  projectModalContainer.classList.remove("active");
  projectModalOverlay.classList.remove("active");
};

if (
  projectCards.length &&
  projectModalContainer &&
  projectModalOverlay &&
  projectModalCloseBtn &&
  projectModalImg &&
  projectModalTitle &&
  projectModalCategory &&
  projectModalText &&
  projectModalLink
) {
  for (let i = 0; i < projectCards.length; i++) {
    projectCards[i].addEventListener("click", function (event) {
      event.preventDefault();

      const projectImg = this.querySelector("[data-project-img]");

      if (projectImg) {
        projectModalImg.src = projectImg.src;
        projectModalImg.alt = projectImg.alt;
      }

      projectModalTitle.innerHTML = this.dataset.projectTitle || "Project";
      projectModalCategory.innerHTML = this.dataset.projectCategory || "";
      projectModalText.innerHTML = `<p>${this.dataset.projectDesc || ""}</p>`;

      if (this.dataset.projectLink && this.dataset.projectLink !== "#") {
        projectModalLink.href = this.dataset.projectLink;
        projectModalLink.style.display = "inline-flex";
      } else {
        projectModalLink.style.display = "none";
      }

      if (projectModalVideoLink) {
        if (this.dataset.projectVideo && this.dataset.projectVideo !== "#") {
          projectModalVideoLink.href = this.dataset.projectVideo;
          projectModalVideoLink.style.display = "inline-flex";
        } else {
          projectModalVideoLink.style.display = "none";
        }
      }

      openProjectModal();
    });
  }

  projectModalCloseBtn.addEventListener("click", closeProjectModal);
  projectModalOverlay.addEventListener("click", closeProjectModal);
}


// ================= Image Preview Modal =================

const imagePreviewTrigger = document.querySelector("[data-image-preview-trigger]");
const imagePreviewContainer = document.querySelector("[data-image-preview-container]");
const imagePreviewOverlay = document.querySelector("[data-image-preview-overlay]");
const imagePreviewClose = document.querySelector("[data-image-preview-close]");
const imagePreviewImg = document.querySelector("[data-image-preview-img]");

const openImagePreview = function () {
  imagePreviewImg.src = imagePreviewTrigger.src;
  imagePreviewImg.alt = imagePreviewTrigger.alt;
  imagePreviewContainer.classList.add("active");
};

const closeImagePreview = function () {
  imagePreviewContainer.classList.remove("active");
  imagePreviewImg.src = "";
};

if (imagePreviewTrigger && imagePreviewContainer) {
  imagePreviewTrigger.addEventListener("click", openImagePreview);
  imagePreviewOverlay.addEventListener("click", closeImagePreview);
  imagePreviewClose.addEventListener("click", closeImagePreview);
}

document.addEventListener("keydown", function (event) {
  if (
    event.key === "Escape" &&
    imagePreviewContainer &&
    imagePreviewContainer.classList.contains("active")
  ) {
    closeImagePreview();
  }
});


// ================= Social QR Modal =================

const socialCards = document.querySelectorAll("[data-social-card]");
const socialModalContainer = document.querySelector("[data-social-modal-container]");
const socialModalOverlay = document.querySelector("[data-social-modal-overlay]");
const socialModalCloseBtn = document.querySelector("[data-social-modal-close-btn]");

const socialModalTitle = document.querySelector("[data-social-modal-title]");
const socialModalImg = document.querySelector("[data-social-modal-img]");

const openSocialModal = function () {
  socialModalContainer.classList.add("active");
  socialModalOverlay.classList.add("active");
};

const closeSocialModal = function () {
  socialModalContainer.classList.remove("active");
  socialModalOverlay.classList.remove("active");
};

if (
  socialCards.length &&
  socialModalContainer &&
  socialModalOverlay &&
  socialModalCloseBtn &&
  socialModalTitle &&
  socialModalImg
) {
  for (let i = 0; i < socialCards.length; i++) {
    socialCards[i].addEventListener("click", function (event) {
      event.preventDefault();

      socialModalTitle.innerHTML = this.dataset.socialTitle || "";
      socialModalImg.src = this.dataset.socialImg || "";
      socialModalImg.alt = this.dataset.socialTitle || "QR Code";

      openSocialModal();
    });
  }

  socialModalCloseBtn.addEventListener("click", closeSocialModal);
  socialModalOverlay.addEventListener("click", closeSocialModal);
}