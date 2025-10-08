let ads = new Array();
let href = window.location.href;

setInterval(() => {
    let chartsButton = document.querySelectorAll(".EUSPY_charts");
    for (let i = 0; i < chartsButton.length; i++) {
        let button = chartsButton[i];
        if (!ads.find((i) => i.button === button)) {
            let adsIndex = ads.push({
                button: button,
                data: null
            });
            let data = button.querySelector("span.chartsSpanData");
            data = JSON.parse(data.innerHTML.trim());
            button.addEventListener("click", async () => {
                let historicData = ads[adsIndex - 1].data;
                if (!historicData) {
                    let response = await fetch(`https://euspy.app/api/ads/impressions`, {
                        "method": "POST",
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json',
                            "Authorization": (await chrome.storage.local.get('euspy_uuid')).euspy_uuid
                        },
                        body: JSON.stringify(data)
                    })
                    response = await response.json();
                    historicData = response;
                    ads[adsIndex - 1].data = response;
                }
                let popup = document.createElement('div');
                popup.style.position = 'fixed';
                popup.style.top = '50%';
                popup.style.left = '50%';
                popup.style.transform = 'translate(-50%, -50%)';
                popup.style.backgroundColor = '#ffffff';
                popup.style.padding = '20px';
                popup.style.paddingBottom = "5px";
                popup.style.borderRadius = "10px";
                popup.style.zIndex = '9999';

                let charts;

                if (historicData.error && (historicData.code === 5 || historicData.code === 9)) {
                    popup.innerText = "You need to upgrade to PREMIUM Plan to use this feature!";
                    let loginButton = document.createElement("button");
                    loginButton.style = "margin:5px auto;border:none;width:100%;background: #2563eb;padding: 10px;display: block;border-radius: 7px;color: #F5F5F5;white-space: nowrap;text-align:center;font-weight:600;letter-spacing:0.5px;";
                    loginButton.innerText = "Upgrade Now!";
                    loginButton.setAttribute("onmouseover", "this.style.cursor='pointer'");
                    let loginA = document.createElement("a");
                    loginA.href = "https://euspy.app/login";
                    loginA.target = "_blank";
                    loginA.appendChild(loginButton);
                    popup.appendChild(loginA);
                    
                } else {
                    charts = document.createElement("canvas");
                    popup.style.width = "50vw";
                    popup.style.height = "auto";
                    popup.appendChild(charts);
                }

                let closeBtn = document.createElement('span');
                closeBtn.innerText = '✖';
                closeBtn.style.position = 'absolute';
                closeBtn.style.top = '3px';
                closeBtn.style.right = '6px';
                closeBtn.style.cursor = 'pointer';
                closeBtn.addEventListener('click', closeCharts);
                popup.appendChild(closeBtn);

                document.body.appendChild(popup);

                // Créer un overlay pour griser le reste de la page
                let overlay = document.createElement('div');
                overlay.style.position = 'fixed';
                overlay.style.top = '0';
                overlay.style.left = '0';
                overlay.style.width = '100%';
                overlay.style.height = '100%';
                overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.5)'; // Gris semi-transparent
                overlay.style.zIndex = '9998';

                // Ajouter l'overlay au corps du document
                document.body.appendChild(overlay);

                function closeCharts() {
                    document.body.removeChild(popup);
                    document.body.removeChild(overlay);
                }
            
                closeBtn.addEventListener('click', closeCharts);
                overlay.addEventListener('click', closeCharts);

                if (Array.isArray(historicData)) {
                    let fullData = historicData.concat({x: (new Date().toISOString().split('T')[0]), y: data.currentImpression});

                    new Chart(charts, {
                        type: 'line',
                        data: {
                            labels: fullData.map(row => row.x),
                            datasets: [{
                                label: 'Impression by day',
                                data: fullData.map(row => row.y),
                                borderWidth: 3,
                                fill: false,
                                borderColor: 'rgb(37, 99, 235)',
                            }]
                        },
                        options: {
                            scales: {
                                y: {
                                    beginAtZero: true
                                }
                            }
                        }
                    })
                }
            })
        }
    }
}, 200);


