// Переключение категорий каталога
// Подключить перед </body>:
// <script src="js/catalog.js" defer></script>

(function () {
    var categories = document.querySelectorAll('.catalog__category');
    var groups     = document.querySelectorAll('.catalog__group');

    if (!categories.length || !groups.length) return;

    function activate(groupName) {
        categories.forEach(function (cat) {
            var on = cat.dataset.category === groupName;
            cat.classList.toggle('active', on);
            cat.setAttribute('aria-selected', String(on));
        });

        // Скрываем все группы
        groups.forEach(function (g) { g.classList.remove('active'); });

        // Находим нужную и показываем
        // void offsetWidth сбрасывает CSS-анимацию, чтобы cardIn запускалась заново
        var target = document.querySelector('.catalog__group[data-group="' + groupName + '"]');
        if (!target) return;
        void target.offsetWidth;
        target.classList.add('active');
    }

    // Клик
    categories.forEach(function (cat) {
        cat.addEventListener('click', function () { activate(cat.dataset.category); });
    });

    // Клавиатура: Enter / Space активируют, стрелки перемещают фокус
    categories.forEach(function (cat) {
        cat.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activate(cat.dataset.category);
            }
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                var next = cat.nextElementSibling;
                if (next) { next.focus(); activate(next.dataset.category); }
            }
            if (e.key === 'ArrowUp') {
                e.preventDefault();
                var prev = cat.previousElementSibling;
                if (prev) { prev.focus(); activate(prev.dataset.category); }
            }
        });
    });
})();