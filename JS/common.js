//2차 메뉴 선택
const depth1Items = document.querySelectorAll('.depth1__item');
depth1Items.forEach((item) => {
  item.addEventListener('mouseenter', () => {
    if (window.innerWidth <= 1024) return;

    const firstHasItem = item.querySelector(
      '.gnb-depth2__item.gnb-depth2__item--has',
    );
    if (!firstHasItem) return;

    item
      .querySelectorAll('.gnb-depth2__item.gnb-depth2__item--has')
      .forEach((el) => {
        el.classList.remove('active');
      });
    firstHasItem.classList.add('active');
  });
});

const depth2Links = document.querySelectorAll(
  '.gnb-depth2__item.gnb-depth2__item--has > .gnb-depth2__link',
);

const updateActiveDepth2 = (link) => {
  if (window.innerWidth <= 1024) return;
  const item = link.closest('.gnb-depth2__item');
  item.parentElement
    .querySelectorAll('.gnb-depth2__item.gnb-depth2__item--has')
    .forEach((el) => el.classList.remove('active'));
  item.classList.add('active');
};

depth2Links.forEach((link) => {
  link.addEventListener('mouseenter', () => updateActiveDepth2(link));
  link.addEventListener('focus', () => updateActiveDepth2(link));
});

//헤더 스크롤 이펙트
const headerEffect = () => {
  const header = document.querySelector('#header');
  let lastScrollTop = 0;
  const headerHeight = header.offsetHeight;

  window.addEventListener('scroll', () => {
    const currentScroll =
      window.pageYOffset || document.documentElement.scrollTop;

    if (currentScroll < 0) return;
    if (currentScroll > 0) {
      header.classList.add('flat');
    } else {
      header.classList.remove('flat');
    }

    if (currentScroll > headerHeight && currentScroll > lastScrollTop) {
      header.classList.add('hide');
    } else {
      header.classList.remove('hide');
    }
    lastScrollTop = currentScroll;
  });
};
headerEffect();

// 모바일 메뉴 열고 닫기 버튼
const menuButton = document.querySelector('.gnb__button');

const menuButtonToggle = () => {
  menuButton.addEventListener('click', () => {
    const bodyElement = document.querySelector('body');
    const bodyActive = bodyElement.classList.contains('menu_opened');
    if (bodyActive) {
      bodyElement.classList.remove('menu_opened');
      menuButton.innerText = '메뉴 열기';
    } else {
      bodyElement.classList.add('menu_opened');
      menuButton.innerText = '메뉴 닫기';
    }
  });
};
menuButtonToggle();

//모바일 메뉴 아코디언
const mobileMenus = document.querySelectorAll('.gnb__link');
const mobileToggle = () => {
  mobileMenus.forEach((mobileMenu) => {
    mobileMenu.addEventListener('click', (e) => {
      if (window.innerWidth > 1024) return;
      e.stopPropagation();
      const currentItem = mobileMenu.closest('.gnb__item');
      const siblings = currentItem.parentElement.querySelectorAll(
        ':scope > .gnb__item',
      );

      siblings.forEach((sibling) => {
        if (sibling !== currentItem) sibling.classList.remove('active');
      });

      currentItem.classList.toggle('active');
    });
  });
};
mobileToggle();