let accepted_className = ["xh8yej3", "xh8yej3 card-ad", "xh8yej3 oneuse card-ad"];
let knownID = new Array();
let filterAdded = false;
let filterActive = false;
let filterInterval;
setInterval(() => {
    let type = document.querySelector(".EUSPY_subType");
    if (!type) return;
    type = Number(type.innerText);
    let IS_toggle = document.querySelector(".EUSPY_toggle-IS");
    if (IS_toggle && !filterAdded) {
        filterAdded = true;
        IS_toggle.addEventListener("click", () => {
            if (type < 1) {
                let uncheckInterval = setInterval(() => { if (document.querySelector("#IS_toggle").checked) { document.querySelector("#IS_toggle").checked = false; clearInterval(uncheckInterval); } }, 50);
                let popup = document.createElement('div');
                popup.style.position = 'fixed';
                popup.style.top = '50%';
                popup.style.left = '50%';
                popup.style.transform = 'translate(-50%, -50%)';
                popup.style.backgroundColor = '#ffffff';
                popup.style.padding = '20px';
                popup.style.paddingBottom = "5px";
                popup.style.borderRadius = "10px";
                popup.style.zIndex = '9999';
                popup.innerText = "You need to upgrade to PREMIUM Plan to use this feature!";

                let loginButton = document.createElement("button");
                loginButton.style = "margin:5px auto;border:none;width:100%;background: #2563eb;padding: 10px;display: block;border-radius: 7px;color: #F5F5F5;white-space: nowrap;text-align:center;font-weight:600;letter-spacing:0.5px;";
                loginButton.innerText = "Upgrade Now!";
                loginButton.setAttribute("onmouseover", "this.style.cursor='pointer'");
                let loginA = document.createElement("a");
                loginA.href = "https://euspy.app/login";
                loginA.target = "_blank";
                loginA.appendChild(loginButton);
                popup.appendChild(loginA);
                  
                let closeBtn = document.createElement('span');
                closeBtn.innerText = '✖';
                closeBtn.style.position = 'absolute';
                closeBtn.style.top = '3px';
                closeBtn.style.right = '6px';
                closeBtn.style.cursor = 'pointer';
                closeBtn.addEventListener('click', closeCharts);
                popup.appendChild(closeBtn);

                document.body.appendChild(popup);

                // Créer un overlay pour griser le reste de la page
                let overlay = document.createElement('div');
                overlay.style.position = 'fixed';
                overlay.style.top = '0';
                overlay.style.left = '0';
                overlay.style.width = '100%';
                overlay.style.height = '100%';
                overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.5)'; // Gris semi-transparent
                overlay.style.zIndex = '9998';

                // Ajouter l'overlay au corps du document
                document.body.appendChild(overlay);
                
                function closeCharts() {
                    document.body.removeChild(popup);
                    document.body.removeChild(overlay);
                }
                
                closeBtn.addEventListener('click', closeCharts);
                overlay.addEventListener('click', closeCharts);
                return;
            }
            if (!filterActive) {
                filterActive = true;
                filterInterval = setInterval(() => {
                    for (let i = 0; i < knownID.length; i++) {
                        if (knownID[i].isShopify !== true) {
                            if (!knownID[i].card.className.includes("sh")) knownID[i].card.className += " sh";
                            knownID[i].card.style.display = "none";
                        }
                        else {
                            if (knownID[i].card.className.includes("sh")) knownID[i].card.className = knownID[i].card.className.replace(" sh", "");
                            if (!knownID[i].card.className.includes("dh")) knownID[i].card.style.display = "block";
                        }
                    }
                }, 500)
            } else {
                clearInterval(filterInterval);
                filterActive = false;
                for (let i = 0; i < knownID.length; i++) {
                    if (knownID[i].card.className.includes("sh")) knownID[i].card.className = knownID[i].card.className.replace(" sh", "");
                    knownID[i].card.style.display = "block";
                }
            }
        })
    }
    let cards = document.querySelectorAll(".xh8yej3");
        for (let i = 0; i < cards.length; i++) {
            let id = cards[i].querySelector(".xt0e3qv > div > span");
            if (id) {
                if (!(accepted_className.includes(cards[i].className) || cards[i].className.includes("processed") || cards[i].className.includes(" sh") || cards[i].className.includes(" dh"))) continue;
                id = id.textContent.split(": ")[1];
                if (!cards[i].querySelector(".x1rg5ohu > a") || !cards[i].querySelector(".x1rg5ohu > a > span") || cards[i].querySelector(".x1rg5ohu > a > span").innerText === "") continue;
                if (!knownID.find((i) => i.id === id)) {
                    if (!cards[i].querySelector(".EUSPY_isShopify")) {
                        let isShopify = "pending";
                        let as = cards[i].querySelectorAll("a");
                        let a = as[1];
                        if (!a) isShopify = false;
                        if (isShopify != false && !a.href.startsWith("https://l.facebook.com/l.php?u=htt")) isShopify = false;
                        let url, domain;
                        if (isShopify != false) url = decodeURIComponent(a.href.split("https://l.facebook.com/l.php?u=")[1]).split("?")[0];
                        if (isShopify != false) domain = psl.parse((new URL(url)).host).domain;
                        let shopifyContainer = document.createElement("div");
                        shopifyContainer.style.display = "none";
                        shopifyContainer.style.justifyContent = "center";
                        shopifyContainer.style.marginLeft = "5px";
                        shopifyContainer.style.alignSelf = "center";
                        shopifyContainer.style.marginRight = "5px";
                        shopifyContainer.className = "EUSPY_isShopify";
                        shopifyContainer.innerHTML = `<svg width="16" height="16" viewBox="0 0 256 292" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid"><path d="M223.774 57.34c-.201-1.46-1.48-2.268-2.537-2.357-1.055-.088-23.383-1.743-23.383-1.743s-15.507-15.395-17.209-17.099c-1.703-1.703-5.029-1.185-6.32-.805-.19.056-3.388 1.043-8.678 2.68-5.18-14.906-14.322-28.604-30.405-28.604-.444 0-.901.018-1.358.044C129.31 3.407 123.644.779 118.75.779c-37.465 0-55.364 46.835-60.976 70.635-14.558 4.511-24.9 7.718-26.221 8.133-8.126 2.549-8.383 2.805-9.45 10.462C21.3 95.806.038 260.235.038 260.235l165.678 31.042 89.77-19.42S223.973 58.8 223.775 57.34zM156.49 40.848l-14.019 4.339c.005-.988.01-1.96.01-3.023 0-9.264-1.286-16.723-3.349-22.636 8.287 1.04 13.806 10.469 17.358 21.32zm-27.638-19.483c2.304 5.773 3.802 14.058 3.802 25.238 0 .572-.005 1.095-.01 1.624-9.117 2.824-19.024 5.89-28.953 8.966 5.575-21.516 16.025-31.908 25.161-35.828zm-11.131-10.537c1.617 0 3.246.549 4.805 1.622-12.007 5.65-24.877 19.88-30.312 48.297l-22.886 7.088C75.694 46.16 90.81 10.828 117.72 10.828z" fill="#95BF46"/><path d="M221.237 54.983c-1.055-.088-23.383-1.743-23.383-1.743s-15.507-15.395-17.209-17.099c-.637-.634-1.496-.959-2.394-1.099l-12.527 256.233 89.762-19.418S223.972 58.8 223.774 57.34c-.201-1.46-1.48-2.268-2.537-2.357" fill="#5E8E3E"/><path d="M135.242 104.585l-11.069 32.926s-9.698-5.176-21.586-5.176c-17.428 0-18.305 10.937-18.305 13.693 0 15.038 39.2 20.8 39.2 56.024 0 27.713-17.577 45.558-41.277 45.558-28.44 0-42.984-17.7-42.984-17.7l7.615-25.16s14.95 12.835 27.565 12.835c8.243 0 11.596-6.49 11.596-11.232 0-19.616-32.16-20.491-32.16-52.724 0-27.129 19.472-53.382 58.778-53.382 15.145 0 22.627 4.338 22.627 4.338" fill="#FFF"/></svg>`;
                        cards[i].querySelector(".x1rg5ohu > a").parentElement.parentElement.parentElement.style.display = "flex";
                        cards[i].querySelector(".x1rg5ohu > a").parentElement.parentElement.parentElement.appendChild(shopifyContainer);
                        if (type < 1) {
                            shopifyContainer.style.display = "flex";
                            shopifyContainer.style.filter = "blur(1.5px)";
                            shopifyContainer.addEventListener("click", () => {
                                let popup = document.createElement('div');
                                popup.style.position = 'fixed';
                                popup.style.top = '50%';
                                popup.style.left = '50%';
                                popup.style.transform = 'translate(-50%, -50%)';
                                popup.style.backgroundColor = '#ffffff';
                                popup.style.padding = '20px';
                                popup.style.paddingBottom = "5px";
                                popup.style.borderRadius = "10px";
                                popup.style.zIndex = '9999';
                                popup.innerText = "You need to upgrade to PREMIUM Plan to use this feature!";
    
                                let loginButton = document.createElement("button");
                                loginButton.style = "margin:5px auto;border:none;width:100%;background: #2563eb;padding: 10px;display: block;border-radius: 7px;color: #F5F5F5;white-space: nowrap;text-align:center;font-weight:600;letter-spacing:0.5px;";
                                loginButton.innerText = "Upgrade Now!";
                                loginButton.setAttribute("onmouseover", "this.style.cursor='pointer'");
                                let loginA = document.createElement("a");
                                loginA.href = "https://euspy.app/login";
                                loginA.target = "_blank";
                                loginA.appendChild(loginButton);
                                popup.appendChild(loginA);
                                    
                                let closeBtn = document.createElement('span');
                                closeBtn.innerText = '✖';
                                closeBtn.style.position = 'absolute';
                                closeBtn.style.top = '3px';
                                closeBtn.style.right = '6px';
                                closeBtn.style.cursor = 'pointer';
                                closeBtn.addEventListener('click', closeCharts);
                                popup.appendChild(closeBtn);
                
                                document.body.appendChild(popup);
                
                                // Créer un overlay pour griser le reste de la page
                                let overlay = document.createElement('div');
                                overlay.style.position = 'fixed';
                                overlay.style.top = '0';
                                overlay.style.left = '0';
                                overlay.style.width = '100%';
                                overlay.style.height = '100%';
                                overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.5)'; // Gris semi-transparent
                                overlay.style.zIndex = '9998';
                
                                // Ajouter l'overlay au corps du document
                                document.body.appendChild(overlay);
                
                                function closeCharts() {
                                    document.body.removeChild(popup);
                                    document.body.removeChild(overlay);
                                }
                            
                                closeBtn.addEventListener('click', closeCharts);
                                overlay.addEventListener('click', closeCharts);
                            })
                        }
                        // console.log(domain, knownID.find((i) => i.domain === domain) && knownID.find((i) => i.domain === domain).isShopify)
                        if (knownID.find((i) => i.domain === domain) && knownID.find((i) => i.domain === domain).isShopify === true) {
                            shopifyContainer.style.display = "flex";
                        }
                        knownID.push({
                            id: id,
                            domain: domain,
                            isShopify: knownID.find((i) => i.domain === domain) ? knownID.find((i) => i.domain === domain).isShopify : isShopify,
                            container: shopifyContainer,
                            card: cards[i]
                        });
                    }
                }
            }
        }
}, 200);

