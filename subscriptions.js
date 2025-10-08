;(async () => {

    let uuid = (await chrome.storage.local.get('euspy_uuid')).euspy_uuid;

    if (uuid) {

        fetch(`https://euspy.app/api/users/subscription?uuid=${uuid}`, {
              "method": "GET"
            }).then(response => response.json())
                .then(data => {
                    if (data.message === "Error") {
                        let subPopUpInterval = setInterval(() => {
        
                            if (document.body) {
                                let popup = document.createElement('div');
                                popup.innerText = 'To use EUSPY please log in to your account by clicking on the button below.';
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
                                loginButton.style = "margin:5px auto;border:none;width:100%;background: #2563eb;padding: 10px;display: block;border-radius: 7px;color: #F5F5F5;white-space: nowrap;text-align:center;font-weight:600;letter-spacing:0.5px;";
                                loginButton.innerText = "Log In";
                                loginButton.setAttribute("onmouseover", "this.style.cursor='pointer'");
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

                                clearInterval(subPopUpInterval);
                            }
                            
                        })
                        return;
                    }
                    let limit = 0;
                    if (data.sub_status >= 1) limit = -1;
                    else limit = 20 - data.reveal_remain;

                    let subInterval = setInterval(() => {
        
                        if (document.body) {
                            let span = document.createElement("span");
                            span.style.display = "none";
                            span.className = "EUSPY_limit";
                            span.innerText = limit;
                            document.body.appendChild(span);
                            let subType = document.createElement("span");
                            subType.style.display = "none";
                            subType.className = "EUSPY_subType";
                            subType.innerText = data.sub_status;
                            document.body.appendChild(subType);
                            clearInterval(subInterval);
                            setInterval(() => {
                                span = document.querySelector(".EUSPY_limit");
                                console.log(limit, Number(span.innerText));
                                if (Number(span.innerText) > limit) {
                                    fetch(`https://euspy.app/api/users/reveal/add?uuid=${uuid}&qty=${Number(span.innerText) - limit}`, { "method": "GET" });
                                    limit = Number(span.innerText);
                                }
                                else if (Number(span.innerText) < limit) window.location.reload();
                            }, 5000)
                        }
            
                    })

                })
                .catch(err => {
                    console.error(err);
                });

    }

})();