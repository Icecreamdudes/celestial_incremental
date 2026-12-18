let cutsceneActive = false;
let cutsceneID = 0;
let cutsceneIndex = 0;
let cutsceneDialogue = null;
let cutsceneOptions = null;

// Save cutscene state to localStorage
function saveCutsceneState() {
    localStorage.setItem('cutsceneState', JSON.stringify({
        cutsceneActive,
        cutsceneID,
        cutsceneIndex,
        cutsceneDialogue,
        cutsceneOptions
    }));
}

// Load cutscene state from localStorage
function loadCutsceneState() {
    const state = localStorage.getItem('cutsceneState');
    if (state) {
        try {
            const obj = JSON.parse(state);
            cutsceneActive = !!obj.cutsceneActive;
            cutsceneID = obj.cutsceneID || 0;
            cutsceneIndex = obj.cutsceneIndex || 0;
            cutsceneDialogue = obj.cutsceneDialogue || null;
            cutsceneOptions = obj.cutsceneOptions || null;
        } catch (e) {
            cutsceneActive = false;
            cutsceneID = 0;
            cutsceneIndex = 0;
            cutsceneDialogue = null;
            cutsceneOptions = null;
        }
    } else {
        cutsceneActive = false;
        cutsceneID = 0;
        cutsceneIndex = 0;
        cutsceneDialogue = null;
        cutsceneOptions = null;
    }
}

// Call this on page load to restore state
loadCutsceneState();

// Restore cutscene if active
if (cutsceneActive && cutsceneDialogue) {
    showCutscene(cutsceneDialogue, Object.assign({}, cutsceneOptions, { resume: true }));
}

