const sliderContainer = document.querySelector('.recommendation > ul');

if (sliderContainer) {
    const initialSlides = Array.from(sliderContainer.children);
    const slideItemWidth = 330;
    
    for (let cycle = 0; cycle < 2; cycle++) {
        initialSlides.forEach(slide => {
            const slideClone = slide.cloneNode(true);
            sliderContainer.appendChild(slideClone);
        });
    }

    const baseScrollWidth = initialSlides.length * slideItemWidth;
    sliderContainer.scrollLeft = baseScrollWidth;

    sliderContainer.addEventListener('wheel', (event) => {
        event.preventDefault();
        sliderContainer.scrollLeft += event.deltaY;
    });

    let isScrollResetting = false;

    sliderContainer.addEventListener('scroll', () => {
        if (isScrollResetting) {
            isScrollResetting = false;
            return;
        }
        
        const currentPosition = sliderContainer.scrollLeft;

        if (currentPosition >= baseScrollWidth * 1.5) {
            isScrollResetting = true;
            sliderContainer.style.scrollBehavior = 'auto';
            sliderContainer.scrollLeft = currentPosition - baseScrollWidth;
            
            setTimeout(() => {
                sliderContainer.style.scrollBehavior = 'smooth';
            }, 50);
        }

        if (currentPosition <= 0) {
            isScrollResetting = true;
            sliderContainer.style.scrollBehavior = 'auto';
            sliderContainer.scrollLeft = currentPosition + baseScrollWidth;
            
            setTimeout(() => {
                sliderContainer.style.scrollBehavior = 'smooth';
            }, 50);
        }
    });

    const btnLeft = document.querySelector('.slider-btn-left');
    const btnRight = document.querySelector('.slider-btn-right');

    if (btnLeft && btnRight) {
        btnLeft.addEventListener('click', () => {
            sliderContainer.style.scrollBehavior = 'smooth';
            sliderContainer.scrollLeft -= slideItemWidth;
        });

        btnRight.addEventListener('click', () => {
            sliderContainer.style.scrollBehavior = 'smooth';
            sliderContainer.scrollLeft += slideItemWidth;
        });
    }
}