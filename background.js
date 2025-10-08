chrome.runtime.onInstalled.addListener(async function (details) {
    if (details.reason === "install") {
        chrome.tabs.create({ url: "https://euspy.app/login" });
        chrome.storage.local.set({
            customCPM: 9
        });
    } else if (details.reason === "update") {
        let customCPM = (await chrome.storage.local.get('customCPM')).customCPM;
        if (!customCPM) chrome.storage.local.set({
            customCPM: 9
        });
    }
});