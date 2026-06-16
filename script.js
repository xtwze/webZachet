// Начальные данные (как в задании)
let posts = [
    {
        id: 1,
        title: "Марк Цукенберг продемонстрировал работу VR-гарнитуры Project Cambria",
        content: "Глава Meta Марк Цукенберг опубликовал в Facebook видео...",
        category: "Технологии",
        author: "Иван Иванов",
        status: "active"
    },
    {
        id: 2,
        title: "Стремление OpenAI к росту оказывает давление на стартапы в сфере AI",
        content: "Поскольку OpenAI трансформируется...",
        category: "Искусственный интеллект",
        author: "Петр Петров",
        status: "active"
    }
];

// Получаем элементы со страницы
const postsContainer = document.getElementById('posts-container');
const archiveList = document.getElementById('archive-list');
const form = document.getElementById('create-form');

// Функция отрисовки активных постов
function renderPosts() {
    postsContainer.innerHTML = '';                    // Очищаем контейнер перед отрисовкой
    const activePosts = posts.filter(p => p.status === 'active'); // Только активные

    activePosts.forEach(post => {
        const postEl = document.createElement('div'); // Создаём карточку
        postEl.className = 'post';
        
        postEl.innerHTML = `
            <h3>${post.title}</h3>
            <p><strong>Автор:</strong> ${post.author}</p>
            <p><strong>Категория:</strong> ${post.category}</p>
            <p>${post.content.substring(0, 180)}...</p>
            <button class="btn btn-delete" data-id="${post.id}">Удалить</button>
            <button class="btn btn-archive" data-id="${post.id}">Архивировать</button>
        `;
        postsContainer.appendChild(postEl);
    });

    // Назначаем обработчики событий на кнопки
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', () => deletePost(+btn.dataset.id));
    });
    
    document.querySelectorAll('.btn-archive').forEach(btn => {
        btn.addEventListener('click', () => archivePost(+btn.dataset.id));
    });
}

// Функция отрисовки архива
function renderArchive() {
    archiveList.innerHTML = '';
    const archived = posts.filter(p => p.status === 'archive');

    archived.forEach(post => {
        const li = document.createElement('li');
        li.textContent = `• ${post.title}`;
        archiveList.appendChild(li);
    });
}

// Обработка отправки формы
form.addEventListener('submit', (e) => {
    e.preventDefault();                    // Отменяем стандартную отправку формы

    const newPost = {
        id: Date.now(),                    // Уникальный id
        title: document.getElementById('title').value,
        content: document.getElementById('content').value,
        author: document.getElementById('author').value,
        category: document.getElementById('category').value,
        status: 'active'
    };
    
    posts.unshift(newPost);                // Добавляем в начало массива
    renderPosts();                         // Перерисовываем список
    renderArchive();                       // Перерисовываем архив
    form.reset();                          // Очищаем форму
});

// Удаление записи
function deletePost(id) {
    if (confirm('Вы действительно хотите удалить эту запись?')) {
        posts = posts.filter(p => p.id !== id); // Удаляем из массива
        renderPosts();
        renderArchive();
    }
}

// Перемещение в архив
function archivePost(id) {
    const post = posts.find(p => p.id === id);
    if (post) {
        post.status = 'archive';           // Меняем статус
        renderPosts();
        renderArchive();
    }
}

// Запуск при загрузке страницы
renderPosts();
renderArchive();