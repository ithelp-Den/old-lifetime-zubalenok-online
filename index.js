document.querySelectorAll(".accordion-header").forEach(button => {
    button.addEventListener("click", () => {
        const accordionItem = button.parentElement;

        // Закрываем все остальные
        document.querySelectorAll(".accordion-item").forEach(item => {
            if (item !== accordionItem) {
                item.classList.remove("active");
            }
        });

        // Переключаем текущий
        accordionItem.classList.toggle("active");
    });
});


// Видео в попапе: отзывы — вертикальные Shorts на всю высоту, главное видео — 16:9
if (window.Fancybox) {
    Fancybox.bind('[data-fancybox="shorts"]', {
        mainClass: 'fancybox-shorts',
        Html: { videoRatio: 9 / 16 },
    });
    Fancybox.bind('[data-fancybox="video"]');
}


document.querySelectorAll('.slider-wrapper').forEach(wrapper => {
    const slider = wrapper.querySelector('.slider');
    const slides = wrapper.querySelectorAll('.slide');
    const progressBar = wrapper.querySelector('.progress-bar');
    const prevBtn = wrapper.querySelector('.slider-prev');
    const nextBtn = wrapper.querySelector('.slider-next');

    // Ширина слайда в rem (см. .slide в style.css)
    const step = 28.2;

    let index = 0;
    let startX = 0;
    let startY = 0;
    let moveX = 0;
    let moveY = 0;

    function getMaxIndex() {
        const remInPx = parseFloat(getComputedStyle(document.documentElement).fontSize);
        const visibleSlides = Math.max(1, Math.floor(wrapper.clientWidth / (step * remInPx)));
        return Math.max(0, slides.length - visibleSlides);
    }

    let maxIndex = getMaxIndex();

    function updateSlider() {
        if (index > maxIndex) index = maxIndex;

        slider.style.transform = `translateX(-${index * step}rem)`;

        if (progressBar) {
            const progress = ((index + 1) / (maxIndex + 1)) * 100;
            progressBar.style.width = `${progress}%`;
        }
    }

    nextBtn.addEventListener('click', () => {
        if (index < maxIndex) {
            index++;
            updateSlider();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (index > 0) {
            index--;
            updateSlider();
        }
    });

    // Поддержка свайпа
    slider.addEventListener('touchstart', e => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        moveX = 0;
        moveY = 0;
    }, { passive: true });

    slider.addEventListener('touchmove', e => {
        moveX = e.touches[0].clientX - startX;
        moveY = e.touches[0].clientY - startY;
    }, { passive: true });

    slider.addEventListener('touchend', () => {
        // Вертикальный скролл страницы не листает слайдер
        if (Math.abs(moveX) < 50 || Math.abs(moveX) < Math.abs(moveY)) return;

        if (moveX < 0 && index < maxIndex) {
            index++;
        } else if (moveX > 0 && index > 0) {
            index--;
        }

        updateSlider();
    });

    // Обновление при изменении размера окна
    window.addEventListener('resize', () => {
        maxIndex = getMaxIndex();
        updateSlider();
    });

    updateSlider();
});


// Плашки появляются, когда их блок попадает в экран
function revealOnScroll(target, items) {
    if (!target) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            items.forEach(([el, className]) => {
                if (el) el.classList.toggle(className, entry.isIntersecting);
            });
        });
    }, { rootMargin: '0px 0px -20% 0px' });

    observer.observe(target);
}

revealOnScroll(document.querySelector('.forever-wrap'), [
    [document.querySelector('.forever-btn-1'), 'visible'],
    [document.querySelector('.forever-btn-2'), 'visible2'],
]);

[
    ['.c6-flying-div1', 'visible3'],
    ['.c6-flying-div2', 'visible4'],
    ['.c6-flying-div3', 'visible5'],
    ['.c6-flying-div4', 'visible6'],
].forEach(([selector, className]) => {
    const el = document.querySelector(selector);
    revealOnScroll(el, [[el, className]]);
});
