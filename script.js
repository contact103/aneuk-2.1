document.addEventListener('DOMContentLoaded', () => {
  const toggleButtons = document.querySelectorAll('#langToggle, #mobileLangToggle');
  let currentLang = 'ko';

  function updateLanguage() {
    const elements = document.querySelectorAll('[data-lang]');
    elements.forEach((el) => {
      const lang = el.getAttribute('data-lang');
      if (lang === currentLang) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });
    // update labels on all toggle buttons
    toggleButtons.forEach((btn) => {
      btn.textContent = currentLang === 'ko' ? 'EN' : 'KR';
    });
  }

  toggleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentLang = currentLang === 'ko' ? 'en' : 'ko';
      updateLanguage();
    });
  });

  // Mobile navigation toggle
  const burger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (burger) {
    burger.addEventListener('click', () => {
      mobileNav.classList.toggle('active');
    });
  }
  // Close mobile menu when a link is clicked
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('active');
    });
  });

  // Product gallery upload preview
  const fileInput = document.getElementById('imageUpload');
  const gallery = document.getElementById('productGallery');
  if (fileInput && gallery) {
    fileInput.addEventListener('change', (e) => {
      const files = e.target.files;
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          const img = document.createElement('img');
          img.src = event.target.result;
          img.classList.add('product-image');
          gallery.appendChild(img);
        };
        reader.readAsDataURL(file);
      });
      // reset input value to allow re-uploading same files
      e.target.value = '';
    });
  }

  // Initial language update on load
  updateLanguage();
});