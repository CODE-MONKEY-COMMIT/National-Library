// 콘텐츠 01 아코디언
const businessHoursItems = document.querySelectorAll(
  '.business-hours__box--title',
);

businessHoursItems.forEach((item) => {
  item.addEventListener('click', () => {
    const itemParent = item.closest('.business-hours__item');
    itemParent.classList.toggle('active');
  });
});
// 콘텐츠 02 갤러리 리스트 변환
const viewButton = document.querySelectorAll('.middle-area__button');
const galleryButton = document.querySelector(
  '.middle-area__button.middle-area__button--gallery',
);
const listButton = document.querySelector(
  '.middle-area__button.middle-area__button--list',
);
const bookContent = document.querySelector('.bottom-area');

viewButton.forEach((item) => {
  item.addEventListener('click', (e) => {
    e.preventDefault();

    document
      .querySelector('.middle-area__button.middle-area__button--active')
      .classList.remove('middle-area__button--active');
    item.classList.add('middle-area__button--active');

    if (galleryButton.classList.contains('middle-area__button--active')) {
      bookContent.classList.remove('bottom-area--list');
      bookContent.classList.add('bottom-area--gallery');
    } else if (listButton.classList.contains('middle-area__button--active')) {
      bookContent.classList.remove('bottom-area--gallery');
      bookContent.classList.add('bottom-area--list');
    }
  });
});