setInterval(() => {

    if (window.location.href !== href) {
        href = window.location.href;
        knownID = new Array();
    }

    for (let i = 0; i < knownID.length; i++) {
        if (!knownID[i].card.querySelector(".x1rg5ohu > a").parentElement.parentElement.parentElement.isSameNode(knownID[i].container.parentElement)) {
            knownID[i].card.querySelector(".x1rg5ohu > a").parentElement.parentElement.parentElement.style.display = "flex";
            knownID[i].card.querySelector(".x1rg5ohu > a").parentElement.parentElement.parentElement.appendChild(knownID[i].container);
        }
    }

}, 200);

setInterval(async () => {
    let type = document.querySelector(".EUSPY_subType");
    if (!type) return;
    type = Number(type.innerText);
    if (type >= 1) {
        let toRequest = knownID.filter((e, index) => e.isShopify === "pending" && index === knownID.findIndex((f) => f.domain === e.domain)).map((e) => e.domain);
        if (toRequest.length <= 0) return;
        let response = await fetch(`https://euspy.app/api/ads/isshopify`, {
            "method": "POST",
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                "Authorization": (await chrome.storage.local.get('euspy_uuid')).euspy_uuid
            },
            body: JSON.stringify({domains: toRequest})
        })
        response = await response.json();
        if (response.error && (response.code === 5 || response.code === 9)) {
            for (let i = 0; i < knownID.length; i++) {
                knownID[i].isShopify = false;
            }
        }
        // console.log(response);
        // console.log(knownID);
        if (response && Array.isArray(response)) {
            for (let i = 0; i < response.length; i++) {
                let domain = response[i].domain;
                let toEdit = knownID.filter((e) => e.domain === domain);
                for (let j = 0; j < toEdit.length; j++) {
                    let index = knownID.findIndex((e) => e.domain === domain && e.isShopify === "pending");
                    if (index < 0) continue;
                    knownID[index].isShopify = response[i].isShopify;
                    // console.log(domain, response[i].isShopify);
                    if (response[i].isShopify) knownID[index].container.style.display = "flex";
                }
            }
        }
        // console.log(toRequest, response);
    }
}, 1000)