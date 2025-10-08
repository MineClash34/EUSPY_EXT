let ids = new Array();
let ads = new Array();
let checked = new Array();
let headers;
let sessionID;
let doc_id = "6635716889819821";
let requestBody;
let s;
let req;
let index_id = 0;
let interval;
let requestProgress = false;
let proccess = 0;
let href = window.location.href;
let ads_href = window.location.href;
let cookie;
let userAgent = window.navigator.userAgent;
let referrer = window.location.href;
let X_ASBD_ID;
let X_FB_LSD;
let CPM = 9;
let accepted_className = ["xh8yej3", "xh8yej3 card-ad", "xh8yej3 oneuse card-ad"];
let parentElement;
let stopAS = false;
let ASAsctive = false;
let filterActive = false;
let adsFilterInterval;
let ASInterval;
let totalCount = 0;

class FacebookBody {
    constructor(user, a, hs, dpr, ccg, rev, hsi, dyn, csr, fb_dtsg, jazoest, lsd, aaid, spin_r, spin_b, spin_t, jssesw) {
        this.av = user;
        this.__user = user;
        this.__a = a;
        this.__hs = hs;
        this.dpr = dpr;
        this.__ccg = ccg;
        this.__rev = rev;
        this.__hsi = hsi;
        this.__dyn = dyn;
        this.__csr = csr;
        this.fb_dtsg = fb_dtsg;
        this.jazoest = jazoest;
        this.lsd = lsd;
        this.__aaid = aaid;
        this.__spin_r = spin_r;
        this.__spin_b = spin_b;
        this.__spin_t = spin_t;
        this.__jssesw = jssesw;
        this.fb_api_caller_class = ["RelayModern"];
        this.fb_api_req_friendly_name = ["AdLibraryAdDetailsV2Query"];
        this.server_timestamps = ["true"];
    }
    toJSON() {
      return {
        av: this.av,
        __user: this.__user,
        __a: this.__a,
        __hs: this.__hs,
        dpr: this.dpr,
        __ccg: this.__ccg,
        __rev: this.__rev,
        __hsi: this.__hsi,
        __dyn: this.__dyn,
        __csr: this.__csr,
        fb_dtsg: this.fb_dtsg,
        jazoest: this.jazoest,
        lsd: this.lsd,
        __aaid: this.__aaid,
        __spin_r: this.__spin_r,
        __spin_b: this.__spin_b,
        __spin_t: this.__spin_t,
        __jssesw: this.__jssesw,
        fb_api_caller_class: this.fb_api_caller_class,
        fb_api_req_friendly_name: this.fb_api_req_friendly_name,
        server_timestamps: this.server_timestamps
      }
    }
}

const nFormatter = (num, digits = 2) => {
    const lookup = [
      { value: 1e18, symbol: "E" },
      { value: 1e15, symbol: "P" },
      { value: 1e12, symbol: "T" },
      { value: 1e9, symbol: "G" },
      { value: 1e6, symbol: "M" },
      { value: 1e3, symbol: "K" },
      { value: 1, symbol: "" }
    ];
    
    const rx = /\.0+$|(\.[0-9]*[1-9])0+$/;
    const item = lookup.find(item => num >= item.value) || lookup[lookup.length - 1];
    
    return (num / item.value).toFixed(digits).replace(rx, "$1") + item.symbol;
}

function fetchFile(url, id, span, extension) {	
    fetch(url).then(res => res.blob()).then(file => {	
        let tempUrl = URL.createObjectURL(file);	
        const aTag = document.createElement("a");	
        aTag.href = tempUrl;	
        aTag.download = `${id}.${extension}`	
        document.body.appendChild(aTag);	
        aTag.click();	
        URL.revokeObjectURL(tempUrl);	
        aTag.remove();	
        span.innerText = "Download Ads Medias";	
    }).catch(() => {	
        span.innerText = "Failed to download file!";	
    });	
}

function addSpan (card, ad = null, id) {
    if (!ad) {
        let temp_div = card.querySelector("div.x2lah0s.x9otpla.x14z9mp.x1wsgfga.xdwrcjd");
        if (!temp_div) return false;
        let div = document.createElement("div");
        let span = document.createElement("span");
        div.style = "margin: 0 10px;"
        span.style = "cursor:pointer;background: #E5E5E5;padding: 10px;display: block;border-radius: 7px;color: #000;white-space: nowrap;text-align:center;";
        span.className = "EUSPY_views";
        span.innerText = "Check Spend";
        span.setAttribute("euspy_checkspend", true)
        div.appendChild(span);
        temp_div.parentNode.insertBefore(div, temp_div);
        return span;
    } else {
        let temp_div = card.querySelector("div.x2lah0s.x9otpla.x11i5rnm.x1wsgfga.xsgj6o6");
        if (!temp_div) return false;
        let div = document.createElement("div");
        let span = document.createElement("span");
        div.style = "margin: 0 10px;"
        span.style = "background: #E5E5E5;padding: 10px;display: block;border-radius: 7px;color: #000;white-space: nowrap;text-align:center;cursor:pointer;";
        span.className = "EUSPY_views";

        div.appendChild(span);
        temp_div.parentNode.insertBefore(div, temp_div);

        let endDate = ad.isActive ? Date.now() : (ad.endDate * 1000);
        let activeDays = Math.floor(((endDate) - (ad.startDate * 1000)) / (24 * 60 * 60 * 1000)) + 1;
        dailySpend = ((ad.eu_total_reach / activeDays)  * (CPM / 1000)).toFixed(2);
        dailySpend = isNaN(dailySpend) ? 0 : dailySpend;
        span.innerText = ad.eu_total_reach === "No EU Data" ? ad.eu_total_reach : `${nFormatter(ad.eu_total_reach)} Views\n${nFormatter((ad.eu_total_reach*(CPM / 1000)).toFixed(2))}€ Total Spend\n${nFormatter(dailySpend)}€ / Day`;
    
        let chartsSpan = document.createElement("span");
        chartsSpan.className = "EUSPY_charts";
        chartsSpan.style = "display: flex;align-items: center;justify-content: center;border-radius: 6px;background-color: #2563EB;color: #FFF;padding: 5px;margin-top: 6px;cursor: pointer;"
        chartsSpan.innerHTML = `View Charts <svg style="margin-left:5px;" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15v4m6-6v6m6-4v4m6-6v6M3 11l6-5 6 5 5.5-5.5"/></svg>`;
        let scriptData = document.createElement("span");
        scriptData.className = "chartsSpanData";
        scriptData.style.display = "none";
        scriptData.innerHTML = `{"ids": ["${id}"], "currentImpression": ${ad.eu_total_reach}}`;
        chartsSpan.appendChild(scriptData);
        span.appendChild(chartsSpan);

        return span;
    }
}

function addPage (card) {
    let temp_div = card.querySelector("._8nsi._8nqp._a25w > div");
    if (!temp_div) {
        temp_div = card.querySelector("._8nsi._8nqp > div");
        if (!temp_div) return false;
    }
    let div = document.createElement("div");
    let span = document.createElement("span");
    div.style = "margin: 0 10px;"
    span.style = "background: #E5E5E5;padding: 10px;display: block;border-radius: 7px;color: #000;white-space: nowrap;text-align:center;cursor:pointer;";
    span.className = "EUSPY_page";
    span.innerText = "View Page";
    div.appendChild(span);
    temp_div.appendChild(span);
    return span;
}

function addDownload (card) {
    let temp_div = card.querySelector("div");
    if (!temp_div)  return false;
    let div = document.createElement("div");
    let span = document.createElement("span");
    div.style = "margin: 0 16px;"
    span.style = "background: #E5E5E5;padding: 10px;display: block;border-radius: 7px;color: #000;white-space: nowrap;text-align:center;cursor:pointer;";
    span.className = "EUSPY_download";
    span.innerText = "Download Ads Medias";
    div.appendChild(span);
    temp_div.insertBefore(div, temp_div.children[2]);
    return span;
}

function createPopUp (type = 0) {
    if (document.querySelector(".EUSPY_popup")) return;
    let popup = document.createElement('div');
    popup.className = "EUSPY_popup";
    if (type === 0) popup.innerText = "You have reached your daily usage limit, upgrade to the next plan for unlimited access to EUSPY!";
    else if (type === 1) popup.innerText = "Upgrade to the next plan to use this feature and get an unlimited access to EUSPY!";
    else if (type === 2) popup.innerHTML = "EUspy has encountered a problem trying to delete browsing data for Facebook.com by visiting this link : <a href=\"chrome:\/\/settings/content/all?searchSubpage=face\" target=\"_blank\">chrome:\/\/settings/content/all?searchSubpage=face</a> and click on the trash";
    popup.style.position = 'fixed';
    popup.style.top = '50%';
    popup.style.left = '50%';
    popup.style.transform = 'translate(-50%, -50%)';
    popup.style.backgroundColor = '#ffffff';
    popup.style.padding = '20px';
    popup.style.borderRadius = "10px";
    popup.style.zIndex = '9999';

    let closeBtn = document.createElement('span');
    closeBtn.innerText = '✖';
    closeBtn.style.position = 'absolute';
    closeBtn.style.top = '3px';
    closeBtn.style.right = '6px';
    closeBtn.style.cursor = 'pointer';
    closeBtn.addEventListener('click', closePopUp);
    popup.appendChild(closeBtn);

    let loginButton = document.createElement("button");
    loginButton.style = "cursor:pointer;margin:5px auto;border:none;width:100%;background: #2563eb;padding: 10px;display: block;border-radius: 7px;color: #F5F5F5;white-space: nowrap;text-align:center;font-weight:600;letter-spacing:0.5px;";
    loginButton.innerText = "Upgrade Now!";
    let loginA = document.createElement("a");
    loginA.href = "https://euspy.app/login";
    loginA.target = "_blank";
    loginA.appendChild(loginButton);
    popup.appendChild(loginA);

    // Ajouter la popup au corps du document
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

    function closePopUp() {
        document.body.removeChild(popup);
        document.body.removeChild(overlay);
    }

    closeBtn.addEventListener('click', closePopUp);
    overlay.addEventListener('click', closePopUp);
}

