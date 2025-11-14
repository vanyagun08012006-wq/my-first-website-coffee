// Руководства по завариванию
const brewingGuides = {
    espresso: {
        title: "Эспрессо",
        steps: [
            "Прогрейте чашку и группу кофемашины",
            "Помелите 18-20г кофе тонкого помола",
            "Равномерно распределите кофе в корзине",
            "Спрессуйте кофе с усилием 15-20кг",
            "Установите корзину в группу",
            "Запустите экстракцию на 25-30 секунд",
            "Должно получиться 36-40г готового напитка"
        ]
    },
    frenchpress: {
        title: "Френч-пресс",
        steps: [
            "Нагрейте воду до 96°C",
            "Помелите 30г кофе крупного помола",
            "Залейте кофе 500мл горячей воды",
            "Перемешайте и оставьте на 4 минуты",
            "Аккуратно опустите поршень",
            "Дайте кофе осесть 1 минуту",
            "Разливайте сразу после приготовления"
        ]
    },
    pourover: {
        title: "Pour-over",
        steps: [
            "Смочите фильтр горячей водой",
            "Добавьте 20г кофе среднего помола",
            "Сделайте блум - залейте 50мл воды",
            "Подождите 30 секунд для дегазации",
            "Медленно добавляйте воду круговыми движениями",
            "Общее время заваривания 2-3 минуты",
            "Общий вес напитка 320-340мл"
        ]
    },
    aeropress: {
        title: "Аэропресс",
        steps: [
            "Установите фильтр и смочите его",
            "Добавьте 15г кофе средне-тонкого помола",
            "Залейте 200мл воды температурой 85°C",
            "Перемешайте и оставьте на 1 минуту",
            "Установите поршень под углом 45°",
            "Медленно надавливайте в течение 30 секунд",
            "Для крепкого кофе используйте меньше воды"
        ]
    },
    chemex: {
        title: "Кемекс",
        steps: [
            "Используйте специальный толстый фильтр",
            "Сложите фильтр и смочите горячей водой",
            "Добавьте 30г кофе средне-крупного помола",
            "Начните с блума - 60мл воды на 30 секунд",
            "Добавляйте воду медленными круговыми движениями",
            "Общее время заваривания 4-5 минут",
            "Общий вес напитка около 450мл"
        ]
    },
    moka: {
        title: "Мока-пот",
        steps: [
            "Наполните нижнюю часть горячей водой до клапана",
            "Заполните корзину кофе среднего помола",
            "Не утрамбовывайте, просто разровняйте",
            "Соберите мока-пот, убедившись в герметичности",
            "Поставьте на средний огонь",
            "Снимите с огня при первых звуках бульканья",
            "Протрите нижнюю часть холодной водой для остановки"
        ]
    }
};

// Показать руководство по завариванию
function showBrewingGuide(method) {
    const guide = brewingGuides[method];
    if (!guide) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
            <h2 class="modal-title">${guide.title}</h2>
            <ol class="modal-steps">
                ${guide.steps.map(step => `<li>${step}</li>`).join('')}
            </ol>
            <button class="btn btn-primary" onclick="this.parentElement.parentElement.remove()">Закрыть</button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Закрытие по клику вне модального окна
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Анимация карточек при загрузке
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach((card, index) => {
        card.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s both`;
    });
    
    // Добавляем CSS анимацию
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
});