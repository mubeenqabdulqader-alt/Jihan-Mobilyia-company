new Swiper('.swiper', {
  loop: false, //يسمح بالووب او يلغيه 
 spaceBetween: 20, //space between the cards
 //pagination (the dots under the cards "...")
  pagination: {
    el: '.swiper-pagination',
    clickable: true, // "..." يخلي النقاط قابلة للضغط
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // Breakpoints 
  //it means for exampel on the computer (1024) just 4 cards will be shown 

    breakpoints: {
    0: {
      slidesPerView: 1,
      slidesPerGroup: 1,
    },
    786: {
      slidesPerView: 2,
      slidesPerGroup: 2,
    },
    1024: {
      slidesPerView: 4,
      slidesPerGroup: 4,
    }
  }
}
);

const links = document.querySelectorAll('a');

links.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault()
    alert("This page is still under construction");
  });
});