function startInterval () {
    interval = setInterval(() => {
        for (let i = 0; i < ids.length; i++) {
            if (!document.body.contains(ids[i].card)) ids.splice(i, 1);
        }
        document.querySelectorAll(".xdbano7").forEach((heading_div) => {
            if (heading_div.parentElement && heading_div.parentElement.parentElement && heading_div.parentElement.parentElement.style.top) {
                let launchIn = document.querySelector(".EUSPY_launchin");
                if (launchIn && heading_div.innerText && heading_div.innerText != "") {
                    heading_div.parentElement.parentElement.style.height = "0";
                    heading_div.innerText = "";
                }
            }
        })
        let cards = document.querySelectorAll(".xh8yej3");
        for (let i = 0; i < cards.length; i++) {
            let id = cards[i].querySelector(".xt0e3qv > div > span");
            if (id) {
                if (!(accepted_className.includes(cards[i].className) || cards[i].className.includes("processed"))) continue;
                if (!parentElement) parentElement = cards[i].parentElement;
                id = id.textContent.split(": ")[1];
                let spanIndex;
                let span = cards[i].querySelector(".EUSPY_views");
                let adsPage = cards[i].querySelector(".EUSPY_page");
                let adsDownload = cards[i].querySelector(".EUSPY_download");
                if (!ids.find((i) => i.id === id) && cards[i].parentElement.className.startsWith("xrvj5dj") && cards[i].parentElement.classList.length > 6) {
                    if (!span) {

                        span = addSpan(cards[i]);
                        span.addEventListener("click", () => {
                            let limit = Number(document.querySelector(".EUSPY_limit").innerText);
                            if (limit > 20) return createPopUp();
                            if (limit > -1) document.querySelector(".EUSPY_limit").innerText = limit + 1;
                            span.removeAttribute("euspy_checkspend");
                            span.style.cursor = "";
                            span.innerText = "Loading ...";
                            checkImpression(proccess, ads[findIndexByAdid(ads, id)], span, (spanIndex - 1));
                            setTimeout(() => {
                                if (span.innerText === "Loading ...") span.innerText = "Error! Try to refresh your page (or disable your adblocker)";
                            }, 1000);
                            let previousText = "";
                            let verifInterval = setInterval(() => {
                                if (span.innerText.includes("/") && span.innerText === previousText) checkImpression(proccess, ads[findIndexByAdid(ads, id)], span, (spanIndex - 1));
                                else if (span.innerText.includes("€")) clearInterval(verifInterval)
                                else previousText = span.innerText;
                            }, 3000)
                        }, { once: true } );
                    }
                    if (!adsPage) adsPage = addPage(cards[i]);
                    if (!adsDownload) {
                        adsDownload = addDownload(cards[i]);
                        adsDownload.addEventListener("click", () => {
                            adsDownload.innerText = "Downloading...";
                            let ad = ads[findIndexByAdid(ads, id)][0];
                            if (ad.snapshot.cards.length <= 0 && ad.snapshot.videos.length <= 0 && ad.snapshot.images.length <= 0) adsDownload.innerText = "Error no media found!";
                            else if (ad.snapshot.cards.length > 0) {
                                for (let i = 0; i < ad.snapshot.cards.length; i++) {
                                    if (ad.snapshot.cards[i].original_image_url) fetchFile(ad.snapshot.cards[i].original_image_url, id, adsDownload, "jpg");
                                    else if (ad.snapshot.cards[i].resized_image_url) fetchFile(ad.snapshot.cards[i].resized_image_url, id, adsDownload, "jpg"); 
                                    if (ad.snapshot.cards[i].video_hd_url) fetchFile(ad.snapshot.cards[i].video_hd_url, id, adsDownload, "mp4");
                                    else if (ad.snapshot.cards[i].video_sd_url) fetchFile(ad.snapshot.cards[i].video_sd_url, id, adsDownload, "mp4");
                                }
                            } else {
                                if (ad.snapshot.videos.length > 0 && ad.snapshot.videos[0].video_hd_url) fetchFile(ad.snapshot.videos[0].video_hd_url, id, adsDownload, "mp4");
                                else if (ad.snapshot.videos.length > 0 && ad.snapshot.videos[0].video_sd_url) fetchFile(ad.snapshot.videos[0].video_sd_url, id, adsDownload, "mp4");
                                if (ad.snapshot.images.length > 0 && ad.snapshot.images[0].original_image_url) fetchFile(ad.snapshot.images[0].original_image_url, id, adsDownload, "jpg");
                                else if (ad.snapshot.images.length > 0 && ad.snapshot.images[0].resized_image_url) fetchFile(ad.snapshot.images[0].resized_image_url, id, adsDownload, "jpg");
                            }
                        });
                    }
                    let adsCount = 1;
                    if (cards[i].querySelector("span>strong")) adsCount = Number(cards[i].querySelector("span>strong").innerText.replace(/[^0-9\u0660-\u0669]/g, ""));
                    if (adsCount >= 2) {
                        cards[i].querySelector("span>strong").style = "font-size: 150%;color: #2563EB;";
                        cards[i].querySelector("div").style = "box-shadow: #2563EB 0px 1px 7px 2px !important;";
                        cards[i].querySelector("span>strong").innerText = cards[i].querySelector("span>strong").innerText.includes("🚀") ? cards[i].querySelector("span>strong").innerText.replace(" 🚀", "") : cards[i].querySelector("span>strong").innerText;
                    }
                    if (adsCount >= 10 && !cards[i].querySelector("span>strong").innerText.includes("🚀")) cards[i].querySelector("span>strong").innerText += " 🚀";
                    let link_url;
                    cards[i].querySelectorAll("a").forEach((as) => {
                        if (as.href.startsWith("https://l.facebook.com/l.php?u=htt")) {
                            link_url = decodeURIComponent(as.href.split("https://l.facebook.com/l.php?u=")[1]).split("?")[0];
                        }
                    })
                    spanIndex = ids.push({
                        id: id,
                        card: cards[i],
                        span: span,
                        impression: -1,
                        dailyImpression: -1,
                        adsCount: adsCount,
                        link: link_url
                    });
                } else if (cards[i].parentElement.className.startsWith("xrvj5dj") && cards[i].parentElement.classList.length <= 6) {
                    if (!span) {
                        let ad = ads[findIndexByAdid(ads, id)][findAdIndex(ads[findIndexByAdid(ads, id)], id)];
                        if (!ad.eu_total_reach) span = addSpan(cards[i]);
                        else span = addSpan(cards[i], ad, id);
                        if (!ad.eu_total_reach) span.addEventListener("click", () => {
                            let limit = Number(document.querySelector(".EUSPY_limit").innerText);
                            if (limit > 20) return createPopUp();
                            if (limit > -1) document.querySelector(".EUSPY_limit").innerText = limit + 1;
                            span.removeAttribute("euspy_checkspend");
                            span.style.cursor = "";
                            span.innerText = "Loading ...";
                            checkImpressionInCollation(proccess, ads[findIndexByAdid(ads, id)].find((e) => e.adArchiveID.toString() === id), span);
                            setTimeout(() => {
                                if (span.innerText === "Loading ...") span.innerText = "Error! Try to refresh your page (or disable your adblocker if you use one)";
                            }, 1000);
                        }, { once: true } );
                    }
            
                    if (!adsPage) adsPage = addPage(cards[i]);
                    if (!adsDownload) {
                        adsDownload = addDownload(cards[i]);
                        adsDownload.addEventListener("click", () => {
                            adsDownload.innerText = "Downloading...";
                            let ad = ads[findIndexByAdid(ads, id)].find((e) => e.adArchiveID.toString() === id);
                            if (ad.snapshot.cards.length <= 0 && ad.snapshot.videos.length <= 0 && ad.snapshot.images.length <= 0) adsDownload.innerText = "Error no media found!";
                            else if (ad.snapshot.cards.length > 0) {
                                for (let i = 0; i < ad.snapshot.cards.length; i++) {
                                    if (ad.snapshot.cards[i].original_image_url) fetchFile(ad.snapshot.cards[i].original_image_url, id, adsDownload, "jpg");
                                    else if (ad.snapshot.cards[i].resized_image_url) fetchFile(ad.snapshot.cards[i].resized_image_url, id, adsDownload, "jpg"); 
                                    if (ad.snapshot.cards[i].video_hd_url) fetchFile(ad.snapshot.cards[i].video_hd_url, id, adsDownload, "mp4");
                                    else if (ad.snapshot.cards[i].video_sd_url) fetchFile(ad.snapshot.cards[i].video_sd_url, id, adsDownload, "mp4");
                                }
                            } else {
                                if (ad.snapshot.videos.length > 0 && ad.snapshot.videos[0].video_hd_url) fetchFile(ad.snapshot.videos[0].video_hd_url, id, adsDownload, "mp4");
                                else if (ad.snapshot.videos.length > 0 && ad.snapshot.videos[0].video_sd_url) fetchFile(ad.snapshot.videos[0].video_sd_url, id, adsDownload, "mp4");
                                if (ad.snapshot.images.length > 0 && ad.snapshot.images[0].original_image_url) fetchFile(ad.snapshot.images[0].original_image_url, id, adsDownload, "jpg");
                                else if (ad.snapshot.images.length > 0 && ad.snapshot.images[0].resized_image_url) fetchFile(ad.snapshot.images[0].resized_image_url, id, adsDownload, "jpg");
                            }
                        });
                    }
                    spanIndex = 1;
                }

                if (adsPage && spanIndex) adsPage.addEventListener("click", () => {
                    let pageID = ads[findIndexByAdid(ads, id)][0].pageID;
                    let active_status = window.location.href.split("active_status=")[1].split("&")[0];
                    let country = window.location.href.split("country=")[1].split("&")[0];
                    window.open(`${new URL(window.location).origin}/ads/library/?view_all_page_id=${pageID}&search_type=page&active_status=${active_status}&ad_type=all&country=${country}`/*${start ? `&start_date[min]=${start}` : ''}${ad_type ? `&ad_type=${ad_type}` : ''}${media_type ? `&media_type=${media_type}` : ''}${end ? `&start_date[max]=${end}` : ''}`*/, "_blank");
                });
            }
        }
    }, 1000)
}


