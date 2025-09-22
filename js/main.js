(function() {
    // Load background image when DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', loadBackgroundImage);
    } else {
      loadBackgroundImage();
    }
    setupLightbox();
    setupBurgerMenu();
  })();

function setupLightbox() {
  const lightbox = GLightbox({
    loop: true,
    touchNavigation: true,
    height: '210px'
  });
}

function toggleClasses(body, burgerContain, burgerNav) {
  return function() {
    [body, burgerContain, burgerNav].forEach(function (el) {
    el.classList.toggle('open');
    });
  }
}

function setupBurgerMenu() {
  const body = document.body;
  const burgerMenu = document.getElementsByClassName('b-menu')[0];
  const burgerContain = document.getElementsByClassName('b-container')[0];
  const burgerNav = document.getElementsByClassName('b-nav')[0];

  burgerMenu.addEventListener(
    'click'
    , toggleClasses(body, burgerContain, burgerNav)
    , false
  );
}

// Progressive background image loading
function loadBackgroundImage() {
  const titleElement = document.querySelector('.title');
  if (!titleElement) return;

  // Create a new image element to preload
  const img = new Image();
  
  img.onload = function() {
    console.log('image onload');
      // Image loaded successfully, apply it to the background
      titleElement.style.backgroundImage = 
          'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.1)), url(../images/orlova-maria-x3Z_YxnUh54-unsplash.avif)';
      titleElement.style.backgroundSize = 'cover';
      titleElement.style.backgroundPosition = 'center';
      titleElement.style.backgroundRepeat = 'no-repeat';
      
      // Add a class to indicate the image has loaded
      titleElement.classList.add('bg-loaded');
  };

  img.onerror = function() {
      console.warn('Background image failed to load');
      // Keep the fallback background color
  };

  // Start loading the image
  img.src = 'images/orlova-maria-x3Z_YxnUh54-unsplash.avif';
}
