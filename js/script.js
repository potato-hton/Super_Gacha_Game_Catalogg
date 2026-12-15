
document.addEventListener("DOMContentLoaded", function () {

    // Находим все карточки игр
    const cards = document.querySelectorAll(".cartochka");

    // Находим кнопки фильтров
    const filterButtons = document.querySelectorAll("[data-filter]");

    // Находим кнопку "Показать больше"
    const toggleButton = document.getElementById("toggleMore");
    const toggleText = document.getElementById("toggleText");

    // Сообщение, если игры не найдены
    const noResults = document.getElementById("noResults");

    // Сколько карточек показывать изначально
    const initialCount = 6;

    // Выбранные фильтры
    let activeFilters = [];

    // Развёрнуто ли отображение карточек
    let expanded = false;


    // Основная функция отображения карточек
    function updateCards() {

        // Получаем игры, подходящие под фильтры
        const filteredCards = Array.from(cards).filter(function (card) {

            const tags = card.dataset.tags.split(" ");

            return activeFilters.every(function (filter) {
                return tags.includes(filter);
            });

        });

        // Показываем нужное количество карточек
        filteredCards.forEach(function (card, index) {

            if (expanded || index < initialCount) {
                card.classList.remove("is-hidden");
            } else {
                card.classList.add("is-hidden");
            }

        });

        // Скрываем карточки, которые не подходят под фильтры
        cards.forEach(function (card) {

            if (!filteredCards.includes(card)) {
                card.classList.add("is-hidden");
            }

        });

        // Показываем сообщение, если игр нет
        noResults.hidden = filteredCards.length !== 0;

        // Скрываем кнопку, если все игры уже помещаются
        toggleButton.hidden = filteredCards.length <= initialCount;

        // Меняем текст кнопки
        if (expanded) {
            toggleText.innerHTML = "See<br>less";
            toggleButton.setAttribute("aria-expanded", "true");
            toggleButton.classList.add("is-expanded");
        } else {
            toggleText.innerHTML = "See<br>more";
            toggleButton.setAttribute("aria-expanded", "false");
            toggleButton.classList.remove("is-expanded");
        }

    }


    // Обработка нажатий на фильтры
    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const filter = button.dataset.filter;

            // Если фильтр уже выбран, убираем его
            if (activeFilters.includes(filter)) {

                activeFilters = activeFilters.filter(function (item) {
                    return item !== filter;
                });

                button.classList.remove("active");
                button.setAttribute("aria-pressed", "false");

            } else {

                // Если не выбран, добавляем
                activeFilters.push(filter);

                button.classList.add("active");
                button.setAttribute("aria-pressed", "true");

            }

            // При изменении фильтров сворачиваем список
            expanded = false;

            updateCards();

        });

    });


    // Обработка кнопки "Показать больше / Свернуть"
    toggleButton.addEventListener("click", function () {

        expanded = !expanded;

        updateCards();

    });


    // Первоначальное отображение
    updateCards();

});
