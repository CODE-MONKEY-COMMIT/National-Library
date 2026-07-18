// 사이드메뉴
const sideMenuLinks = document.querySelectorAll('.side-menu__link');

sideMenuLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();

    const linkParent = link.closest('.side-menu__item');
    const isActive = linkParent.classList.contains('side-menu__item--active');
    const currentActive = document.querySelector(
      '.side-menu__item.side-menu__item--active',
    );

    if (currentActive && currentActive !== linkParent) {
      currentActive.classList.remove('side-menu__item--active');
    }
    linkParent.classList.toggle('side-menu__item--active');
  });
});
