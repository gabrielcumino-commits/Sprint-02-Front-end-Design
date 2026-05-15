// ===========================
// SENSE+ SHARED UTILITIES
// ===========================

// Navigate to page
function goTo(page) {
  window.location.href = page;
}

// Simulate haptic-style button feedback
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('pointerdown', () => {
      btn.style.transform = 'scale(0.97)';
    });
    btn.addEventListener('pointerup', () => {
      btn.style.transform = '';
    });
  });
});