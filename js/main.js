(function() {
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
