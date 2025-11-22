//проверка номера
const phoneInput = document.querySelector('#phone_input');
const phoneButton = document.querySelector('#phone_button');
const phoneSpan = document.querySelector('#phone_result');


//+996550644772
const reqExp = /^\+996 [2579]\d{2} \d{2}-\d{2}-\d{2}$/

phoneButton.addEventListener('click', ()=>{
    if (reqExp.test(phoneInput.value)){
        phoneSpan.innerHTML = 'Этот номер существует';
        phoneSpan.style.color = 'green';
    }else {
        phoneSpan.innerHTML = 'Этот номер не существует';
        phoneSpan.style.color = 'red';
    }
})


//TAB SLIDER
const tabsContentCards = document.querySelectorAll('.tab_content_block');
const tabsItems = document.querySelectorAll('.tab_content_item');
const tabsItemsParents =  document.querySelector('.tab_content_items');


const hightTabsContentCards = () =>{
    tabsContentCards.forEach((tabsContentCard)=>{
        tabsContentCard.style.display = 'none'
    })
    tabsItems.forEach((tabItem)=>{
        tabItem.classList.remove('tab_content_item_active')
    })
}

const showTabsContentCards = (indexElement = 0)=>{
    tabsContentCards[indexElement].style.display = 'block';
    tabsItems[indexElement].classList.add('tab_content_item_active')
}

hightTabsContentCards();
showTabsContentCards();


tabsItemsParents.onclick = (event) => {
    if (event.target.classList.contains('tab_content_item')){
        tabsItems.forEach((tabItem, tabItemIndex)=>{
            if(event.target === tabItem){
                hightTabsContentCards()
                showTabsContentCards(tabItemIndex)
            }
        })
    }
}

let curretIndex = 0; // Первая вкладка
let intervalId; //Переменная для хранения интервала

//Ф-ция для автоматического переключения

const startAuthoSlider = ()=>{
    intervalId = setInterval(()=>{
        hightTabsContentCards();
        showTabsContentCards(curretIndex);
        curretIndex = (curretIndex +1) % tabsItems.length;
    }, 2000); // 2сек
}
//Запуск автослайдера
startAuthoSlider();

//Остановка слайдера при клике на вкладку

tabsItemsParents.onclick = (event) => {
    clearInterval(intervalId);
    if (event.target.classList.contains('tab_content_item')){
        tabsItems.forEach((tabItem, tabItemIndex) =>{
            if(event.target === tabItem){
                hightTabsContentCards();
                showTabsContentCards(tabItemIndex);
                curretIndex = tabItemIndex;
                startAuthoSlider();
            }
        })
    }
}

// Получаем input элементы
const somInput = document.querySelector('#som');
const usdInput = document.querySelector('#usd');
const eurInput = document.querySelector('#eur');

const converter = (element, target1, target2, currentType) => {
    element.addEventListener('input', async () => {
        try {
            // Используем фиксированные курсы вместо JSON
            const exchangeRates = {
                usd: 87.68,
                eur: 101.55
            };
            
            const value = parseFloat(element.value);

            if (!element.value || isNaN(value)) {
                target1.value = '';
                target2.value = '';
                return;
            }

            switch(currentType) {
                case 'som':
                    target1.value = (value / exchangeRates.usd).toFixed(2);
                    target2.value = (value / exchangeRates.eur).toFixed(2);
                    break;
                case 'usd':
                    target1.value = (value * exchangeRates.usd).toFixed(2);
                    target2.value = ((value * exchangeRates.usd) / exchangeRates.eur).toFixed(2);
                    break;
                case 'eur':
                    target1.value = (value * exchangeRates.eur).toFixed(2);
                    target2.value = ((value * exchangeRates.eur) / exchangeRates.usd).toFixed(2);
                    break;
            }
            
            console.log('Конвертация выполнена:', {
                input: value,
                result1: target1.value,
                result2: target2.value
            });
            
        } catch (error) {
            console.error('Ошибка конвертации:', error);
        }
    });
};

