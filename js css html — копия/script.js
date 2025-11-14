// Навигация
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        // Убираем активный класс у всех ссылок
        document.querySelectorAll('.nav-link').forEach(navLink => {
            navLink.classList.remove('active');
        });
        
        // Добавляем активный класс текущей ссылке
        this.classList.add('active');
        
        // Переходим на страницу
        if (targetId !== '#') {
            window.location.href = targetId;
        }
    });
});

// Функции для кнопок главной страницы
function exploreRecipes() {
    window.location.href = 'recipes.html';
}

function learnMore() {
    window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
    });
}

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    console.log('Coffee Art Lab загружен!');
});