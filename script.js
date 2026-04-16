// --- Core Engines ---
function vibratePhone(pattern) {
    if ("vibrate" in navigator) navigator.vibrate(pattern);
}

function fireBlossomBlast(colors = ['#ffc0cb', '#ff69b4', '#ff1493', '#ffffff', '#ffd700']) {
    var duration = 2 * 1000; var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };
    function randomInRange(min, max) { return Math.random() * (max - min) + min; }
    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        var particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, colors: colors, origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

// Magic Bouquet Interaction
function triggerMagicBouquet() {
    vibratePhone([30, 50, 30]);
    fireBlossomBlast(['#00ff00', '#ff00ff', '#00ffff', '#ffff00', '#ffffff']);
}

// Ripple Effect
document.querySelectorAll('.ripple-btn').forEach(button => {
    button.addEventListener('click', function (e) {
        const x = e.clientX - e.target.getBoundingClientRect().left; const y = e.clientY - e.target.getBoundingClientRect().top;
        const ripples = document.createElement('span'); ripples.style.left = `${x}px`; ripples.style.top = `${y}px`;
        ripples.classList.add('ripple'); this.appendChild(ripples); vibratePhone(50);
        setTimeout(() => { ripples.remove() }, 600);
    });
});

// App Launch Sequence
window.onload = function() {
    setTimeout(() => {
        document.getElementById('splashScreen').classList.add('fade-out');
        document.getElementById('screen1').classList.remove('hidden-screen'); document.getElementById('screen1').classList.add('active');
        fireBlossomBlast();
        setTimeout(() => { document.getElementById('hiText').classList.add('show'); }, 1500);
        setTimeout(() => { document.getElementById('heyBtn').classList.add('show'); }, 2500);
    }, 2500);
};

// Central Screen Navigation
function goToScreen(targetScreen, event) {
    const current = document.querySelector('.screen.active');
    const next = document.getElementById(`screen${targetScreen}`);
    
    current.classList.remove('active'); current.classList.add('hidden-screen');

    setTimeout(() => {
        next.classList.remove('hidden-screen'); next.classList.add('active');
        
        if(targetScreen === 4) {
            const dialogue = "Hum ek baar jeete hain, ek baar marte hain... aur yeh surprise bhi ek hi baar khulta hai. Kuch khaas laya hoon tumhare liye... Dekhna chahogi?";
            setTimeout(() => {
                typeWriterEffect(dialogue, "cinematicText", () => {
                    document.getElementById('cinemaNextBtn').classList.remove('hidden-btn');
                    setTimeout(() => { document.getElementById('cinemaNextBtn').classList.add('show'); }, 100);
                });
            }, 500);
        }
        if(targetScreen === 7) {
            initScratchCard();
        }
    }, 600);
}

// --- Screen Specific Logics ---

// Screen 2: Music Player Action
function playMainMusic(e) {
    const bgMusic = document.getElementById('bgMusic');
    bgMusic.play();
    vibratePhone([20, 20, 20]);
    e.target.innerHTML = "Playing... 🎵";
    e.target.style.pointerEvents = "none"; 

    setTimeout(() => {
        document.getElementById('audioNextBtn').classList.remove('hidden-btn');
        setTimeout(() => { document.getElementById('audioNextBtn').classList.add('show'); }, 100);
    }, 1500);
}

// Screen 3: Password / Date Quiz Logic
function checkQuiz(event) {
    // We convert everything to lowercase and remove extra spaces to make it foolproof
    const input = document.getElementById('quizInput').value.toLowerCase().trim();
    const popup = document.getElementById('quizPopup');
    const emoji = document.getElementById('popupEmoji');
    const msg = document.getElementById('popupMessage');
    const submitBtn = document.getElementById('submitQuizBtn');
    const nextBtn = document.getElementById('quizNextBtn');
    const inputBox = document.getElementById('quizInput');

    // Make sure popup container is active
    popup.classList.remove('hidden-popup');

    // Check for the correct answer
    if(input === "10 november" || input === "10 nov" || input === "10th november" || input === "10 nov 2004") {
        
        // CORRECT ANSWER SCENARIO
        vibratePhone([50, 100, 50]);
        fireBlossomBlast();
        
        emoji.innerText = "🎉";
        msg.innerText = "Wow!! Correct Answer, chalo aage chalte h";
        popup.style.borderLeft = "6px solid #2ed573"; // Green border for success
        
        // Show the popup animation
        setTimeout(() => popup.classList.add('show-popup'), 10);

        // Lock the input box so she can't type anymore
        inputBox.disabled = true;
        
        // Hide the submit button
        submitBtn.style.opacity = 0;
        setTimeout(() => {
            submitBtn.classList.add('hidden-btn');
            submitBtn.classList.remove('show');
            
            // Show the NEXT button
            nextBtn.classList.remove('hidden-btn');
            setTimeout(() => nextBtn.classList.add('show'), 50);
        }, 500);

    } else {
        
        // INCORRECT ANSWER SCENARIO (The Loop)
        vibratePhone([200]); // Long buzz for wrong answer
        
        emoji.innerText = "🤦‍♂️";
        msg.innerText = "Arreh yarrr, glt ho gya, Lets try again!";
        popup.style.borderLeft = "6px solid #ff4757"; // Red border for error
        
        // Show the popup animation
        setTimeout(() => popup.classList.add('show-popup'), 10);

        // Empty the input box so she can immediately type again
        inputBox.value = "";

        // Hide the popup after 3 seconds so the loop can continue naturally
        setTimeout(() => {
            popup.classList.remove('show-popup');
            setTimeout(() => popup.classList.add('hidden-popup'), 400); // Wait for fade out animation
        }, 3000);
    }
}

