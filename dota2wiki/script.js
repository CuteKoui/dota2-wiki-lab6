// Лабораторна робота №6: JavaScript для інтерактивного web-документа

const welcomeBtn = document.getElementById('welcomeBtn');
const themeBtn = document.getElementById('themeBtn');
const confirmBtn = document.getElementById('confirmBtn');
const answerText = document.getElementById('answerText');
const heroSearch = document.getElementById('heroSearch');
const randomHeroBtn = document.getElementById('randomHeroBtn');
const highlightMetaBtn = document.getElementById('highlightMetaBtn');
const heroCards = document.querySelectorAll('.hero-card');

// alert()
welcomeBtn.addEventListener('click', function () {
    alert('Ласкаво просимо на Dota 2 Wiki! Тут є герої, новини та мета гри.');
});

// Зміна класу сторінки через DOM
let darkTheme = true;
themeBtn.addEventListener('click', function () {
    darkTheme = !darkTheme;
    document.body.classList.toggle('light-theme');

    if (darkTheme) {
        themeBtn.textContent = 'Змінити тему';
    } else {
        themeBtn.textContent = 'Темна тема';
    }
});

// confirm()
confirmBtn.addEventListener('click', function () {
    const result = confirm('Тобі подобається тематика Dota 2?');

    if (result) {
        answerText.textContent = 'Супер! Тоді цей сайт створено саме для тебе.';
    } else {
        answerText.textContent = 'Нічого страшного, сайт все одно допоможе швидко ознайомитися з героями.';
    }
});

// Пошук героїв
heroSearch.addEventListener('input', function () {
    const searchText = heroSearch.value.toLowerCase();

    heroCards.forEach(function (card) {
        const heroName = card.querySelector('figcaption').textContent.toLowerCase();

        if (heroName.includes(searchText)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

// Обробка подій для кожного героя
heroCards.forEach(function (card) {
    const heroName = card.querySelector('figcaption').textContent;

    card.addEventListener('click', function () {
        alert('Обраний герой: ' + heroName);
    });
});

// Випадковий герой
randomHeroBtn.addEventListener('click', function () {
    const randomIndex = Math.floor(Math.random() * heroCards.length);
    const randomCard = heroCards[randomIndex];
    const randomHero = randomCard.querySelector('figcaption').textContent;

    heroCards.forEach(function (card) {
        card.classList.remove('active-hero');
    });

    randomCard.classList.add('active-hero');
    randomCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    alert('Випадковий герой дня: ' + randomHero);
});

// Робота з таблицею та циклом
highlightMetaBtn.addEventListener('click', function () {
    const rows = document.querySelectorAll('#meta tbody tr');
    let bestRow = null;
    let bestWinRate = 0;

    rows.forEach(function (row) {
        row.classList.remove('best-row');
        const winText = row.children[2].textContent.replace('%', '');
        const winRate = parseFloat(winText);

        if (winRate > bestWinRate) {
            bestWinRate = winRate;
            bestRow = row;
        }
    });

    if (bestRow) {
        bestRow.classList.add('best-row');
        alert('Найкращий Win % у таблиці: ' + bestRow.children[0].textContent + ' — ' + bestWinRate + '%');
    }
});
