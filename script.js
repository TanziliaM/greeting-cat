// Получение элементов DOM
const nameInput = document.getElementById('nameInput');
const greetButton = document.getElementById('greetButton');
const output = document.getElementById('output');

// Базовый URL для API с котами
const CAT_API_URL = 'https://cataas.com/cat';

// Функция для получения случайного кота
const fetchCatImage = async () => {
    try {
        const response = await fetch(`${CAT_API_URL}?${Date.now()}`);
        
        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }
        
        const imageUrl = response.url;
        return imageUrl;
    } catch (error) {
        console.error('Ошибка при загрузке кота:', error);
        return null;
    }
};

// Функция отображения приветствия с котом
const displayGreetingWithCat = (name, catImageUrl) => {
    output.innerHTML = '';
    output.classList.remove('hidden');

    const greetingText = document.createElement('div');
    greetingText.className = 'greeting-text';
    greetingText.textContent = `Привет, ${name}! 👋`;

    output.appendChild(greetingText);

    if (catImageUrl) {
        const catImg = document.createElement('img');
        catImg.className = 'cat-image';
        catImg.src = catImageUrl;
        catImg.alt = 'Случайный кот';
        catImg.loading = 'lazy';
        output.appendChild(catImg);
    }
};

// Основная функция приветствия
const greet = async () => {
    const name = nameInput.value.trim();
    
    if (name === '') {
        output.classList.add('hidden');
        output.innerHTML = '';
        return;
    }
    
    output.classList.remove('hidden');
    output.innerHTML = '<div class="greeting-text">Загружаем кота... 🐱</div>';
    
    const catImageUrl = await fetchCatImage();
    
    displayGreetingWithCat(name, catImageUrl);
    
    nameInput.value = '';
};

// Обработчики событий
greetButton.addEventListener('click', greet);

nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') greet();
});

nameInput.addEventListener('input', () => {
    if (nameInput.value.trim() === '') {
        output.classList.add('hidden');
        output.innerHTML = '';
    }
});

window.addEventListener('load', () => nameInput.focus());