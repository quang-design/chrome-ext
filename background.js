// Create the context menu on install/update
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: "rb-toggle",
        title: "Toggle red borders",
        contexts: ["all"]
    });
});

// Send a toggle message to the active tab when clicked
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
    if (info.menuItemId !== "rb-toggle" || !tab?.id) return;
    try {
        await chrome.tabs.sendMessage(tab.id, { type: "RB_TOGGLE" });
    } catch (e) {
        // Content script might not be injected on special pages
        console.debug("RB_TOGGLE failed:", e?.message);
    }
});