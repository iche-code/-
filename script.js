// =====================
// МАСИВ ПРОЄКТІВ
// =====================

const projects = [

  {
    title: "Практична 1",
    description: "Опанувати структуру HTML5 та семантичні теги",
    image: "images/p1.jpg"
  },

  {
    title: "Практична 2",
    description: "Навчитися правильно структурувати контент",
    image: "images/p2.jpg"
  },

  {
    title: "Практична 3",
    description: "Навчитися працювати із зовнішнім CSS",
    image: "images/p3.jpg"
  },

  {
    title: "Практична 4",
    description: "Освоїти сучасну модель вирівнювання",
    image: "images/p4.jpg"
  },

  {
    title: "Практична 5",
    description: "Навчитися створювати компонентну структуру",
    image: "images/p5.jpg"
  },

  {
    title: "Практична 6",
    description: "Реалізувати mobile-first підхід",
    image: "images/p6.jpg"
  },

  {
    title: "Практична 7",
    description: "Сформувати єдиний візуальний стиль",
    image: "images/p7.jpg"
  },

  {
    title: "Практична 8",
    description: "Форма Contact",
    image: "images/p8.jpg"
  },

  {
    title: "Практична 9",
    description: "Підключення JavaScript",
    image: "images/p9.jpg"
  },

  {
    title: "Практична 10",
    description: "Темна / світла тема",
    image: "images/p10.jpg"
  },

  {
    title: "Практична 11",
    description: "Динамічне генерування проєктів",
    image: "images/p11.jpg"
  },

  {
    title: "Практична 12",
    description: "Анімації та мікровзаємодії",
    image: "images/p12.jpg"
  },

  {
    title: "Практична 13",
    description: "SEO-оптимізація",
    image: "images/p13.jpg"
  },

  {
    title: "Практична 14",
    description: "Git та деплой",
    image: "images/p14.jpg"
  },

  {
    title: "Практична 15",
    description: "Фінальний аудит та захист",
    image: "images/p15.jpg"
  }

];

// =====================
// ГЕНЕРАЦІЯ КАРТОК
// =====================

const projectsContainer = document.querySelector("#projects");

projects.forEach(project => {

  const card = document.createElement("div");

  card.classList.add("card", "fade-in");

  card.innerHTML = `
    <img 
      src="${project.image}" 
      alt="${project.title}" 
      loading="lazy"
    >

    <h3>${project.title}</h3>

    <p>${project.description}</p>

    <button>Відкрити</button>
  `;

  projectsContainer.appendChild(card);

});

// =====================
// ЗМІНА HERO ТЕКСТУ
// =====================

const hero = document.querySelector("#hero");

const changeTextBtn = document.querySelector("#changeTextBtn");

changeTextBtn.addEventListener("click", () => {

  hero.textContent = "Текст змінено через JavaScript!";

  console.log("Кнопку натиснуто!");

});

// =====================
// ТЕМНА / СВІТЛА ТЕМА
// =====================

const themeButton = document.querySelector("#themeToggle");

// перевіряємо localStorage
if (localStorage.getItem("theme") === "light") {

  document.body.classList.add("light");

}

// натискання кнопки
themeButton.addEventListener("click", () => {

  // перемикаємо клас
  document.body.classList.toggle("light");

  // перевіряємо тему
  if (document.body.classList.contains("light")) {

    localStorage.setItem("theme", "light");

    themeButton.textContent = "Темна тема";

  } else {

    localStorage.setItem("theme", "dark");

    themeButton.textContent = "Світла тема";

  }

  console.log("Тема змінена");

});

// правильний текст кнопки після перезавантаження
if (document.body.classList.contains("light")) {

  themeButton.textContent = "Темна тема";

} else {

  themeButton.textContent = "Світла тема";

}

// =====================
// SCROLL ANIMATION
// =====================

const fadeElements = document.querySelectorAll(".fade-in");

function showOnScroll() {

  fadeElements.forEach(element => {

    const elementTop = element.getBoundingClientRect().top;

    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100) {

      element.classList.add("show");

    }

  });

}

// запуск при скролі
window.addEventListener("scroll", showOnScroll);

// запуск при відкритті сторінки
showOnScroll();