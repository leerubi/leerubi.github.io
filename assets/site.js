'use strict';

document.querySelectorAll('[data-video-src]').forEach(button => {
  button.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = button.dataset.videoSrc;
    frame.title = button.dataset.videoTitle || 'Research video';
    frame.className = 'video-frame';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    button.replaceWith(frame);
    frame.focus();
  });
});

document.querySelectorAll('[data-current-year]').forEach(element => { element.textContent = new Date().getFullYear(); });