function findIndexByAdid(adsList, id) {
    for (let i = 0; i < adsList.length; i++) {
      for (let j = 0; j < adsList[i].length; j++) {
        if (adsList[i][j].adArchiveID == id) {
          return i; // Retourne l'index de l'array
        }
      }
    }
  
    return -1; // Retourne -1 si l'objet n'est pas trouvé
}

function findIndexByCollationid(adsList, id) {
    for (let i = 0; i < adsList.length; i++) {
      for (let j = 0; j < adsList[i].length; j++) {
        if (adsList[i][j].collationID == id) {
          return i; // Retourne l'index de l'array
        }
      }
    }
  
    return -1; // Retourne -1 si l'objet n'est pas trouvé
}

function findAdIndex(collation, id) {
    for (let i = 0; i < collation.length; i++) {
        if (collation[i].adArchiveID == id) {
          return i; // Retourne l'index de l'array
        }
    }
  
    return -1; // Retourne -1 si l'objet n'est pas trouvé
}

function bodyDataToString (body) {
    let keys = Object.keys(body);
    let str = new Array();
    for (let i = 0; i < keys.length; i++) {
      str.push(`${keys[i]}=${body[keys[i]]}`);
    }
    return str.join("&");
}
 

let cooldown = new Set();
async function getImpressions (id, pageID, proc, forced) {
    // if (!requestBody) return;
    if (cooldown.has(id)) return;
    cooldown.add(id);
    return new Promise((resolve, reject) => {
        setTimeout(async () => {
            requestProgress = true;
            try {
                let response;
                if (!forced) {
                    requestBody.__req = req;
                    requestBody.__s = s;
                    requestBody.variables = JSON.stringify({
                      "adArchiveID": id,
                      "pageID": pageID,
                      "country":"ALL",
                      "sessionID": sessionID,
                      "source":null,
                      "isAdNonPolitical":true,
                      "isAdNotAAAEligible":false
                    })
                    requestBody.doc_id = doc_id;
                    let body = bodyDataToString(requestBody);
                    response = await fetch(`${new URL(window.location).origin}/api/graphql/`, {
                      "headers": {
                        "User-Agent": userAgent,
                        "Accept": "*/*",
                        "Accept-Language": "fr,fr-FR;q=0.8,en-US;q=0.5,en;q=0.3",
                        "Content-Type": "application/x-www-form-urlencoded",
                        "X-FB-Friendly-Name": "AdLibraryAdDetailsV2Query",
                        "X-FB-LSD": X_FB_LSD,
                        "X-ASBD-ID": X_ASBD_ID,
                        "Alt-Used": "www.facebook.com",
                        "Sec-Fetch-Dest": "empty",
                        "Sec-Fetch-Mode": "cors",
                        "Sec-Fetch-Site": "same-origin",
                        "Referer": referrer,
                        "Origin": new URL(window.location).origin,
                      },
                      credentials: "same-origin",
                      "body": body,
                      "method": "POST"
                    })
                } else response = await fetch(`${new URL(window.location).origin}/api/graphql/`, {
                    "headers": {
                      "User-Agent": userAgent,
                      "Accept": "*/*",
                      "Accept-Language": "fr,fr-FR;q=0.8,en-US;q=0.5,en;q=0.3",
                      "Content-Type": "application/x-www-form-urlencoded",
                      "X-FB-LSD": document.documentElement.innerHTML.split(`["LSD",[],{"token":"`)[1].split('"')[0],
                      "Alt-Used": "www.facebook.com",
                      "Sec-Fetch-Dest": "empty",
                      "Sec-Fetch-Mode": "cors",
                      "Sec-Fetch-Site": "same-origin",
                      "Referer": referrer,
                      "Origin": new URL(window.location).origin,
                    },
                    credentials: "same-origin",
                    "body": bodyDataToString({
                        'av': /"ACCOUNT_ID":"(\d+)"/.exec(document.documentElement.innerHTML)[1],
                        '__user': /"ACCOUNT_ID":"(\d+)"/.exec(document.documentElement.innerHTML)[1],
                        '__csr': '',
                        "__a": 1,
                        'fb_dtsg': document.documentElement.innerHTML.split(`["DTSGInitData",[],{"token":"`)[1].split('"')[0],
                        'lsd': document.documentElement.innerHTML.split(`["LSD",[],{"token":"`)[1].split('"')[0],
                        'variables': `{"adArchiveID":"${id}","pageID":"${pageID}","country":"ALL","sessionID":"${/"sessionId":"(\w+-\w+-\w+-\w+-\w+)"/.exec(document.documentElement.innerHTML)[1]}","source":null,"isAdNonPolitical":true,"isAdNotAAAEligible":false}`,
                        'server_timestamps': 'true',
                        'doc_id': '6635716889819821'
                    }),
                    "method": "POST"
                  });
                let data = await response.json();
                if (proc !== proccess) return;
                cooldown.delete(id);
                if (!data.data) {
                    if (data.errors || data.error) resolve("banned");
                }
                else if (!data.data.ad_library_main.ad_details.aaa_info) resolve(false);
                else resolve(data.data.ad_library_main.ad_details.aaa_info.eu_total_reach);
                requestProgress = false;
            } catch (err) {
                if (proc !== proccess) return;
                console.error(err);
                requestProgress = false;
                resolve(false);
            }

        }, 1000 * (cooldown.size - 1));
    })
}

