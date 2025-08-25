document.addEventListener('DOMContentLoaded', () => {
    // Selectors for DOM elements
    const imageGrid = document.querySelector('.ImageBox');
    const allImages = document.querySelectorAll('.ImageBox img');
    const filterButtons = document.querySelectorAll('.filter-buttons button');
    const modal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const closeBtn = document.querySelector('.close-btn');
    const zoomInBtn = document.getElementById('zoom-in-btn');
    const zoomOutBtn = document.getElementById('zoom-out-btn');
    
    let currentImageIndex = 0;
    let currentZoom = 1;
    let filteredImages = Array.from(allImages);

    // Function to filter images
    const filterImages = (filter) => {
        allImages.forEach(image => {
            if (filter === 'all' || image.dataset.category === filter) {
                image.style.display = 'block';
            } else {
                image.style.display = 'none';
            }
        });
        filteredImages = Array.from(allImages).filter(img => img.style.display !== 'none');
    };

    // Event listener for filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active state of buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.dataset.filter;
            filterImages(filter);
        });
    });

    // Event listener for opening modal
    imageGrid.addEventListener('click', (e) => {
        if (e.target.tagName === 'IMG') {
            const clickedSrc = e.target.src;
            currentImageIndex = filteredImages.findIndex(img => img.src === clickedSrc);

            modalImage.src = clickedSrc;
            modal.classList.add('open');
            currentZoom = 1;
            modalImage.style.transform = `scale(${currentZoom})`;
        }
    });

    // Event listener for "Next" button
    nextBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
        modalImage.src = filteredImages[currentImageIndex].src;
        resetZoom();
    });

    // Event listener for "Previous" button
    prevBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
        modalImage.src = filteredImages[currentImageIndex].src;
        resetZoom();
    });

    // Event listener for closing modal
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('open');
    });

    // Event listener for zooming in
    zoomInBtn.addEventListener('click', () => {
        currentZoom += 0.2;
        modalImage.style.transform = `scale(${currentZoom})`;
    });

    // Event listener for zooming out
    zoomOutBtn.addEventListener('click', () => {
        if (currentZoom > 0.4) {
            currentZoom -= 0.2;
            modalImage.style.transform = `scale(${currentZoom})`;
        }
    });

    // Helper function to reset zoom
    const resetZoom = () => {
        currentZoom = 1;
        modalImage.style.transform = `scale(${currentZoom})`;
    }
});