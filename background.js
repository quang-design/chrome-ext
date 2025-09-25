const KEY = "rbOn";

chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.sync.get(KEY, (res) => {
        if (typeof res[KEY] === "undefined") chrome.storage.sync.set({ [KEY]: false });
    });
});

chrome.commands.onCommand.addListener(async (cmd) => {
    if (cmd !== "toggle-borders") return;
    const { [KEY]: on = false } = await chrome.storage.sync.get(KEY);
    await chrome.storage.sync.set({ [KEY]: !on }); // Triggers all tabs via onChanged
});