function showCutscene(dialogue, opt = {}) {
    cutsceneActive = true;
    cutsceneDialogue = dialogue;
    cutsceneOptions = opt;
    cutsceneID = (typeof opt.cutsceneID !== 'undefined')
        ? opt.cutsceneID
        : Date.now() + Math.floor(Math.random() * 1000000);

    let idx = (opt.resume && cutsceneIndex > 0) ? cutsceneIndex : 0;
    cutsceneIndex = idx;
    saveCutsceneState();

    const old = document.getElementById('cutscene-overlay');
    if (old) old.remove();

    const overlay = document.createElement('div');
    overlay.id = 'cutscene-overlay';
    Object.assign(overlay.style, {
        position: 'fixed',
        left: 0, top: 0, width: '100vw', height: '100vh',
        background: opt.background || 'rgba(0,0,0,0.7)',
        zIndex: 99999,
        pointerEvents: 'auto'
    });

    // Overlay image helper
    let overlayImg = null;
    function setOverlayImage(src, opacity) {
        if (!overlayImg) {
            overlayImg = document.createElement('img');
            Object.assign(overlayImg.style, {
                display: 'block',
                margin: '0 auto',
                maxWidth: '60vw',
                maxHeight: '30vh',
                pointerEvents: 'none',
            });
            overlay.appendChild(overlayImg);
        }
        overlayImg.src = src || '';
        overlayImg.style.display = src ? 'block' : 'none';
        overlayImg.style.opacity = (opacity !== undefined) ? opacity : 1;
    }
    if (opt.overlayImage) {
        setOverlayImage(opt.overlayImage, opt.overlayImageOpacity);
    }

    // Text box
    const box = document.createElement('div');
    Object.assign(box.style, {
        background: '#222',
        color: '#fff',
        borderRadius: '12px',
        margin: '0 auto',
        padding: '48px 48px 36px 48px',
        minWidth: '520px',
        maxWidth: '900px',
        minHeight: '160px',
        fontFamily: 'monospace',
        fontSize: '28px',
        boxShadow: '0 0 48px #000',
        position: 'relative',
        top: '320px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-end'
    });
    overlay.appendChild(box);

    const portrait = document.createElement('img');
    if (opt.portrait) {
        portrait.src = opt.portrait;
        Object.assign(portrait.style, {
            width: '128px',
            height: '128px',
            objectFit: 'cover',
            borderRadius: '12px',
            marginRight: '36px',
            border: '3px solid #fff',
            background: '#444'
        });
        box.appendChild(portrait);
    }

    const textArea = document.createElement('div');
    textArea.style.flex = '1';
    textArea.style.fontSize = '28px';
    box.appendChild(textArea);

    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.textContent = 'Next';
    Object.assign(nextBtn.style, {
        position: 'absolute',
        right: '36px',
        bottom: '24px',
        fontSize: '24px',
        padding: '10px 28px',
        borderRadius: '6px',
        border: 'none',
        background: '#047ce4',
        color: '#fff',
        cursor: 'pointer'
    });
    box.appendChild(nextBtn);

    // Skip button (new)
    const skipBtn = document.createElement('button');
    skipBtn.textContent = 'Skip';
    Object.assign(skipBtn.style, {
        position: 'absolute',
        right: '36px',
        top: '24px',
        fontSize: '18px',
        padding: '6px 14px',
        borderRadius: '5px',
        border: 'none',
        background: '#e04b4b',
        color: '#fff',
        cursor: 'pointer'
    });
    box.appendChild(skipBtn);

    document.body.appendChild(overlay);

    let typing = false;
    let lineFunnyBusiness;

    function randomString(length) {
        // https://stackoverflow.com/a/1349426
        var result           = '';
        var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    //  var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*_=+[]{}\\|;:\'"';
        var charactersLength = characters.length;
        for ( var i = 0; i < length; i++ ) {
            result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        return result;
    }

    function typeLine(line, callback) {
        typing = true;
        clearTimeout(lineFunnyBusiness);
        lineFunnyBusiness = null;
        
        textArea.innerHTML = '';
        // If line contains HTML show instantly
        if (options.instantCutsceneText || /<[a-z][\s\S]*>/i.test(line)) {
            textArea.textContent = line.replaceAll(/#+/gm, m => randomString(m.length));
            typing = false;
            callback?.();
            if (line.includes("#")) {
                handleCompleteScrambledLine(line);
            }
            return;
        }
        let i = 0;
        function typeChar() {
            textArea.textContent = line.replaceAll(/#/gm, m => randomString(m.length)).slice(0, i);
            if (i <= line.length) {
                i++;
                setTimeout(typeChar, 18);
            } else {
                typing = false;
                if (lineFunnyBusiness !== null) callback?.();
                if (line.includes("#")) {
                    handleCompleteScrambledLine(line);
                }
            }
        }
        typeChar();
    }

    function handleCompleteScrambledLine(line) {
        textArea.textContent = line.replaceAll(/#+/gm, m => randomString(m.length));
        lineFunnyBusiness = setTimeout(() => handleCompleteScrambledLine(line), 18);
    }

    function cleanupAndEnd() {
        if (overlay && overlay.parentNode) overlay.remove();
        cutsceneActive = false;
        player.bh.bhPause = false
        cutsceneID = 0;
        cutsceneIndex = 0;
        cutsceneDialogue = null;
        cutsceneOptions = null;
        saveCutsceneState();
        if (typeof stopAudio === 'function' && opt.jukeboxID == "none") stopAudio();
        if (opt.onEnd) opt.onEnd();
    }

    function showNext() {
        if (typing) return;
        if (idx < dialogue.length) {
            cutsceneIndex = idx + 1;
            saveCutsceneState();
            let entry = dialogue[idx];
            if (typeof entry === 'object' && entry.overlayImage) {
                setOverlayImage(entry.overlayImage, entry.overlayImageOpacity);
            } else if (opt.overlayImage) {
                setOverlayImage(opt.overlayImage, opt.overlayImageOpacity);
            } else {
                setOverlayImage('', 1);
            }
            if (typeof entry === 'object') {
                if (entry.portrait) {
                    portrait.src = entry.portrait;
                    portrait.style.display = '';
                } else if (portrait) {
                    portrait.style.display = 'none';
                }
                typeLine(entry.text, null);
            } else {
                typeLine(entry, null);
            }
            idx++;
        } else {
            cleanupAndEnd();
        }
    }

    nextBtn.onclick = showNext;
    overlay.onclick = (e) => {
        if (e.target === overlay) showNext();
    };

    // Skip handlers
    skipBtn.onclick = () => {
        cleanupAndEnd();
    };
    // Expose global skip for console: window.skipCutscene()
    window.skipCutscene = function () {
        if (cutsceneActive) cleanupAndEnd();
    };

    // Start at correct index
    if (idx < dialogue.length) {
        let entry = dialogue[idx];
        if (typeof entry === 'object' && entry.overlayImage) {
            setOverlayImage(entry.overlayImage, entry.overlayImageOpacity);
        } else if (opt.overlayImage) {
            setOverlayImage(opt.overlayImage, opt.overlayImageOpacity);
        } else {
            setOverlayImage('', 1);
        }
        if (typeof entry === 'object') {
            if (entry.portrait) {
                portrait.src = entry.portrait;
                portrait.style.display = '';
            } else if (portrait) {
                portrait.style.display = 'none';
            }
            typeLine(entry.text, null);
        } else {
            typeLine(entry, null);
        }
        idx++;
    }
    if (!options.instantCutsceneText) showNext();
}

function showCinematicCutscene(dialogue, opt = {}) {
    // dialogue: [{ text: "...", image: "...", duration: 2000, style: { ... } }, ...]
    // opt: { background, overlayImage, onEnd, cutsceneID }
    let idx = (opt.resume && typeof opt.cutsceneIndex === 'number') ? opt.cutsceneIndex : 0;

    // Cinematic cutscene state
    window.cinematicCutsceneActive = true;
    if (typeof cutsceneActive !== 'undefined') cutsceneActive = true; 
    window.cinematicCutsceneID = (typeof opt.cutsceneID !== 'undefined')
        ? opt.cutsceneID
        : Date.now() + Math.floor(Math.random() * 1000000);
    window.cinematicCutsceneIndex = idx;
    window.cinematicCutsceneDialogue = dialogue;
    window.cinematicCutsceneOptions = opt;

    // Save cinematic cutscene state to localStorage
    function saveCinematicCutsceneState() {
        localStorage.setItem('cinematicCutsceneState', JSON.stringify({
            cinematicCutsceneActive: window.cinematicCutsceneActive,
            cinematicCutsceneID: window.cinematicCutsceneID,
            cinematicCutsceneIndex: window.cinematicCutsceneIndex,
            cinematicCutsceneDialogue: window.cinematicCutsceneDialogue,
            cinematicCutsceneOptions: window.cinematicCutsceneOptions
        }));
    }

    // Remove previous overlay if exists
    let overlay = document.getElementById('cinematic-cutscene-overlay');
    if (overlay) overlay.remove();

    overlay = document.createElement('div');
    overlay.id = 'cinematic-cutscene-overlay';
    Object.assign(overlay.style, {
        position: 'fixed',
        left: 0, top: 0, width: '100vw', height: '100vh',
        background: opt.background || 'rgba(0,0,0,1)',
        zIndex: 100000,
        pointerEvents: 'auto',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '20px' // Spacing between image and text if both are present
    });

    // Create container elements
    const slideImg = document.createElement('img');
    Object.assign(slideImg.style, {
        maxWidth: '80vw',
        maxHeight: '60vh',
        objectFit: 'contain',
        display: 'none',
        pointerEvents: 'none',
        userSelect: 'none'
    });
    overlay.appendChild(slideImg);

    const textArea = document.createElement('div');
    Object.assign(textArea.style, {
        width: '90vw',
        minHeight: '60px',
        color: '#fff',
        textAlign: 'center',
        fontFamily: 'monospace',
        fontSize: '3vw',
        fontWeight: 'bold',
        textShadow: '0 0 24px #000, 0 0 8px #222',
        pointerEvents: 'none',
        userSelect: 'none',
        whiteSpace: 'pre-line',
        display: 'none'
    });
    overlay.appendChild(textArea);

    document.body.appendChild(overlay);

    function showEntry(entry) {
        // --- 1. Handle Slide Image ---
        // Prioritize entry-specific image, fallback to global overlayImage if provided
        const imgSrc = entry.image || entry.overlayImage || opt.overlayImage;
        if (imgSrc) {
            slideImg.src = imgSrc;
            slideImg.style.display = 'block';
            
            // Handle opacity configurations
            let targetOpacity = 1;
            if (entry.overlayImageOpacity !== undefined) targetOpacity = entry.overlayImageOpacity;
            else if (entry.imageOpacity !== undefined) targetOpacity = entry.imageOpacity;
            else if (opt.overlayImageOpacity !== undefined) targetOpacity = opt.overlayImageOpacity;
            
            slideImg.style.opacity = targetOpacity;
        } else {
            slideImg.style.display = 'none';
        }

        // --- 2. Handle Slide Text ---
        if (entry.text) {
            textArea.innerHTML = entry.text;
            textArea.style.display = 'block';
            
            // Apply custom styles or reset to default
            if (entry.style) {
                Object.assign(textArea.style, entry.style);
            } else {
                Object.assign(textArea.style, {
                    fontSize: '3vw',
                    color: '#fff'
                });
            }
        } else {
            textArea.style.display = 'none';
        }
    }

    function nextEntry() {
        if (idx >= dialogue.length) {
            overlay.remove();
            window.cinematicCutsceneActive = false;
            if (typeof cutsceneActive !== 'undefined') cutsceneActive = false;
            window.cinematicCutsceneID = 0;
            window.cinematicCutsceneIndex = 0;
            window.cinematicCutsceneDialogue = null;
            window.cinematicCutsceneOptions = null;
            saveCinematicCutsceneState();
            if (typeof opt.onEnd === 'function') opt.onEnd();
            return;
        }
        let entry = dialogue[idx];
        showEntry(entry);
        window.cinematicCutsceneIndex = idx;
        saveCinematicCutsceneState();
        let duration = entry.duration !== undefined ? entry.duration : 2000;
        idx++;
        setTimeout(nextEntry, duration);
    }

    nextEntry();
}

// Restore cinematic cutscene if active (call this on page load)
(function restoreCinematicCutscene() {
    const state = localStorage.getItem('cinematicCutsceneState');
    if (state) {
        try {
            const obj = JSON.parse(state);
            if (obj.cinematicCutsceneActive && obj.cinematicCutsceneDialogue) {
                showCinematicCutscene(
                    obj.cinematicCutsceneDialogue,
                    Object.assign({}, obj.cinematicCutsceneOptions, {
                        resume: true,
                        cutsceneID: obj.cinematicCutsceneID,
                        cutsceneIndex: obj.cinematicCutsceneIndex
                    })
                );
            }
        } catch (e) {
            // Ignore restore errors
        }
    }
})();

// Example with custom background:
// showCutscene(cutsceneDialogue1, {
//     background: \"url('img/bg.png') center/cover\", // or any valid CSS background
//     portrait: \"resources/matos.png\"
// });

/*
showCutscene(cutsceneDialogue1, {
    background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)", // blue gradient
    portrait: "resources/matos.png"
});


showCutscene(cutsceneDialogue1, {
    background: "#000000", // blue gradient
    cutsceneID: 12345,
    portrait: "resources/matos.png"
});
*/