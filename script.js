// Set your launch date here (YYYY-MM-DDTHH:MM:SS format)
const launchDate = new Date('2025-10-01T12:00:00');

function updateCountdown() {
    const now = new Date();
    const diff = launchDate - now;
    if (diff <= 0) {
        document.getElementById('countdown').style.display = 'none';
        document.getElementById('live-message').style.display = 'block';
        return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);
