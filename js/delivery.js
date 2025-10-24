document.addEventListener('DOMContentLoaded', function() {
  const videoPlaceholder = document.querySelector('.video-placeholder');
  const videoEmbed = document.querySelector('.video-embed');
  const iframe = videoEmbed.querySelector('iframe');
  
  if (videoPlaceholder) {
    videoPlaceholder.addEventListener('click', function() {
      // Add autoplay parameter to YouTube URL
      const src = iframe.src;
      if (!src.includes('autoplay=1')) {
        iframe.src = src + (src.includes('?') ? '&' : '?') + 'autoplay=1';
      }
      videoEmbed.classList.add('playing');
    });
  }
});