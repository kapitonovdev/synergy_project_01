class ImageSlider {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.slide');
        this.dots = document.querySelectorAll('.dot');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.currentSlideInfo = document.getElementById('currentSlide');
        this.totalSlides = this.slides.length;
        this.autoPlayTimer = null;
        this.autoPlayDelay = 5000;
        this.isHovered = false;
        this.init();
    }
    
    init() {
        // Добавляем обработчики событий
        this.prevBtn.addEventListener('click', () => {
            this.prevSlide();
            this.resetAutoPlay();
        });
        this.nextBtn.addEventListener('click', () => {
            this.nextSlide();
            this.resetAutoPlay();
        });
        // Добавляем обработчики для точек
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.goToSlide(index);
                this.resetAutoPlay();
            });
        });
        // Добавляем поддержку клавиатуры
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.prevSlide();
                this.resetAutoPlay();
            } else if (e.key === 'ArrowRight') {
                this.nextSlide();
                this.resetAutoPlay();
            }
        });
        // Добавляем поддержку свайпов для мобильных устройств
        this.addTouchSupport();
        // Автоматическое переключение слайдов
        this.startAutoPlay();
        // Останавливаем автоплей при наведении мыши
        const sliderElem = document.querySelector('.slider');
        sliderElem.addEventListener('mouseenter', () => {
            this.isHovered = true;
            this.stopAutoPlay();
        });
        sliderElem.addEventListener('mouseleave', () => {
            this.isHovered = false;
            this.startAutoPlay();
        });
        // Обновляем информацию о текущем слайде
        this.updateSlideInfo();
        
        // Убеждаемся, что первый слайд активен
        this.updateSlider();
    }
    
    prevSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.updateSlider();
    }
    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
        this.updateSlider();
    }
    goToSlide(index) {
        if (index >= 0 && index < this.totalSlides) {
            this.currentSlide = index;
            this.updateSlider();
        }
    }
    updateSlider() {
        this.slides.forEach((slide, idx) => {
            slide.classList.remove('active');
            this.dots[idx].classList.remove('active');
        });
        this.slides[this.currentSlide].classList.add('active');
        this.dots[this.currentSlide].classList.add('active');
        this.updateSlideInfo();
    }
    updateSlideInfo() {
        this.currentSlideInfo.textContent = `Изображение ${this.currentSlide + 1} из ${this.totalSlides}`;
    }
    addTouchSupport() {
        const slider = document.querySelector('.slider');
        let startX = 0;
        let endX = 0;
        slider.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        slider.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            this.handleSwipe(startX, endX);
            this.resetAutoPlay();
        });
    }
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const diff = startX - endX;
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                this.nextSlide();
            } else {
                this.prevSlide();
            }
        }
    }
    startAutoPlay() {
        this.stopAutoPlay();
        this.autoPlayTimer = setInterval(() => {
            if (!this.isHovered) {
                this.nextSlide();
            }
        }, this.autoPlayDelay);
    }
    stopAutoPlay() {
        if (this.autoPlayTimer) {
            clearInterval(this.autoPlayTimer);
            this.autoPlayTimer = null;
        }
    }
    resetAutoPlay() {
        this.stopAutoPlay();
        this.startAutoPlay();
    }
    addImageLoadAnimation() {
        this.slides.forEach((slide, index) => {
            const img = slide.querySelector('img');
            img.addEventListener('load', () => {
                slide.style.opacity = '0';
                setTimeout(() => {
                    slide.style.opacity = '1';
                }, index * 100);
            });
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const slider = new ImageSlider();
    slider.addImageLoadAnimation();
    
    // Индикатор загрузки
    const loadingIndicator = document.createElement('div');
    loadingIndicator.className = 'loading-indicator';
    loadingIndicator.innerHTML = 'Загрузка изображений...';
    loadingIndicator.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 10px 20px;
        border-radius: 5px;
        z-index: 1000;
    `;
    document.querySelector('.slider').appendChild(loadingIndicator);
    Promise.all(
        Array.from(document.querySelectorAll('.slide img')).map(img => {
            return new Promise((resolve) => {
                if (img.complete) {
                    resolve();
                } else {
                    img.addEventListener('load', resolve);
                    img.addEventListener('error', resolve);
                }
            });
        })
    ).then(() => {
        setTimeout(() => {
            loadingIndicator.style.opacity = '0';
            setTimeout(() => {
                loadingIndicator.remove();
            }, 500);
        }, 1000);
    });
    const container = document.querySelector('.container');
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        container.style.transform = `translate(${x * 5}px, ${y * 5}px)`;
    });
    // IntersectionObserver для анимации появления
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    document.querySelectorAll('.slide, .btn, .dot').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
}); 