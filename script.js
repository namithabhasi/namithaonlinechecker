function checkConnection() {
  const statusText = document.getElementById('statusText');
  const card = document.getElementById('statusCard');

  // Show "Checking..." with spinner
  statusText.innerHTML = `
    <div class="checking">
      <div class="spinner"></div>
      <span>Checking...</span>
    </div>
  `;
  card.classList.remove('online', 'offline');

  // Wait 2 seconds then show the result
  setTimeout(() => {
    if (navigator.onLine) {
      card.classList.add('online');
      statusText.innerHTML = '<span style="color:#00c853;">●</span> You are Online';
    } else {
      card.classList.add('offline');
      statusText.innerHTML = '<span style="color:#d50000;">●</span> You are Offline';
    }
  }, 2000);
}

// Run on button click
document.getElementById('checkBtn').addEventListener('click', checkConnection);

// Auto check once on page load
window.addEventListener('load', checkConnection);
