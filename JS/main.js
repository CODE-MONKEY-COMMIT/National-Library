//비주얼 스와이퍼
const swiper = new Swiper('.visual__swiper', {
  loop: true,
  pagination: {
    el: '.visual__pagination',
    type: 'fraction',
  },
  navigation: {
    nextEl: '.visual__button--next',
    prevEl: '.visual__button--prev',
  },
  autoplay: {
    delay: 5000,
  },
});

//오늘의 책
const totalBooks = {
  신착자료: [
    {
      title: '월든',
      writer: '헨리 데이비드 소로우',
      desc: '자연 속에서 극도로 단순한 삶을 실현하며, 물질문명을 벗어나 인간 본연의 자유와 삶의 진정한 의미를 탐색한 수필집',
      img: './Images/main/book_cover01.png',
      link: '#',
    },
    {
      title: '세이노의 가르침',
      writer: '세이노',
      desc: '지난 20여 년간 수많은 청년들에게 영감을 주었던 세이노의 주옥같은 글들을 모은 실천 지침서',
      img: './Images/main/book_cover02.jpg',
      link: '#',
    },
    {
      title: '시지프 신화',
      writer: '알베르 카뮈',
      desc: '인간은 부조리한 운명에 직면했을 때 비로소 진정한 자유와 열정을 찾게 된다는 카뮈의 철학서',
      img: './Images/main/book_cover03.jpg',
      link: '#',
    },
    {
      title: '변신',
      writer: '프란츠 카프카',
      desc: '어느 날 아침 거대한 벌레로 변해버린 남자를 통해, 현대 사회 속 인간의 소외와 실존적 불안을 날카롭게 그려낸 걸작',
      img: './Images/main/book_cover04.jpg',
      link: '#',
    },
    {
      title: '보노보노의 인생상담',
      writer: '이가라시 미키오',
      desc: '세상 사는 데 서툴기만 한 어른들의 고민, 아무에게도 털어놓지 못한 내밀한 질문이나 아주 사소한 질문까지',
      img: './Images/main/book_cover13.jpg',
      link: '#',
    },
  ],
  사서추천도서: [
    {
      title: '데미안',
      writer: '헤르만 헤세',
      desc: '새가 알을 깨고 나오듯, 수많은 방황과 내면의 갈등을 거쳐 진정한 자기 자신을 찾아가는 한 청년의 성장 기록',
      img: './Images/main/book_cover05.jpeg',
      link: '#',
    },
    {
      title: '죽음의 수용소에서',
      writer: '빅터 프랭클',
      desc: '참혹한 강제 수용소의 고통 속에서도 인간이 삶의 의미를 찾을 때 어떤 시련도 버텨낼 수 있음을 증명한 감동적인 기록',
      img: './Images/main/book_cover06.jpg',
      link: '#',
    },
    {
      title: '짜라투스트라는 이렇게 말했다',
      writer: '프리드리히 니체',
      desc: '신이 사라진 시대, 삶의 허무를 극복하고 스스로 자신의 가치를 창조해 나가는 무한한 인간(초인)의 정신을 선언한 철학서',
      img: './Images/main/book_cover07.jpg',
      link: '#',
    },
    {
      title: '좀머 씨 이야기',
      writer: '파트리크 쥐스킨트',
      desc: '누구도 가닿지 못할 깊은 고독 속에서, 평생을 침묵하며 오직 걷기만 했던 기괴하고도 신비로운 좀머 씨의 삶과 죽음을 쫓는 소설',
      img: './Images/main/book_cover12.jpg',
      link: '#',
    },
  ],
  '책 읽어주는 도서관': [
    {
      title: '1984',
      writer: '조지 오웰',
      desc: '철저한 통제와 감시 속에서 인간의 가치와 자유를 박탈당한 사회를 통해, 역설적으로 인간 존엄성의 소중함을 일깨우는 명작',
      img: './Images/main/book_cover08.jpg',
      link: '#',
    },
    {
      title: '그리스인 조르바',
      writer: '니코스 카잔차키스',
      desc: '이성적 규범에 얽매이지 않고 야생의 본능과 자유를 온몸으로 만끽하며 살아가는 조르바를 통해 진정한 자유를 깨닫는 여정',
      img: './Images/main/book_cover09.jpg',
      link: '#',
    },
  ],
  'WEB DB': [
    {
      title: 'Naxos Music Library',
      writer: '데이터 연구소',
      desc: '클래식 음악 스트리밍 라이브러리, 베를린필하모닉, 빈필하모닉 등의 세계적인 오케스트라는 물론 서울시립교향악단과 정명훈, 조수미, 임윤찬 등 세계적인 국내외 연주자들의 음반 제공',
      img: './Images/main/book_cover10.png',
      link: '#',
    },
    {
      title: 'Environment Complete',
      writer: '데이터 연구소',
      desc: '환경 및 환경공학 분야의 1,200여 종의 학술지와 180여 권의 참고도서에 대한 원문 제공',
      img: './Images/main/book_cover11.png',
      link: '#',
    },
  ],
};