converter(somInput, usdInput, eurInput, 'som');
converter(usdInput, somInput, eurInput, 'usd');
converter(eurInput, somInput, usdInput, 'eur');


// Card Switcher
const card = document.querySelector('.card');
const btnPrev = document.querySelector('#btn-prev');
const btnNext = document.querySelector('#btn-next');

let count = 1;
const totalCards = 10; // Уменьшим для демонстрации

// Массив с данными карточек
const cardData = [
    { id: 1, title: "Первая карточка", completed: true, description: "Это первая демо-карточка" },
    { id: 2, title: "Вторая карточка", completed: false, description: "Это вторая демо-карточка" },
    { id: 3, title: "Третья карточка", completed: true, description: "Это третья демо-карточка" },
    { id: 4, title: "Четвертая карточка", completed: false, description: "Это четвертая демо-карточка" },
    { id: 5, title: "Пятая карточка", completed: true, description: "Это пятая демо-карточка" },
    { id: 6, title: "Шестая карточка", completed: false, description: "Это шестая демо-карточка" },
    { id: 7, title: "Седьмая карточка", completed: true, description: "Это седьмая демо-карточка" },
    { id: 8, title: "Восьмая карточка", completed: false, description: "Это восьмая демо-карточка" },
    { id: 9, title: "Девятая карточка", completed: true, description: "Это девятая демо-карточка" },
    { id: 10, title: "Десятая карточка", completed: false, description: "Это десятая демо-карточка" }
];

// Функция обновления карточки
function updateCard(cardData) {
    card.innerHTML = `
        <h4>${cardData.title}</h4>
        <p>${cardData.description}</p>
        <p style='color: ${cardData.completed ? "green" : "red"}'>
            Статус: ${cardData.completed ? "Выполнено" : "Не выполнено"}
        </p>
        <span>ID: ${cardData.id}</span>
    `;
}

// Функция загрузки карточки
function loadCard(cardNumber) {
    if (cardNumber >= 1 && cardNumber <= totalCards) {
        const cardDataItem = cardData[cardNumber - 1];
        updateCard(cardDataItem);
    } else {
        card.innerHTML = `<p>Карточка не найдена</p>`;
    }
}

// Обработчики кнопок
btnNext.addEventListener('click', () => {
    count = count < totalCards ? count + 1 : 1;
    loadCard(count);
});

btnPrev.addEventListener('click', () => {
    count = count > 1 ? count - 1 : totalCards;
    loadCard(count);
});

// Загружаем первую карточку при загрузке страницы
loadCard(count);

// Weather - демо версия
const cityInput = document.querySelector('.cityName');
const citySpan = document.querySelector('.city');
const tempSpan = document.querySelector('.temp');

// Демо-данные для популярных городов
const demoWeatherData = {
    'москва': { name: 'Москва', country: 'RU', temp: 15, desc: 'облачно' },
    'лондон': { name: 'Лондон', country: 'GB', temp: 12, desc: 'дождь' },
    'нью-йорк': { name: 'Нью-Йорк', country: 'US', temp: 20, desc: 'солнечно' },
    'токио': { name: 'Токио', country: 'JP', temp: 18, desc: 'ясно' },
    'париж': { name: 'Париж', country: 'FR', temp: 16, desc: 'переменная облачность' },
    'берлин': { name: 'Берлин', country: 'DE', temp: 14, desc: 'пасмурно' }
};

cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        const cityName = cityInput.value.trim().toLowerCase();
        
        if (!cityName) {
            citySpan.textContent = 'Введите название города';
            tempSpan.textContent = '';
            return;
        }

        const weatherData = demoWeatherData[cityName];

        if (weatherData) {
            citySpan.textContent = `Город: ${weatherData.name}, ${weatherData.country}`;
            tempSpan.textContent = `Температура: ${weatherData.temp}°C, ${weatherData.desc}`;
        } else {
            citySpan.textContent = 'Город не найден. Попробуйте: Москва, Лондон, Нью-Йорк, Токио';
            tempSpan.textContent = '';
        }
    }
});