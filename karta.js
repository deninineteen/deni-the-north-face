const form = document.getElementById('cardForm');
const closeBtn = document.querySelector('.close');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Неверные данные, попробуйте снова!');
});

closeBtn.addEventListener('click', () => {
    window.location.href = 'index.html'; // назад на главную
});