//dom
const categoryItems = document.querySelectorAll('.books-category__item');
const mainDetail = document.querySelector('.books-info__detail');
const mainTitle = document.querySelector('.books-info__title');
const mainWriter = document.querySelector('.books-info__writer');
const mainText = document.querySelector('.books-info__text');
const mainImg = document.querySelector('.book-3d__cover');
const mainLink = document.querySelector('.books-info__more');
const spine = document.querySelector('.books-3d__side--spine');
const selectorList = document.querySelector('.book-selector');

document.addEventListener('DOMContentLoaded', () => {
  loadSelectorList(totalBooks['신착자료'], '신착자료');
});

categoryItems.forEach((item) => {
  const link = item.querySelector('a');
  link.addEventListener('click', (e) => {
    e.preventDefault();
    if (item.classList.contains('active')) return;

    document
      .querySelector('.books-category__item.active')
      .classList.remove('active');
    item.classList.add('active');

    const categoryName = link.textContent.trim();
    const currentBooks = totalBooks[categoryName];

    if (currentBooks && currentBooks.length > 0) {
      loadSelectorList(currentBooks, categoryName);
      updateMainbook(currentBooks[0], categoryName);
    }
  });
});

const loadSelectorList = (books, categoryName) => {
  selectorList.innerHTML = '';

  books.forEach((book, index) => {
    const li = document.createElement('li');
    li.className = `book-selector__item ${index === 0 ? 'active' : ''}`;
    li.innerHTML = `
      <a href="">
        <p class="book-selector__title">${book.title}</p>
        <p class="book-selector__writer">${book.writer}</p>
      </a>
    `;

    li.querySelector('a').addEventListener('click', (e) => {
      e.preventDefault();

      document
        .querySelector('.book-selector__item.active')
        .classList.remove('active');
      li.classList.add('active');

      updateMainbook(book, categoryName);
    });

    selectorList.appendChild(li);
  });
};

const updateMainbook = (book, categoryName) => {
  mainDetail.textContent = categoryName;
  mainTitle.textContent = book.title;
  mainWriter.textContent = book.writer;
  mainText.textContent = book.desc;
  mainLink.href = book.link;
  mainImg.src = book.img;
  mainImg.alt = `${book.title} 책 표지`;
};

const boardClickEvent = () => {
  const boardBoxes = document.querySelectorAll('.board__content');

  boardBoxes.forEach((box) => {
    const categories = box.querySelectorAll('.board__category-item');
    const panels = box.querySelectorAll('.board__panel');

    categories.forEach((category, index) => {
      const link = category.querySelector('a');
      link.addEventListener('click', (e) => {
        e.preventDefault();

        if (category.classList.contains('active')) return;

        box
          .querySelector('.board__category-item.active')
          .classList.remove('active');
        category.classList.add('active');

        box.querySelector('.board__panel.active').classList.remove('active');
        panels[index].classList.add('active');
      });
    });
  });
};

document.addEventListener('DOMContentLoaded', () => {
  boardClickEvent();
});