let adsCooldown = new Set();
async function getAdsInCollation (proc, collationID, adsList, span, count, forced, forwardCursor) {
    // if (!requestBody) return;
    if (adsCooldown.has(collationID)) return;
    span.innerText = `Getting all ads...\n${adsList.length} / ${count}`;
    adsCooldown.add(collationID);
    let active_status = window.location.href.split("active_status=")[1].split("&")[0];
    let country = window.location.href.split("country=")[1].split("&")[0];
    let start;
    let end;
    let query;
    if (window.location.href.includes("start_date[min]=")) start = window.location.href.split("start_date[min]=")[1].split("&")[0];
    if (window.location.href.includes("start_date[max]=")) end = window.location.href.split("start_date[max]=")[1].split("&")[0];
    if (window.location.href.includes("&q")) query = window.location.href.split("q=")[1].split("&")[0];
    return new Promise((resolve, reject) => {
        setTimeout(async () => {
            requestProgress = true;
            let response;
            try {
                if (!forced) {
                
                    requestBody.__req = req;
                    requestBody.__s = s;
                    requestBody.doc_id = doc_id;
                    let body = bodyDataToString(requestBody);
                    response = await fetch(`${new URL(window.location).origin}/ads/library/async/collation/?collation_group_id=${collationID}&active_status=${active_status}&countries[0]=${country}${start ? `&start_date[min]=${start}` : ''}${end ? `&start_date[max]=${end}` : ''}${query ? `&q=${query}` : ''}${forwardCursor ? `&forward_cursor=${forwardCursor}` : ''}`, {
                    "headers": {
                      "User-Agent": userAgent,
                      "Accept": "*/*",
                      "Accept-Language": "fr,fr-FR;q=0.8,en-US;q=0.5,en;q=0.3",
                      "Content-Type": "application/x-www-form-urlencoded",
                      "X-FB-LSD": X_FB_LSD,
                      "X-ASBD-ID": X_ASBD_ID,
                      "Alt-Used": "www.facebook.com",
                      "Sec-Fetch-Dest": "empty",
                      "Sec-Fetch-Mode": "cors",
                      "Sec-Fetch-Site": "same-origin",
                      "Referer": referrer,
                      "Origin": new URL(window.location).origin,
                    },
                    credentials: "same-origin",
                    "body": body,
                    "method": "POST"
                  });
                } else response = await fetch(`${new URL(window.location).origin}/ads/library/async/collation/?collation_group_id=${collationID}&active_status=${active_status}&countries[0]=${country}${start ? `&start_date[min]=${start}` : ''}${end ? `&start_date[max]=${end}` : ''}${query ? `&q=${query}` : ''}${forwardCursor ? `&forward_cursor=${forwardCursor}` : ''}`, {
                    "headers": {
                      "User-Agent": userAgent,
                      "Accept": "*/*",
                      "Accept-Language": "fr,fr-FR;q=0.8,en-US;q=0.5,en;q=0.3",
                      "Content-Type": "application/x-www-form-urlencoded",
                      "X-FB-LSD": document.documentElement.innerHTML.split(`["LSD",[],{"token":"`)[1].split('"')[0],
                      "Alt-Used": "www.facebook.com",
                      "Sec-Fetch-Dest": "empty",
                      "Sec-Fetch-Mode": "cors",
                      "Sec-Fetch-Site": "same-origin",
                      "Referer": referrer,
                      "Origin": new URL(window.location).origin,
                    },
                    credentials: "same-origin",
                    "body": bodyDataToString({
                        'av': /"ACCOUNT_ID":"(\d+)"/.exec(document.documentElement.innerHTML)[1],
                        '__user': /"ACCOUNT_ID":"(\d+)"/.exec(document.documentElement.innerHTML)[1],
                        '__csr': '',
                        "__a": 1,
                        'fb_dtsg': document.documentElement.innerHTML.split(`["DTSGInitData",[],{"token":"`)[1].split('"')[0],
                        'lsd': document.documentElement.innerHTML.split(`["LSD",[],{"token":"`)[1].split('"')[0],
                        'server_timestamps': 'true',
                        'doc_id': '6635716889819821'
                    }),
                    "method": "POST"
                  });
                let data = await response.text();
                
                data = JSON.parse(data.replace("for (;;);", ""));
                if (proc !== proccess) return;
                adsCooldown.delete(collationID);
                if (!data.payload) return resolve(false);
                if (!data.payload.adCards) return resolve(false);
                else {
                    for (let i = 0; i < data.payload.adCards.length; i++) {
                        adsList.push(data.payload.adCards[i]);
                        let index = findIndexByCollationid(ads, data.payload.adCards[0].collationID);
                        if (findAdIndex(ads[index], data.payload.adCards[i].adArchiveID.toString()) === -1) ads[index].push(data.payload.adCards[i]);
                    }
                    if (adsList.length === count || !data.payload.forwardCursor) resolve(adsList);
                    else if (data.payload.forwardCursor) resolve(await getAdsInCollation(proc, collationID, adsList, span, count, forced, data.payload.forwardCursor));
                }
                requestProgress = false;
            } catch (err) {
                if (proc !== proccess) return;
                console.error(err);
                requestProgress = false;
                resolve(false);
            }
        }, 1000 * (adsCooldown.size - 1));
    })
}




async function checkImpression (proc, adsList, span, spanIndex, retry = 1) {
    if (ads.length > 0) {
        let forced = false;
        if (!sessionID || !requestBody || !s || !req) forced = true;
        if (proc !== proccess) return;
        if (document.querySelector(".EUSPY_customCPM")) {
            let currentCPM = Number(document.querySelector(".EUSPY_customCPM").innerText);
            if (currentCPM != CPM) CPM = currentCPM;
        }
        if (adsList[0].collationCount && adsList[0].collationCount !== adsList.length) {
            span.innerText = "Getting all ads...";
            adsList = await getAdsInCollation(proc, adsList[0].collationID, [], span, adsList[0].collationCount, forced);
            if (!adsList) return span.innerText = "Facebook just ban you. To fix this :\n- Log in your Facebook account";
        }
        let impression = 0;
        let dailySpend = new Array();
        for (let j = 0; j < adsList.length; j++) {
            if (proc !== proccess) return;
            span.innerText = `${j+1} / ${adsList.length}`;
            let ads_id = adsList[j].adArchiveID;
            let pageID = adsList[j].pageID;
            let ads_impression = ads[findIndexByAdid(ads, ads_id.toString())][findAdIndex(ads[findIndexByAdid(ads, ads_id.toString())], ads_id.toString())].eu_total_reach;
            if (!ads_impression) ads_impression = await getImpressions(ads_id, pageID, proc, forced);
            if (ads_impression === "banned") return span.innerText = "Facebook just ban you. To fix this :\n- Log in your Facebook account";
            if (!ads_impression && impression <= 0) {
                impression = "No EU Data";
                j = adsList[j].length;
            } else {
                impression = impression + (ads_impression ? ads_impression : 0);
                if (ads_impression) {
                    let endDate = adsList[j].isActive ? Date.now() : (adsList[j].endDate * 1000);
                    let activeDays = Math.floor(((endDate) - (adsList[j].startDate * 1000)) / (24 * 60 * 60 * 1000)) + 1;
                    dailySpend.push(ads_impression / activeDays);
                }
            }
            ads[findIndexByAdid(ads, ads_id.toString())][findAdIndex(ads[findIndexByAdid(ads, ads_id.toString())], ads_id.toString())].eu_total_reach = (ads_impression ? ads_impression : 0);
        }
        ids[spanIndex].impression = impression === "No EU Data" ? 0 : impression;
        let dailyImpression = dailySpend.reduce((sum, num) => sum + num, 0)
        dailySpend = (dailyImpression  * (CPM / 1000)).toFixed(2);
        dailySpend = isNaN(dailySpend) ? 0 : dailySpend;
        ids[spanIndex].dailyImpression = dailyImpression;
        span.innerText = impression === "No EU Data" ? impression : `${nFormatter(impression)} Views\n${nFormatter((impression*(CPM / 1000)).toFixed(2))}€ Total Spend\n${nFormatter(dailySpend)}€ / Day`;
        
        let chartsSpan = document.createElement("span");
        chartsSpan.className = "EUSPY_charts";
        chartsSpan.style = "display: flex;align-items: center;justify-content: center;border-radius: 6px;background-color: #2563EB;color: #FFF;padding: 5px;margin-top: 6px;cursor: pointer;"
        chartsSpan.innerHTML = `View Charts <svg style="margin-left:5px;" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15v4m6-6v6m6-4v4m6-6v6M3 11l6-5 6 5 5.5-5.5"/></svg>`;
        let scriptData = document.createElement("span");
        scriptData.className = "chartsSpanData";
        scriptData.style.display = "none";
        scriptData.innerHTML = `{"ids": ${JSON.stringify(adsList.map((e) => e.adArchiveID.toString()))}, "currentImpression": ${impression}}`;
        chartsSpan.appendChild(scriptData);
        span.appendChild(chartsSpan);
    } else setTimeout(() => { retry++;if (proc === proccess && retry < 4) checkImpression(proc, adsList, span, spanIndex, retry); }, 2 * 1000);
}


async function checkImpressionInCollation (proc, ad, span, retry = 1) {
    if (ad) {
        let forced = false;
        if (!sessionID || !requestBody || !s || !req) forced = true;
        if (proc !== proccess) return;
        if (document.querySelector(".EUSPY_customCPM")) {
            let currentCPM = Number(document.querySelector(".EUSPY_customCPM").innerText);
            if (currentCPM != CPM) CPM = currentCPM;
        }
        let impression = 0;
        let dailySpend = new Array();
        span.innerText = `1 / 1`;
        let ad_id = ad.adArchiveID;
        let pageID = ad.pageID;
        let ad_impression = getImpressions(ad_id, pageID, proc, forced);
        if (ad_impression === "banned") return span.innerText = "Facebook just ban you. To fix this :\n- Log in your Facebook account";
        if (!ad_impression && impression <= 0) {
            impression = "No EU Data";
        } else {
            impression = impression + (ad_impression ? ad_impression : 0);
            if (ad_impression) {
                let endDate = ad.isActive ? Date.now() : (ad.endDate * 1000);
                let activeDays = Math.floor(((endDate) - (ad.startDate * 1000)) / (24 * 60 * 60 * 1000)) + 1;
                dailySpend.push(ad_impression / activeDays);
            }
        }


        ads[findIndexByAdid(ads, ad_id)][findAdIndex(ads[findIndexByAdid(ads, ad_id)], ad_id)].eu_total_reach = (ad_impression ? ad_impression : 0);

        let dailyImpression = dailySpend.reduce((sum, num) => sum + num, 0)
        dailySpend = (dailyImpression  * (CPM / 1000)).toFixed(2);
        dailySpend = isNaN(dailySpend) ? 0 : dailySpend;
        span.innerText = impression === "No EU Data" ? impression : `${nFormatter(impression)} Views\n${nFormatter((impression*(CPM / 1000)).toFixed(2))}€ Total Spend\n${nFormatter(dailySpend)}€ / Day`;
    
        let chartsSpan = document.createElement("span");
        chartsSpan.className = "EUSPY_charts";
        chartsSpan.style = "display: flex;align-items: center;justify-content: center;border-radius: 6px;background-color: #2563EB;color: #FFF;padding: 5px;margin-top: 6px;cursor: pointer;"
        chartsSpan.innerHTML = `View Charts <svg style="margin-left:5px;" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15v4m6-6v6m6-4v4m6-6v6M3 11l6-5 6 5 5.5-5.5"/></svg>`;
        let scriptData = document.createElement("span");
        scriptData.className = "chartsSpanData";
        scriptData.style.display = "none";
        scriptData.innerHTML = `{"ids": ["${ad.adArchiveID.toString()}"], "currentImpression": ${impression}}`;
        chartsSpan.appendChild(scriptData);
        span.appendChild(chartsSpan);
    } else setTimeout(() => { retry++; if (proc === proccess && retry < 4) checkImpressionInCollation(proc, ad, span, retry); }, 2 * 1000);
}


















