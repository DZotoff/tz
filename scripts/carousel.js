const slides = document.querySelectorAll(".carousel-slide");
const indicators = document.querySelectorAll(".indicator");
let current = 0;

const slideTexts = [
  {
    title: "Поставка медицинского оборудования",
    description:
      "Широкий спектр решений от мониторов пациента и инфузных насосов до операционных столов и паровых стерилизаторов",
  },
	{
    title: "Расходные материалы и экипировка",
    description:
      "Помимо оборудования, мы также предлагаем современные бесшовные материалы для хирургии и медицинскую специализированную одежду",
  },
  {
    title: "Сервисное обслуживание и ремонт",
    description:
      "Полный спектр технической поддержки различного вида оборудования производителей Mindray, Drager, GE, Philips и других",
  },
  {
    title: "Оснащение объектов под ключ",
    description:
      "Проектирование медицинских кабинетов, поставка и ввод в эксплуатацию высокотехнологичного медицинского оборудования",
  }
];

function updateTextContent(index) {
  const textContent = document.querySelector(".carousel-content");
  if (!textContent) return;

  const title = textContent.querySelector("h1");
  const description = textContent.querySelector("p");

  if (slideTexts[index]) {
    if (title) title.textContent = slideTexts[index].title;
    if (description) description.textContent = slideTexts[index].description;
  }
}

function showSlide(nextIndex) {
  slides[current].classList.remove("active");
  slides[nextIndex].classList.add("active");

  updateTextContent(nextIndex);

	indicators[current].classList.remove("active");
	indicators[nextIndex].classList.add("active");

  current = nextIndex;
}

document.getElementById("next").onclick = () => {
  showSlide((current + 1) % slides.length);
};

document.getElementById("prev").onclick = () => {
  showSlide((current - 1 + slides.length) % slides.length);
};

let autoSlideInterval = setInterval(() => {
  showSlide((current + 1) % slides.length);
}, 6000);

const carousel = document.querySelector(".carousel");
if (carousel) {
  carousel.addEventListener("mouseenter", () => {
    clearInterval(autoSlideInterval);
  });

  carousel.addEventListener("mouseleave", () => {
    autoSlideInterval = setInterval(() => {
      showSlide((current + 1) % slides.length);
    }, 6000);
  });
}

indicators.forEach((indicator, index) => {
  indicator.addEventListener("click", () => {
    showSlide(index);
  });
});

showSlide(current);