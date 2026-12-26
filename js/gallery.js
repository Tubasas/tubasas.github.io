import PhotoSwipeLightbox from 'https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe-lightbox.esm.js';

const galleryElementHero = document.querySelector('#hero-gallery');
const galleryElementArt = document.querySelector('#art-gallery');
const galleryElementCharacter = document.querySelector('#character-sheet-gallery');

if (galleryElementHero) {
    const resizeObserver = new ResizeObserver((entries) => {
        const styles = getComputedStyle(galleryElementHero);
        const rowHeight = parseFloat(styles.gridAutoRows);
        const rowGap = parseFloat(styles.rowGap);

        for (const { target } of entries) {
            const height = target.getBoundingClientRect().height;
            const rowSpan = Math.ceil((height + rowGap) / (rowHeight + rowGap));
            target.style.gridRowEnd = `span ${rowSpan}`;
        }
    });

    galleryElementHero.querySelectorAll('.photo-gallery-item').forEach((item) => {
        resizeObserver.observe(item);
    });
}

const lightboxHero = new PhotoSwipeLightbox({
    gallery: '#hero-gallery',
    children: 'a',
    pswpModule: () => import('https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.esm.js')
});

if (galleryElementCharacter) {
    const resizeObserver = new ResizeObserver((entries) => {
        const styles = getComputedStyle(galleryElementCharacter);
        const rowHeight = parseFloat(styles.gridAutoRows);
        const rowGap = parseFloat(styles.rowGap);

        for (const { target } of entries) {
            const height = target.getBoundingClientRect().height;
            const rowSpan = Math.ceil((height + rowGap) / (rowHeight + rowGap));
            target.style.gridRowEnd = `span ${rowSpan}`;
        }
    });

    galleryElementCharacter.querySelectorAll('.photo-gallery-item').forEach((item) => {
        resizeObserver.observe(item);
    });
}

const lightboxCharacterSheet = new PhotoSwipeLightbox({
    gallery: '#character-sheet-gallery',
    children: 'a',
    pswpModule: () => import('https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.esm.js')
});

if (galleryElementArt) {
    const resizeObserver = new ResizeObserver((entries) => {
        const styles = getComputedStyle(galleryElementCharacter);
        const rowHeight = parseFloat(styles.gridAutoRows);
        const rowGap = parseFloat(styles.rowGap);

        for (const { target } of entries) {
            const height = target.getBoundingClientRect().height;
            const rowSpan = Math.ceil((height + rowGap) / (rowHeight + rowGap));
            target.style.gridRowEnd = `span ${rowSpan}`;
        }
    });

    galleryElementCharacter.querySelectorAll('.photo-gallery-item').forEach((item) => {
        resizeObserver.observe(item);
    });
}

const lightboxArt = new PhotoSwipeLightbox({
    gallery: '#art-gallery',
    children: 'a',
    pswpModule: () => import('https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.esm.js')
});

lightboxHero.init();
lightboxCharacterSheet.init();
lightboxArt.init();