setInterval(() => {

    if (window.location.href !== href) {
        clearInterval(interval);
        href = window.location.href;
        ids = new Array();
        index_id = 0;
        startInterval();
        cooldown.clear();
        proccess++;
        totalCount = 0;
    }

}, 50);

startInterval();

if (!XMLHttpRequest.toString().includes("function XMLHttpRequest() { [native code] }")) Object.getOwnPropertyNames(XMLHttpRequest).forEach((p) => {
    if (XMLHttpRequest[p] && XMLHttpRequest[p].toString().includes("function XMLHttpRequest() { [native code] }")) {
        XMLHttpRequest = XMLHttpRequest[p];
    }
})

setInterval(() => {
    if (!XMLHttpRequest.toString().includes("function XMLHttpRequest() { [native code] }")) Object.getOwnPropertyNames(XMLHttpRequest).forEach((p) => {
        if (XMLHttpRequest[p] && XMLHttpRequest[p].toString().includes("function XMLHttpRequest() { [native code] }")) {
            XMLHttpRequest = XMLHttpRequest[p];
        }
    })
}, 100);

let originalAdsInterval = setInterval(() => {
    if (!document.body) return;
    if (!document.body.innerHTML.includes("search_results_connection")) return;
    if (!document.body.innerHTML.includes("page_info")) return;
    clearInterval(originalAdsInterval);
    setTimeout(() => {
        let originalAds = JSON.parse(document.body.innerHTML.split("search_results_connection\":")[1].split(",\"page_info")[0] + "}")
        if (totalCount === 0 && originalAds && originalAds.count) totalCount = originalAds.count;
        originalAds = originalAds.edges.map((e) => e.node.collated_results);
        for (let i = 0; i < originalAds.length; i++) {
            for (let j = 0; j < originalAds[i].length; j++) {
                if (originalAds[i][j].hasOwnProperty("ad_archive_id")) originalAds[i][j] = renameKey(originalAds[i][j], "ad_archive_id", "adArchiveID");
                if (originalAds[i][j].hasOwnProperty("collation_id")) originalAds[i][j] = renameKey(originalAds[i][j], "collation_id", "collationID");
                if (originalAds[i][j].hasOwnProperty("end_date")) originalAds[i][j] = renameKey(originalAds[i][j], "end_date", "endDate");
                if (originalAds[i][j].hasOwnProperty("page_id")) originalAds[i][j] = renameKey(originalAds[i][j], "page_id", "pageID");
                if (originalAds[i][j].hasOwnProperty("page_name")) originalAds[i][j] = renameKey(originalAds[i][j], "page_name", "pageName");
                if (originalAds[i][j].hasOwnProperty("start_date")) originalAds[i][j] = renameKey(originalAds[i][j], "start_date", "startDate");
                if (originalAds[i][j].hasOwnProperty("collation_count")) originalAds[i][j] = renameKey(originalAds[i][j], "collation_count", "collationCount");
            }
            if (findIndexByAdid(ads, originalAds[i][0].adArchiveID) === -1) ads.push(originalAds[i]);
        }
    }, 1000)
}, 500)

// Surcharge de la méthode open pour capturer la méthode, l'URL, et initialiser les headers
const originalOpen = XMLHttpRequest.prototype.open;
XMLHttpRequest.prototype.open = function(method, url, ...args) {
    this._method = method; // Stocke la méthode pour une utilisation ultérieure
    this._url = url; // Stocke l'URL pour une utilisation ultérieure
    this._headers = {}; // Initialise un objet pour stocker les headers
    originalOpen.apply(this, [method, url, ...args]);
};

// Surcharge de setRequestHeader pour capturer les headers de la requête
const originalSetRequestHeader = XMLHttpRequest.prototype.setRequestHeader;
XMLHttpRequest.prototype.setRequestHeader = function(header, value) {
    this._headers[header] = value; // Stocke chaque header dans l'objet _headers
    originalSetRequestHeader.apply(this, [header, value]);
};

let renameKey = (obj, oldk, newk) => {
    obj[newk] = obj[oldk];
    delete obj[oldk];
    return obj;
}

// Surcharge de la méthode send pour intercepter le payload et ajouter un gestionnaire de réponse
const originalSend = XMLHttpRequest.prototype.send;
XMLHttpRequest.prototype.send = function(data) {
    this._data = data; // Stocke le payload pour une utilisation ultérieure

    // Ajout d'un gestionnaire pour l'événement 'load' pour accéder à la réponse
    this.addEventListener('load', function() {
        if (!window.location.href.includes("facebook.com/ads/library/?")) return;
        if (this._url === "/api/graphql/") {
            
            if (this._headers["X-FB-LSD"]) X_FB_LSD = this._headers["X-FB-LSD"];
            if (this._headers["X-ASBD-ID"]) X_ASBD_ID = this._headers["X-ASBD-ID"];
            let body = JSON.parse('{"' + this._data.replace(/&/g, '","').replace(/=/g,'":"') + '"}', function(key, value) { return key===""?value:decodeURIComponent(value) });
            req = (parseInt(body.__req, 36) + 1).toString(36);
            s = body.__s;
            let variables = JSON.parse(body.variables);
            if (variables.session_id) sessionID = variables.session_id;
            if (variables.sessionId) sessionID = variables.sessionId;
            if (variables.sessionID) sessionID = variables.sessionID;
            if (body.fb_api_req_friendly_name[0] === "AdLibraryAdDetailsV2Query" && !doc_id) doc_id = body.doc_id;
            requestBody = new FacebookBody (body.__user, body.__a, body.__hs, body.dpr, body.__ccg, body.__rev, body.__hsi, body.__dyn, body.__csr, body.fb_dtsg, body.jazoest, body.lsd, body.__aaid, body.__spin_r, body.__spin_b, body.__spin_t, body.__jssesw);
        
            if (body.fb_api_req_friendly_name === "AdLibrarySearchPaginationQuery" || body.fb_api_req_friendly_name === "AdLibraryMobileFocusedStateProviderQuery" || body.fb_api_req_friendly_name === "AdLibraryMobileFocusedStateProviderRefetchQuery") {
                let data;
                try {
                    data = JSON.parse(this.responseText);
                } catch (e) {
                    if (this.responseText.includes("\n") && body.fb_api_req_friendly_name != "AdLibraryMobileFocusedStateProviderRefetchQuery") data = JSON.parse(this.responseText.split("\n")[0]);
                    else if (this.responseText.includes("\n") && body.fb_api_req_friendly_name === "AdLibraryMobileFocusedStateProviderRefetchQuery") data = JSON.parse(this.responseText.split("\n")[1]);
                    else return;
                }
                let newAds = data.data.ad_library_main.search_results_connection.edges.map((e) => e.node.collated_results);
                if (totalCount === 0 && data.data && data.data.ad_library_main && data.data.ad_library_main.search_results_connection && data.data.ad_library_main.search_results_connection.count) totalCount = data.data.ad_library_main.search_results_connection.count;
                for (let i = 0; i < newAds.length; i++) {
                    for (let j = 0; j < newAds[i].length; j++) {
                        if (newAds[i][j].hasOwnProperty("ad_archive_id")) newAds[i][j] = renameKey(newAds[i][j], "ad_archive_id", "adArchiveID");
                        if (newAds[i][j].hasOwnProperty("collation_id")) newAds[i][j] = renameKey(newAds[i][j], "collation_id", "collationID");
                        if (newAds[i][j].hasOwnProperty("end_date")) newAds[i][j] = renameKey(newAds[i][j], "end_date", "endDate");
                        if (newAds[i][j].hasOwnProperty("page_id")) newAds[i][j] = renameKey(newAds[i][j], "page_id", "pageID");
                        if (newAds[i][j].hasOwnProperty("page_name")) newAds[i][j] = renameKey(newAds[i][j], "page_name", "pageName");
                        if (newAds[i][j].hasOwnProperty("start_date")) newAds[i][j] = renameKey(newAds[i][j], "start_date", "startDate");
                        if (newAds[i][j].hasOwnProperty("collation_count")) newAds[i][j] = renameKey(newAds[i][j], "collation_count", "collationCount");
                    }
                    if (findIndexByAdid(ads, newAds[i][0].adArchiveID) === -1) ads.push(newAds[i]);
                }
            }

        } else if (this._url.startsWith("/ads/library/async/search_ads/")) {
            let data = JSON.parse((this.responseText).replace("for (;;);", ""));
            if (!data.payload || (!data.payload.totalCount || !data.payload.results)) return;
            if (totalCount === 0 && data.payload && data.payload.totalCount) totalCount = data.payload.totalCount;
            data = data.payload.results;
            for (let i = 0; i < data.length; i++) {
                 if (findIndexByAdid(ads, data[i][0].adArchiveID) === -1) ads.push(data[i]);
            }
        } else if (this._url.startsWith("/ads/library/async/collation/")) {
            let data = JSON.parse((this.responseText).replace("for (;;);", ""));
            data = data.payload.adCards;
            let index = findIndexByCollationid(ads, data[0].collationID);
            for (let i = 0; i < data.length; i++) {
                data[i].adArchiveID = data[i].adArchiveID.toString();
                if (findAdIndex(ads[index], data[i].adArchiveID) === -1) ads[index].push(data[i]);
            }
        }
    });

    originalSend.apply(this, [data]);
};

