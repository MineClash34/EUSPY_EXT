if (localStorage.getItem("uuid")) {
    chrome.storage.local.set({
        euspy_uuid: localStorage.getItem("uuid")
    });
}