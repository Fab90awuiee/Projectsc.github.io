const hoursBlock = document.querySelector('.timer__hours');
const minutesBlock = document.querySelector('.timer__minutes');
const secondsBlock = document.querySelector('.timer__seconds');
const daysBlock = document.querySelector('.timer__days');

let interval;

// Массивы склонений
const daysWords = ['день', 'дня', 'дней'];
const hoursWords = ['час', 'часа', 'часов'];
const minutesWords = ['минута', 'минуты', 'минут'];
const secondsWords = ['секунда', 'секунды', 'секунд'];

// Функция выбора нужного окончания слова
const numWord = (value, words) => {
    value = Math.abs(value) % 100;
    const lastDigit = value % 10;

    if ((value >= 11 && value <= 19)) return words[2];
    if (lastDigit === 1) return words[0];
    if (lastDigit >= 2 && lastDigit <= 4) return words[1];

    return words[2];
};

// Обновляем таймер каждую секунд\
const updateTimer = () => {
    const now = new Date();
    const deadline = new Date('2025-11-24T00:00:00Z');
    const timeRemaining = (deadline - now) / 1000;

    const totalDays = Math.floor(timeRemaining / 60 / 60 / 24);
    const hours = Math.floor((timeRemaining / 60 / 60) % 24);
    const minutes = Math.floor((timeRemaining / 60) % 60);
    const seconds = Math.floor(timeRemaining % 60);

    // Формируем форматированные значения
    const formattedDays = totalDays < 10 ? '0' + totalDays : totalDays;
    const formattedHours = hours < 10 ? '0' + hours : hours;
    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
    const formattedSeconds = seconds < 10 ? '0' + seconds : seconds;

    // Отображение значений
    daysBlock.textContent = formattedDays;
    hoursBlock.textContent = formattedHours;
    minutesBlock.textContent = formattedMinutes;
    secondsBlock.textContent = formattedSeconds;

    // Склонение слов
    daysBlock.nextElementSibling.textContent = numWord(totalDays, daysWords);
    hoursBlock.nextElementSibling.textContent = numWord(hours, hoursWords);
    minutesBlock.nextElementSibling.textContent = numWord(minutes, minutesWords);
    secondsBlock.nextElementSibling.textContent = numWord(seconds, secondsWords);

    // Закраска элементов красным, если время прошло
    if (timeRemaining <= 0) {
        clearInterval(interval);
        daysBlock.style.color = '#ff0000'; // красный цвет
        hoursBlock.style.color = '#ff0000';
        minutesBlock.style.color = '#ff0000';
        secondsBlock.style.color = '#ff0000';
    }
};

// Начинаем отсчет
updateTimer();
interval = setInterval(updateTimer, 1000);

// Проверка тестового случая для демонстрации функции склонения
console.log(numWord(11, secondsWords));