function wait (time) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve();
        }, time * 1000)
    })
}

function waitForImpression (span) {
    return new Promise((resolve, reject) => {
        let interval = setInterval(() => {
            if (span.innerText.includes("Views") || span.innerText.includes("EU Data") || span.innerText.includes("ban you")) {
                clearInterval(interval);
                resolve();
            }
        }, 200)
    })
}

function waitForNewAds (ids_length) {
    return new Promise((resolve, reject) => {
        let interval = setInterval(() => {
            if (stopAS) resolve();
            if (ids.length > ids_length) {
                clearInterval(interval);
                resolve();
            }
        }, 200)
    })
}

function moveDiv(childDiv, n) {
    // Vérifier si n est valide
    if (n > 0 || n < (ids.length - 1)) {
        if (ids[0].card.parentElement.children[n] !== childDiv) {

            // Insérer l'enfant à la position n-1 (en tant que n-ème premier enfant)
            ids[0].card.parentElement.insertBefore(childDiv, ids[0].card.parentElement.children[n]);
            // Supprimer l'enfant de sa position actuelle
            // childDiv.parentElement.removeChild(childDiv);
        }
    };
}

function sortCardByImpression () {

    let sortedIDS = [...ids].sort((a, b) => b.impression - a.impression );

    for (let i = 0; i < sortedIDS.length; i++) {

        moveDiv(sortedIDS[i].card, i);

    }
}

function sortCardByDailySpend () {

    let sortedIDS = [...ids].sort((a, b) => b.dailyImpression - a.dailyImpression );

    for (let i = 0; i < sortedIDS.length; i++) {
        moveDiv(sortedIDS[i].card, i);
    }
}


