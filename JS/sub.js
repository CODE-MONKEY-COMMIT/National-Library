// 사이드메뉴
const sideMenuLinks = document.querySelectorAll('.side-menu__link__depth1');

sideMenuLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();

    const linkParent = link.closest('.side-menu__item__depth1');
    const isActive = linkParent.classList.contains('active');
    const currentActive = document.querySelector(
      '.side-menu__item__depth1.active',
    );

    if (currentActive && currentActive !== linkParent) {
      currentActive.classList.remove('active');
    }
    linkParent.classList.toggle('active');
  });
});
