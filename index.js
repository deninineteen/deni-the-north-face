const moreImages = [
    'SaveTik.co_7571237249593986318_14.jpeg',
    'SaveTik.co_7571237249593986318_18.jpeg',
    'SaveTik.co_7571237249593986318_19.jpeg',
    'SaveTik.co_7568990300945779998_2.jpeg',
    'SaveTik.co_7456632807041862954_1.jpeg',
    'SaveTik.co_7574225377967508766_1.jpeg',
    'SaveTik.co_7573336851583356191_11.jpeg',
    'SaveTik.co_7569736579212725559_1.jpeg',
];

const btn = document.getElementById('loadMore');
const gallery = document.getElementById('gallery');

btn.addEventListener('click', () => {
    moreImages.forEach((src) => {
        const img = document.createElement('img');
        img.src = src;
        gallery.appendChild(img);
    });
    btn.style.display = 'none';
});

const slider = document.getElementById('slider');

document.getElementById('next').onclick = () => {
    slider.scrollLeft += 260;
};

document.getElementById('prev').onclick = () => {
    slider.scrollLeft -= 260;
};

const modal = document.getElementById('loginModal');
const closeBtn = modal.querySelector('.close');

document.querySelectorAll('.add').forEach((btn) => {
    btn.onclick = () => modal.classList.add('active');
});

closeBtn.onclick = () => modal.classList.remove('active');

modal.onclick = (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
};

const joinBtn = document.querySelector('.join-btn');
joinBtn.onclick = () => {
    modal.classList.add('active');
};

document.addEventListener(
    'click',
    () => {
        const music = document.getElementById('bg-music');
        music.play();
    },
    { once: true }
);
