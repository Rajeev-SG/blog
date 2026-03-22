document.addEventListener('DOMContentLoaded', () => {
    const article = document.querySelector('.post');
    const progressBar = document.querySelector('[data-reading-progress-bar]');

    if (!article || !progressBar) {
        return;
    }

    const updateProgress = () => {
        const articleRect = article.getBoundingClientRect();
        const articleTop = window.scrollY + articleRect.top;
        const articleHeight = article.offsetHeight;
        const viewportHeight = window.innerHeight;
        const maxScroll = Math.max(articleHeight - viewportHeight, 1);
        const currentScroll = Math.min(
            Math.max(window.scrollY - articleTop, 0),
            maxScroll
        );
        const progress = Math.min((currentScroll / maxScroll) * 100, 100);

        progressBar.style.width = `${progress}%`;
        progressBar.setAttribute('aria-valuenow', `${Math.round(progress)}`);
    };

    let rafId = null;
    const queueUpdate = () => {
        if (rafId !== null) {
            return;
        }

        rafId = window.requestAnimationFrame(() => {
            updateProgress();
            rafId = null;
        });
    };

    updateProgress();
    window.addEventListener('scroll', queueUpdate, { passive: true });
    window.addEventListener('resize', queueUpdate);
});
