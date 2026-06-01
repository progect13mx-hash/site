const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
const links = document.querySelectorAll('.header_link');

/* Открытие/закрытие */

burger.addEventListener('click', (e) => {
    e.stopPropagation();

    burger.classList.toggle('active');
    nav.classList.toggle('active');
});

/* Закрытие по клику на ссылку */

links.forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('active');
        nav.classList.remove('active');
    });
});

/* Закрытие по клику вне меню */

document.addEventListener('click', (e) => {

    const isClickInsideNav = nav.contains(e.target);
    const isClickBurger = burger.contains(e.target);

    if (!isClickInsideNav && !isClickBurger) {
        burger.classList.remove('active');
        nav.classList.remove('active');
    }
});