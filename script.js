// Інформація про браузер та операційну систему
const systemInfo = {
    "Платформа": navigator.platform,
    "Операційна система": navigator.userAgentData?.platform || navigator.platform,
    "Браузер": navigator.userAgent,
    "Версія браузера": navigator.appVersion,
    "Мова браузера": navigator.language,
    "Кількість логічних процесорів": navigator.hardwareConcurrency,
    "Роздільна здатність екрана": screen.width + " x " + screen.height,
    "Cookies": navigator.cookieEnabled ? "Увімкнено" : "Вимкнено",
    "Часовий пояс": Intl.DateTimeFormat().resolvedOptions().timeZone
};

// Збереження інформації в localStorage
localStorage.setItem("systemInfo", JSON.stringify(systemInfo));

// Отримання збережених даних
const savedInfo = JSON.parse(localStorage.getItem("systemInfo"));

// Виведення інформації у футері
const infoContainer = document.getElementById("system-info");

for (const [key, value] of Object.entries(savedInfo)) {
    const paragraph = document.createElement("p");
    paragraph.textContent = `${key}: ${value}`;
    infoContainer.appendChild(paragraph);
}

// Отримання відгуків роботодавців
async function loadReviews() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/11/comments"
        );

        if (!response.ok) {
            throw new Error("Помилка сервера");
        }

        const comments = await response.json();
        const reviews = document.getElementById("reviews");

        comments.forEach(comment => {
            const review = document.createElement("div");
            review.className = "review";

            const name = document.createElement("h3");
            name.textContent = comment.name;

            const email = document.createElement("p");
            email.textContent = comment.email;
            email.className = "review-email";

            const text = document.createElement("p");
            text.textContent = comment.body;

            review.append(name, email, text);
            reviews.appendChild(review);
        });

    } catch (error) {
        document.getElementById("reviews").textContent =
            "Не вдалося завантажити відгуки.";
    }
}

loadReviews();

// Форма зворотного зв'язку

const modal = document.getElementById("contactModal");
const closeModal = document.getElementById("closeModal");

// Відкриття через 1 хвилину
setTimeout(() => {
    modal.showModal();
}, 60000);

// Закриття форми
closeModal.addEventListener("click", () => {
    modal.close();
});

// Перемикання теми

const themeButton = document.getElementById("theme-toggle");

function updateButton() {
    if (document.body.classList.contains("light-theme")) {
        themeButton.textContent = "Нічна тема";
    } else {
        themeButton.textContent = "Денна тема";
    }
}

// Визначення теми за часом
function isDaytime() {
    const hour = new Date().getHours();
    return hour >= 7 && hour < 21;
}

let daytime = isDaytime();

document.body.classList.toggle("light-theme", daytime);
updateButton();

// Ручне перемикання
themeButton.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    updateButton();
});

// Автоматична перевірка часу
setInterval(() => {
    const currentDaytime = isDaytime();

    if (currentDaytime !== daytime) {
        daytime = currentDaytime;
        document.body.classList.toggle("light-theme", daytime);
        updateButton();
    }
}, 30000);