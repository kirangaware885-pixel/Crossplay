document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Booking confirmed! See you at CrossPlay 🎮");
});
document.addEventListener('DOMContentLoaded', function() {
  const getStartedBtn = document.getElementById('getStartedBtn');
  const landing = document.getElementById('landing');
  const mainContent = document.getElementById('mainContent');
  if (getStartedBtn) {
    getStartedBtn.addEventListener('click', function() {
      landing.style.display = 'none';
      mainContent.style.display = 'block';
    });
  }
});