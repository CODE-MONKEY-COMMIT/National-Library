const businessHoursItems = document.querySelectorAll('.business-hours__title');

businessHoursItems.forEach((item) => {
  item.addEventListener('click', () => {
    const itemParent = item.closest('.business-hours__item');
    itemParent.classList.toggle('active');
  });
});

const viewButton = document.querySelectorAll('.book-content__middle__button');
const galleryButton = document.querySelector(
  '.book-content__middle__button.gallery-button',
);
const listButton = document.querySelector(
  '.book-content__middle__button.list-button',
);
const bookContent = document.querySelector('.book-content__bottom');

viewButton.forEach((item) => {
  item.addEventListener('click', (e) => {
    e.preventDefault();

    document
      .querySelector('.book-content__middle__button.active')
      .classList.remove('active');
    item.classList.add('active');

    if (galleryButton.classList.contains('active')) {
      bookContent.classList.remove('list-type');
      bookContent.classList.add('gallery-type');
    } else if (listButton.classList.contains('active')) {
      bookContent.classList.remove('gallery-type');
      bookContent.classList.add('list-type');
    }
  });
});