// Typewriter Engine
function typeWriterEffect(text, elementId, callback) {
    const element = document.getElementById(elementId);
    element.innerHTML = '<span id="twText"></span><span class="typewriter-cursor"></span>';
    const twText = document.getElementById('twText'); let i = 0;
    function type() {
        if (i < text.length) {
            twText.innerHTML += text.charAt(i); vibratePhone(10); i++;
            setTimeout(type, 80); 
        } else if(callback) callback();
    }
    type();
}

// Screen 6: Heart Charging Logic
let chargeCount = 0;
function tapHeart(e) {
    if(chargeCount >= 10) return;
    chargeCount++; vibratePhone([40]);
    
    const heart = document.getElementById('chargingHeart');
    heart.style.transform = `scale(${1 + (chargeCount * 0.1)})`;
    setTimeout(() => { heart.style.transform = `scale(${1 + ((chargeCount-1) * 0.1)})`; }, 100);
    
    document.getElementById('progressBar').style.width = `${chargeCount * 10}%`;
    
    if(chargeCount === 10) {
        vibratePhone([100, 50, 100, 50, 500]);
        fireBlossomBlast();
        setTimeout(() => { goToScreen(7, e); }, 1000);
    }
}

// Screen 7: Final Scratch Card
let finalBlastFired = false;
function initScratchCard() {
    const canvas = document.getElementById('scratchCanvas'); const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight;
    
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, "#e0e0e0"); gradient.addColorStop(0.5, "#ffffff"); gradient.addColorStop(1, "#a8a8a8");
    ctx.fillStyle = gradient; ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    for(let i=0; i<150; i++) { ctx.beginPath(); ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 3, 0, Math.PI * 2); ctx.fill(); }

    ctx.font = '900 35px "Segoe UI"'; ctx.fillStyle = '#ff4757'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('SURPRISE 🎉', canvas.width / 2, canvas.height / 2 - 20);
    ctx.font = 'bold 18px "Segoe UI"'; ctx.fillStyle = '#444'; ctx.fillText('Scratch Me!', canvas.width / 2, (canvas.height / 2) + 30);

    let isDrawing = false; let scratchTimer;

    function getMousePos(e) {
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX; const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return { x: clientX - rect.left, y: clientY - rect.top };
    }

    function startDrawing(e) { isDrawing = true; scratch(e); }
    function stopDrawing() { isDrawing = false; checkScratchProgress(); clearTimeout(scratchTimer); }

    function scratch(e) {
        if (!isDrawing) return; if (e.cancelable) e.preventDefault(); 
        if(!scratchTimer) { vibratePhone([15, 50, 15]); scratchTimer = setTimeout(() => { scratchTimer = null; }, 100); }

        const pos = getMousePos(e); ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath(); ctx.arc(pos.x, pos.y, 40, 0, Math.PI * 2); ctx.fill();
    }

    canvas.addEventListener('mousedown', startDrawing); canvas.addEventListener('mousemove', scratch);
    canvas.addEventListener('mouseup', stopDrawing); canvas.addEventListener('mouseleave', stopDrawing);
    canvas.addEventListener('touchstart', startDrawing, { passive: false }); canvas.addEventListener('touchmove', scratch, { passive: false });
    canvas.addEventListener('touchend', stopDrawing);

    function checkScratchProgress() {
        if (finalBlastFired) return;
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let clearPixels = 0; const totalPixels = pixels.length / 4; 
        for (let i = 3; i < pixels.length; i += 4) { if (pixels[i] === 0) clearPixels++; }

        if ((clearPixels / totalPixels) * 100 > 45) {
            ctx.clearRect(0, 0, canvas.width, canvas.height); canvas.style.pointerEvents = 'none'; 
            fireBlossomBlast(); vibratePhone([100, 50, 100, 50, 800]); finalBlastFired = true;
        }
    }
}