let filterInterval = setInterval(() => {
    if (document.querySelector(".xeuugli.x2lwn1j.xuk3077.x78zum5.xdt5ytf.x1iyjqo2.xozqiw3.xavht8x div")) {
        if (document.querySelector(".EUSPY_limit")) {
            
            if (document.querySelector(".EUSPY_options-container")) return; // createPopUp(2);
            clearInterval(filterInterval);
            let type = Number(document.querySelector(".EUSPY_limit").innerText);
            let temp_div = document.querySelector(".xeuugli.x2lwn1j.xuk3077.x78zum5.xdt5ytf.x1iyjqo2.xozqiw3.xavht8x div");
            let container = document.createElement("div");
            container.className = "EUSPY_options-container"; 
            container.style.display = "flex";
            container.style.alignSelf = "flex-start";
            let divCheckAllContainer = document.createElement("div");
            let divCheckAlls = document.createElement("div");
            let spanCheckAll = document.createElement("span");
            divCheckAllContainer.style = "max-width: min-content;";
            divCheckAlls.style = "margin: 0 10px;max-width: min-content;display: flex;gap: 20px;"
            spanCheckAll.style = "margin-bottom:5px;background: #2563eb;padding: 10px;display: block;border-radius: 7px;color: #F5F5F5;white-space: nowrap;text-align:center;font-weight:600;letter-spacing:0.5px;cursor:pointer;";
            spanCheckAll.className = "EUSPY_checkAll";
            spanCheckAll.innerText = "Check All Spend";
            divCheckAlls.appendChild(spanCheckAll);
            let spanCheckAllAndScroll = document.createElement("span");
            spanCheckAllAndScroll.style = "margin-bottom:5px;background: #2563eb;padding: 10px;display: block;border-radius: 7px;color: #F5F5F5;white-space: nowrap;text-align:center;font-weight:600;letter-spacing:0.5px;cursor:pointer;";
            spanCheckAllAndScroll.className = "EUSPY_checkAllAndScroll";
            spanCheckAllAndScroll.innerText = "Check All & Auto Scroll";
            divCheckAlls.appendChild(spanCheckAllAndScroll);
            let infoSpan = document.createElement("span");
            infoSpan.style.display = "none";
            infoSpan.style.paddingTop = "5px";
            infoSpan.style.margin = "0 45px";
            infoSpan.style.paddingLeft = "13px";
            infoSpan.innerText = "Adjust the delay between each reveal: the shorter the delay, the more likely you are to be temporarily suspended by Facebook. We recommend 5/6 seconds!";
            infoSpan.className = "EUSPY_info";
            let delayDiv = document.createElement("div");
            delayDiv.innerHTML = `<div class="EUSPY_delayInfo" style="width: 12px;height: 12px;mask-image: url('https://static.xx.fbcdn.net/rsrc.php/v4/y9/r/rFiWfebM5kj.png');mask-position: 0px -1457px;background-color: #444444;padding-right: 6px;"></div><input style="width: 100%;" class="EUSPY_delay" type="range" value="2" max="10" min="1"><span style="text-wrap: nowrap;"><output style="height:fit-content;" id="EUSPY_delay">2</output> / sec</span>`;
            delayDiv.style = "margin: 0 45px;display:flex;align-items:center;"

            delayDiv.querySelector("input").addEventListener("input", (e) => {
                document.querySelector("#EUSPY_delay").innerText = e.target.value;
            })

            delayDiv.querySelector(".EUSPY_delayInfo").addEventListener("mouseover", () => {
                delayDiv.querySelector(".EUSPY_delayInfo").parentElement.parentElement.querySelector('span.EUSPY_info').style.display='block';
            })

            delayDiv.querySelector(".EUSPY_delayInfo").addEventListener("mouseout", () => {
                delayDiv.querySelector(".EUSPY_delayInfo").parentElement.parentElement.querySelector('span.EUSPY_info').style.display='none';
            })

            divCheckAllContainer.appendChild(divCheckAlls)
            divCheckAllContainer.appendChild(delayDiv);
            divCheckAllContainer.appendChild(infoSpan);
            temp_div.firstChild.style.alignItems = "center";
            temp_div.style.alignItems = "center";
            if (temp_div.firstChild.lastChild && temp_div.firstChild.lastChild.style) temp_div.firstChild.lastChild.style.height = "100%";
            container.style.paddingLeft = "40px";
            container.style.backgroundColor = "#FFFFFF";
            document.querySelector(".xeuugli.x2lwn1j.xuk3077.x78zum5.xdt5ytf.x1iyjqo2.xozqiw3.xavht8x").querySelector(".xeuugli").insertBefore(divCheckAllContainer, document.querySelector(".xeuugli.x2lwn1j.xuk3077.x78zum5.xdt5ytf.x1iyjqo2.xozqiw3.xavht8x").querySelector(".xeuugli").firstChild);
            // temp_div.parentNode.insertBefore(container, temp_div);
            if (document.querySelector(".xfaw0n.xh8yej3")) document.querySelector(".xfaw0n.xh8yej3").parentElement.parentElement.insertBefore(container, document.querySelector(".xfaw0n.xh8yej3").parentElement.parentElement.childNodes[1]); 
            else document.querySelector(".x2izyaf > .xdbano7").appendChild(container);
            let stop = false;
            spanCheckAll.addEventListener("click", async () => {
                if (type !== -1) return createPopUp(1);
                if (spanCheckAll.innerText === "Stopping... Please wait") return;
                if (spanCheckAllAndScroll.innerText === "Loading ... (Clik to Stop)") {
                    spanCheckAll.innerText = "⚠ Stop Check All & Auto Scroll Before!";
                    await wait(1.5);
                    spanCheckAll.innerText = "Check All Spend";
                    return;
                }
                if (spanCheckAll.innerText === "Loading ... (Clik to Stop)") {
                    spanCheckAll.innerText = "Stopping... Please wait";
                    return stop = true;
                }
                spanCheckAll.innerText = "Loading ... (Clik to Stop)";
                let delay = Number(document.querySelector(".EUSPY_delay").value);
                let sortedIDS = [...ids].sort((a, b) => {
                    if (Math.floor(a.card.getBoundingClientRect().top) === Math.floor(b.card.getBoundingClientRect().top)) {
                        return a.card.getBoundingClientRect().left - b.card.getBoundingClientRect().left;
                    }
                    return a.card.getBoundingClientRect().top - b.card.getBoundingClientRect().top;
                });
                for (let i = 0; i < sortedIDS.length; i++) {
                    if (!sortedIDS[i].span.hasAttribute("euspy_checkspend")) continue;
                    if (stop) {
                        spanCheckAll.innerText = "Check All Spend";
                        return stop = false;
                    }
                    if (sortedIDS[i].card.style.display === "none") continue;
                    sortedIDS[i].span.click();
                    await waitForImpression(sortedIDS[i].span);
                    await wait(delay);
                }
                stop = false;
                sortCardByImpression();
                spanCheckAll.innerText = "Check All Spend";
            })


            spanCheckAllAndScroll.addEventListener("click", async () => {
                if (type !== -1) return createPopUp(1);
                if (spanCheckAllAndScroll.innerText === "Stopping... Please wait") return;
                if (spanCheckAll.innerText === "Loading ... (Clik to Stop)") {
                    spanCheckAllAndScroll.innerText = "⚠ Stop Check All Before!";
                    await wait(1.5);
                    spanCheckAllAndScroll.innerText = "Check All & Auto Scroll";
                    return;
                }
                if (spanCheckAllAndScroll.innerText === "Loading ... (Clik to Stop)") {
                    spanCheckAllAndScroll.innerText = "Stopping... Please wait";
                    return stopAS = true;
                }
                spanCheckAllAndScroll.innerText = "Loading ... (Clik to Stop)";
                let delay = Number(document.querySelector(".EUSPY_delay").value);
                let sortedIDS = [...ids].sort((a, b) => {
                    if (Math.floor(a.card.getBoundingClientRect().top) === Math.floor(b.card.getBoundingClientRect().top)) {
                        return a.card.getBoundingClientRect().left - b.card.getBoundingClientRect().left;
                    }
                    return a.card.getBoundingClientRect().top - b.card.getBoundingClientRect().top;
                });
                for (let i = 0; i < sortedIDS.length; i++) {
                    if (!sortedIDS[i].span.hasAttribute("euspy_checkspend")) continue;
                    if (stopAS) {
                        spanCheckAllAndScroll.innerText = "Check All & Auto Scroll";
                        return stopAS = false;
                    }
                    if (sortedIDS[i].card.style.display === "none") continue;
                    scrollTo({
                        top: sortedIDS[i].card.getBoundingClientRect().y - document.querySelectorAll(".xrvj5dj")[0].getBoundingClientRect().y + container.clientHeight + (document.querySelector("#content > div > div:nth-child(1) > div > div.x6s0dn4.x2izyaf.x78zum5.xdt5ytf.xh8yej3.x1vjfegm") ? document.querySelector("#content > div > div:nth-child(1) > div > div.x6s0dn4.x2izyaf.x78zum5.xdt5ytf.xh8yej3.x1vjfegm").clientHeight : 0) + (document.querySelectorAll(".xfaw0n.xh8yej3")[0] ? document.querySelectorAll(".xfaw0n.xh8yej3")[0].clientHeight + container.parentElement.parentElement.firstChild.clientHeight + 35 : container.parentElement.parentElement.clientHeight - 35),
                        left: 0,
                        behavior: "smooth",
                    });
                    // sortedIDS[i].card.firstChild.style = "box-shadow: rgb(59, 96, 72) 0px 1px 7px 2px !important;";
                    let beforeStyle = sortedIDS[i].card.querySelector("div").getAttribute("style");
                    sortedIDS[i].card.querySelector("div").setAttribute("style", "box-shadow: rgba(0,200,67,.8) 0px 1px 7px 2px !important;");
                    sortedIDS[i].span.click();
                    await waitForImpression(sortedIDS[i].span);
                    await wait(delay);
                    sortedIDS[i].card.querySelector("div").setAttribute("style", beforeStyle);
                    if (i === ids.length - 1) {
                        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                        await waitForNewAds(i + 1);
                    }
                    sortedIDS = [...ids].sort((a, b) => {
                        if (Math.floor(a.card.getBoundingClientRect().top) === Math.floor(b.card.getBoundingClientRect().top)) {
                            return a.card.getBoundingClientRect().left - b.card.getBoundingClientRect().left;
                        }
                        return a.card.getBoundingClientRect().top - b.card.getBoundingClientRect().top;
                    });
                }
                spanCheckAllAndScroll.innerText = "Check All & Auto Scroll";
                stopAS = false;
            })
            let divSortAds = document.createElement("div");
            let spansSortAds = document.createElement("span");
            divSortAds.style = "margin: 0 10px;"
            spansSortAds.style = "cursor:pointer;margin-bottom:5px;background: #2563eb;padding: 10px;display: block;border-radius: 7px;color: #F5F5F5;white-space: nowrap;text-align:center;font-weight:600;letter-spacing:0.5px;";
            spansSortAds.className = "EUSPY_sortAds";
            spansSortAds.innerText = "Sort Ads By Spend";
            divSortAds.appendChild(spansSortAds);
            spansSortAds.addEventListener("click", async () => {
                if (type !== -1) return createPopUp(1);
                if (spansSortAds.innerText === "Loading ...") return;
                spansSortAds.innerText = "Loading ...";
                sortCardByImpression();
                spansSortAds.innerText = "Ads Sorted!";
                await wait(1.5);
                spansSortAds.innerText = "Sort Ads By Spend";
            })
            
            let divSortAdsDailySpend = document.createElement("div");
            let spansSortAdsDailySpend = document.createElement("span");
            divSortAdsDailySpend.style = "margin: 0 10px;"
            spansSortAdsDailySpend.style = "cursor:pointer;margin-bottom:5px;background: #2563eb;padding: 10px;display: block;border-radius: 7px;color: #F5F5F5;white-space: nowrap;text-align:center;font-weight:600;letter-spacing:0.5px;";
            spansSortAdsDailySpend.className = "EUSPY_sortAdsDailySpend";
            spansSortAdsDailySpend.innerText = "Sort Ads By Daily Spend";
            divSortAdsDailySpend.appendChild(spansSortAdsDailySpend);
            spansSortAdsDailySpend.addEventListener("click", async () => {
                if (type !== -1) return createPopUp(1);
                if (spansSortAdsDailySpend.innerText === "Loading ...") return;
                spansSortAdsDailySpend.innerText = "Loading ...";
                sortCardByDailySpend();
                spansSortAdsDailySpend.innerText = "Ads Sorted!";
                await wait(1.5);
                spansSortAdsDailySpend.innerText = "Sort Ads By Daily Spend";
            })

            let divCustomCPM = document.createElement("div");
            let spanCustomCPM = document.createElement("span");
            divCustomCPM.style = "margin: 0 10px 0 0;max-width: min-content;"
            spanCustomCPM.style = "margin-bottom: 5px;text-align: center;width: 100%;display: block;font-size: 13px;font-weight: 700;";
            spanCustomCPM.className = "EUSPY_setCustomCPM";
            spanCustomCPM.innerText = "Set custom CPM :";
            divCustomCPM.appendChild(spanCustomCPM);
            let customCPM = document.createElement("div");
            customCPM.innerHTML = `<input class="EUSPY_inputCustomCPM" type="range" value="-1" max="50" min="1"><span><output style="height:fit-content;" id="EUSPY_customCPM">9</output>€</span>`;
            customCPM.style = "margin: 0 10px 0 0;display:flex;align-items:center;";

            

            customCPM.querySelector("input").addEventListener("input", (e) => {
                if (type !== -1) return createPopUp(1);
                CPM = e.target.value;
                document.querySelector("#EUSPY_customCPM").innerText = CPM;
                for (let i = 0; i < ids.length; i++) {
                    if (ids[i].impression === -1) continue;
                    let dailyImpression = ids[i].dailyImpression;
                    let impression = ids[i].impression;
                    let dailySpend = (dailyImpression  * (CPM / 1000)).toFixed(2);
                    dailySpend = isNaN(dailySpend) ? 0 : dailySpend;
                    let spanCharts = ids[i].span.querySelector(".EUSPY_charts")
                    ids[i].span.innerText = impression === "No EU Data" ? impression : `${nFormatter(impression)} Views\n${nFormatter((impression*(CPM / 1000)).toFixed(2))}€ Total Spend\n${nFormatter(dailySpend)}€ / Day`;
                    ids[i].span.appendChild(spanCharts);
                }
            })
            
            divCustomCPM.appendChild(customCPM);
    
            container.appendChild(divCustomCPM);
            container.appendChild(divSortAdsDailySpend);
            container.appendChild(divSortAds);

            let adsFilterContainer = document.createElement("div");
            let adsFilter = document.createElement("div");
            adsFilterContainer.appendChild(adsFilter);
            let launchIn = document.createElement("strong");
            launchIn.className = "EUSPY_launchin";
            let spanLaunchIn = document.createElement("span");
            spanLaunchIn.appendChild(launchIn);
            adsFilter.appendChild(spanLaunchIn);
            launchIn.style = "font-family: Roboto, Arial, sans-serif !important;min-width: 0;color: rgba(0, 0, 0, .70);text-align: left;font-weight: 700;word-wrap: normal;font-size: 1rem !important;line-height: 1.25 !important;margin: 0 5px 0 0;";
            launchIn.innerText = "Duplication Filter :"
            adsFilter.className = "EUSPY_adsFilter";
            adsFilter.style = "display: flex;align-items: center;"
            adsFilter.innerHTML = `<style>.range-container{margin: 0 5px;position:relative;width:150px;height:20px;background:#fff0}.EUSPY_duplication-range{background:#fff0;position:absolute;width:100%;top:0;bottom:0;margin:0;pointer-events:none;-webkit-appearance:none;appearance:none;z-index:2}.EUSPY_duplication-range::-webkit-slider-thumb{pointer-events:all;width:12.5px;height:12.5px;border-radius:50%;background-color:#007bff;cursor:pointer;-webkit-appearance:none;appearance:none;z-index:3}.EUSPY_duplication-range::-moz-range-thumb{pointer-events:all;width:12.5px;height:12.5px;border-radius:50%;background-color:#007bff;cursor:pointer;z-index:3}.slider{position:absolute;width:100%;height:5px;top:7px;margin:0;background-color:#d3d3d3;border-radius:5px;z-index:1}.track{position:absolute;width:100%;height:5px;background-color:#d3d3d3;border-radius:5px}.range{position:absolute;height:5px;background-color:#007bff;border-radius:5px;z-index:1}</style>${adsFilter.innerHTML}<span style="height:fit-content;font-size: 13px;letter-spacing: .4px;font-weight: 700;" class="EUSPY_duplication-Min">1</span><div class="range-container"><input class="EUSPY_duplication-range" type="range" id="rangeMin" min="1" max="50" value="1" step="1"><input class="EUSPY_duplication-range" type="range" id="rangeMax" min="1" max="50" value="50" step="1"><div class="slider"><div class="track"></div><div class="range"></div></div></div><span style="height:fit-content;font-size: 13px;letter-spacing: .4px;font-weight: 700;" class="EUSPY_duplication-Max">50</span>`;
            
            let rangeMin = adsFilter.querySelector('#rangeMin');
            let rangeMax = adsFilter.querySelector('#rangeMax');
            let minValueDisplay = adsFilter.querySelector('.EUSPY_duplication-Min');
            let maxValueDisplay = adsFilter.querySelector('.EUSPY_duplication-Max');
            let range = adsFilter.querySelector('.range');
            
            function updateRange() {
                let minValue = parseInt(rangeMin.value);
                let maxValue = parseInt(rangeMax.value);    
            
                // Éviter le croisement des curseurs
                if (minValue > maxValue) {
                    let temp = rangeMin.value;
                    rangeMin.value = rangeMax.value;
                    rangeMax.value = temp;
                }
            
                let minPercent = (rangeMin.value / rangeMin.max) * 100;
                let maxPercent = (rangeMax.value / rangeMax.max) * 100;
            
                range.style.left = `${minPercent}%`;
                range.style.width = `${maxPercent - minPercent}%`;

                minValueDisplay.innerText = rangeMin.value;
                maxValueDisplay.innerText = rangeMax.value;

            }
            
            rangeMin.addEventListener('input', updateRange);
            rangeMax.addEventListener('input', updateRange);
            
            updateRange();
            
            let divToggle = document.createElement("div");
            divToggle.className = "EUSPY_toggle";
            divToggle.style = "margin-left: 10px;"
            adsFilter.appendChild(divToggle);
            let inputToggle = document.createElement("input");
            inputToggle.id = "filter_toggle";
            inputToggle.className = "EUSPY_toggle-checkbox";
            inputToggle.type = "checkbox";
            divToggle.appendChild(inputToggle);
            let labelToggle = document.createElement("label");
            labelToggle.className = "EUSPY_toggle-label";
            labelToggle.setAttribute("for", "filter_toggle");
            labelToggle.innerHTML = `<div class="EUSPY_toggle-ball"></div>`;
            divToggle.appendChild(labelToggle);
            let spanToggle = document.createElement("span");
            spanToggle.style = "margin-left: 5px;font-size: 13px;letter-spacing: .4px;font-weight: 700;";
            spanToggle.innerText = "Filter";
            adsFilter.appendChild(spanToggle);

            labelToggle.addEventListener("click", () => {
                if (!filterActive) {
                    filterActive = true;
                    adsFilterInterval = setInterval(() => {
                        if (!document.querySelector(".EUSPY_duplication-Min") || !document.querySelector('.EUSPY_duplication-Max')) return;
                        let minCount = Number(document.querySelector('.EUSPY_duplication-Min').innerText);
                        let maxCount = Number(document.querySelector('.EUSPY_duplication-Max').innerText);
                        for (let i = 0; i < ids.length; i++) {
                            if (ids[i].adsCount >= minCount && ids[i].adsCount <= maxCount && !ids[i].card.className.includes("sh")) {
                                if (ids[i].card.className.includes("dh")) ids[i].card.className = ids[i].card.className.replace(" dh", "");
                                ids[i].card.style.display = "block";
                            }
                            if (ids[i].adsCount < minCount || ids[i].adsCount > maxCount) {
                                if (!ids[i].card.className.includes("dh")) ids[i].card.className += " dh";
                                ids[i].card.style.display = "none";
                            }
                        }
                    }, 500)
                } else {
                    filterActive = false;
                    
                    if (adsFilterInterval) clearInterval(adsFilterInterval);
                    setTimeout(() => {
                        for (let i = 0; i < ids.length; i++) {
                            if (ids[i].card.className.includes("dh")) ids[i].card.className = ids[i].card.className.replace(" dh", "");
                            ids[i].card.style.display = "block";
                        }
                    }, 500);
            
                }
            })

            divToggle = document.createElement("div");
            divToggle.className = "EUSPY_toggle";
            divToggle.style = "margin-left: 10px;"
            adsFilter.appendChild(divToggle);
            inputToggle = document.createElement("input");
            inputToggle.id = "AS_toggle";
            inputToggle.className = "EUSPY_toggle-checkbox";
            inputToggle.type = "checkbox";
            divToggle.appendChild(inputToggle);
            labelToggle = document.createElement("label");
            labelToggle.className = "EUSPY_toggle-label";
            labelToggle.setAttribute("for", "AS_toggle");
            labelToggle.innerHTML = `<div class="EUSPY_toggle-ball"></div>`;
            divToggle.appendChild(labelToggle);
            spanToggle = document.createElement("span");
            spanToggle.style = "margin-left: 5px;font-size: 13px;letter-spacing: .4px;font-weight: 700;";
            spanToggle.innerText = "Auto-Scroll";
            adsFilter.appendChild(spanToggle);

            labelToggle.addEventListener("click", async () => {
                if (!ASAsctive) {
                    ASAsctive = true;
                    let currentHeight = document.body.scrollHeight;
                    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                    ASInterval = setInterval(() => {
                        if (currentHeight === document.body.scrollHeight) return;
                        currentHeight = document.body.scrollHeight;
                        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                    }, 500);
                } else {
                    ASAsctive = false;
                    if (ASInterval) clearInterval(ASInterval);
                }
            })

            let IS_Container = document.createElement("div");
            IS_Container.style.display = "flex";
            IS_Container.style.margin = "auto";
            divToggle = document.createElement("div");
            divToggle.className = "EUSPY_toggle";
            divToggle.style = "margin-left: 10px;"
            IS_Container.appendChild(divToggle);
            inputToggle = document.createElement("input");
            inputToggle.id = "IS_toggle";
            inputToggle.className = "EUSPY_toggle-checkbox";
            inputToggle.type = "checkbox";
            divToggle.appendChild(inputToggle);
            labelToggle = document.createElement("label");
            labelToggle.className = "EUSPY_toggle-label EUSPY_toggle-IS";
            labelToggle.setAttribute("for", "IS_toggle");
            labelToggle.innerHTML = `<div class="EUSPY_toggle-ball"></div>`;
            divToggle.appendChild(labelToggle);
            spanToggle = document.createElement("span");
            spanToggle.style = "margin-left: 5px;font-size: 13px;letter-spacing: .4px;font-weight: 700;";
            spanToggle.innerText = "Hide Non-Shopify";
            IS_Container.appendChild(spanToggle);
            adsFilter.appendChild(IS_Container);


            let styleToggle = document.createElement("style");
            styleToggle.innerHTML = `
                        .EUSPY_toggle {
              position: relative;
              width: 26px;
              height: 16px;
            }
            
            .EUSPY_toggle-checkbox {
              display: none;
            }
            
            .EUSPY_toggle-label {
              display: block;
              position: relative;
              width: 100%;
              height: 100%;
              background-color: #e1e3e1;
              border-radius: 8px;
              cursor: pointer;
            }
            
            .EUSPY_toggle-ball {
              position: absolute;
              top: 2px;
              left: 2px;
              width: 12px;
              height: 12px;
              background-color: #747775;
              border-radius: 50%;
              transition: transform 0.2s ease;
            }
            
            .EUSPY_toggle-checkbox:checked + .EUSPY_toggle-label {
                background-color: #0B57D0;
            }
              
            .EUSPY_toggle-checkbox:checked + .EUSPY_toggle-label .EUSPY_toggle-ball {
                transform: translateX(10px);
                background-color: #FFFFFF;
            }`;

            adsFilter.appendChild(styleToggle);

            let count = document.createElement("span");
            count.style = "font-family: Roboto, Arial, sans-serif !important;margin-left: 5px;font-size: 13px;letter-spacing: .4px;font-weight: 700;margin-left: auto;";
            setInterval(() => {
                count.innerText = `Ads Loaded : ${ids.reduce((acc, ad) => acc + ad.adsCount, 0)} / ${totalCount > 50000 ? "50000+" : totalCount}`;
            }, 500);
            adsFilter.appendChild(count);


            document.querySelector(".xeuugli.x2lwn1j.xuk3077.x78zum5.xdt5ytf.x1iyjqo2.xozqiw3.xavht8x").querySelector(".xeuugli").parentElement.parentElement.parentElement.parentElement.parentElement.style = "box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);";
            if (!document.querySelector(".EUSPY_adsFilter")) {
                document.querySelector(".xeuugli.x2lwn1j.xuk3077.x78zum5.xdt5ytf.x1iyjqo2.xozqiw3.xavht8x").querySelector(".xeuugli").parentElement.parentElement.appendChild(adsFilterContainer);
                document.querySelector(".xeuugli.x2lwn1j.xuk3077.x78zum5.xdt5ytf.x1iyjqo2.xozqiw3.xavht8x").querySelector(".xeuugli").parentElement.parentElement.style.display = "block";
            }



        }
    }
}, 250)

console.error = function(message) {

    if (message.includes("Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node.")) window.location.reload();
    
};
















