const modal = document.getElementById('loginModal');
const closeBtn = modal.querySelector('.close');

document.querySelectorAll('.add').forEach((btn) => {
    btn.onclick = () => {
        modal.classList.add('active');
    };
});

closeBtn.onclick = () => {
    modal.classList.remove('active');
};

modal.onclick = (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
};

const moreBtn = document.querySelector('.more-btn');

moreBtn.onclick = () => {
    modal.classList.add('active');
};

const cart = [];
const cartCount = document.getElementById('cartCount');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const cartItems = document.getElementById('cartItems');

const loginModal = document.getElementById('loginModal');

/* ADD басқанда */
document.querySelectorAll('.add').forEach((btn) => {
    btn.onclick = () => {
        const card = btn.closest('.card');
        const img = card.querySelector('img').src;
        const title = card.querySelector('.title').innerText;

        cart.push({ img, title });
        cartCount.innerText = cart.length;
    };
});

/* КОРЗИНАНЫ АШУ */
cartBtn.onclick = () => {
    cartItems.innerHTML = '';

    cart.forEach((item) => {
        cartItems.innerHTML += `
    <div class="cart-item">
        <img src="${item.img}">
        <span>${item.title}</span>
    </div>
    `;
    });

    cartModal.classList.add('active');
};

/* BUY → ЛОГИН */
document.querySelector('.buy-btn').onclick = () => {
    cartModal.classList.remove('active');
    loginModal.classList.add('active');
};

/* ЖАБУ (X) */
cartModal.querySelector('.close').onclick = () => {
    cartModal.classList.remove('active');
};

const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.card');

searchInput.addEventListener('input', () => {
    const value = searchInput.value.toLowerCase();

    cards.forEach((card) => {
        const title = card.querySelector('.title').innerText.toLowerCase();

        if (title.includes(value)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});



document.addEventListener(
    'click',
    () => {
        const music = document.getElementById('bg-music');
        music.play();
    },
    { once: true }
);
