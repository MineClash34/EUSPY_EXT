let eventInterval = setInterval(async () => {
    let customCPM = document.querySelector(".EUSPY_inputCustomCPM");
    if (customCPM) {
        clearInterval(eventInterval);
        customCPM.addEventListener("change", (e) => {
            chrome.storage.local.set({
                customCPM: e.target.value
            });  
        })
    }
}, 100)

setInterval(async () => {
    let customCPM = document.querySelector(".EUSPY_inputCustomCPM");
    if (customCPM) {
        if (customCPM.getAttribute("value") === "-1") {
            let customCPMValue = (await chrome.storage.local.get('customCPM')).customCPM;
            if (!customCPMValue) {
                chrome.storage.local.set({
                    customCPM: 9
                });    
                customCPMValue = 9;
            }
            customCPM.value = customCPMValue;
            customCPM.setAttribute("value", customCPMValue);
            document.querySelector("#EUSPY_customCPM").innerText = customCPMValue;
            CPM = customCPMValue;
            let span = document.createElement("span");
            span.style.display = "none";
            span.className = "EUSPY_customCPM";
            span.innerText = customCPMValue;
            document.body.appendChild(span);
        }
    }
}, 100)