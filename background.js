// Inject/remove CSS on shortcut
let active = false;

chrome.commands.onCommand.addListener(async (command, tab) => {
    if (command !== "toggle-borders" || !tab?.id) return;

    if (!active) {
        await chrome.scripting.insertCSS({
            target: { tabId: tab.id },
            files: ["styles.css"]
        });
        active = true;
    } else {
        await chrome.scripting.removeCSS({
            target: { tabId: tab.id },
            files: ["styles.css"]
        });
        active = false;
    }
});