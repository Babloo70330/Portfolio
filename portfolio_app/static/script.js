
        // Mobile Navigation Toggle
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');
        
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
        
        // Form Submission
        const contactForm = document.querySelector('.contact-form');
        
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
        });
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Add scroll effect to header
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if(window.scrollY > 100) {
                header.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.boxShadow = 'none';
            }
        });
    

        // ===== Interactive Services Switcher =====
document.addEventListener("DOMContentLoaded", () => {
    const pills = document.querySelectorAll(".bk-service-pill");
    const titleEl = document.getElementById("bk-service-title");
    const descEl = document.getElementById("bk-service-desc");
    const pointsEl = document.getElementById("bk-service-points");

    if (!pills.length || !titleEl || !descEl || !pointsEl) return;

    pills.forEach(pill => {
        pill.addEventListener("click", () => {
            // Active class change
            pills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");

            // Get data attributes
            const title = pill.getAttribute("data-title") || "";
            const desc = pill.getAttribute("data-desc") || "";
            const points = (pill.getAttribute("data-points") || "").split(";");

            // Update detail content
            titleEl.textContent = title;
            descEl.textContent = desc;

            // Clear and rebuild bullet list
            pointsEl.innerHTML = "";
            points.forEach(pointText => {
                const trimmed = pointText.trim();
                if (!trimmed) return;
                const li = document.createElement("li");
                li.textContent = trimmed;
                pointsEl.appendChild(li);
            });
        });
    });
});

// ===== Duplicate items for seamless infinite carousel =====
document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector(".nb-cert-track");
    if (!track) return;

    // Duplicate content once (1x original + 1x copy = smooth loop with -50% translate)
    track.innerHTML += track.innerHTML;
});


 document.addEventListener("DOMContentLoaded", function () {
    const certTrack = document.querySelector(".cert-track");
    if (!certTrack) return;

    // duplicate cards once (original + copy)
    certTrack.innerHTML += certTrack.innerHTML;
});
 

 document.addEventListener("DOMContentLoaded", function () {
    const timeline = document.querySelector(".career-timeline");
    const heli = document.querySelector(".career-heli");

    if (!timeline || !heli) return;

    function updateHeliPosition() {
        const rect = timeline.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        const start = rect.top;
        const end = rect.bottom;
        const total = end - start;

        if (total <= 0) return;

        // viewport ke center ke hisaab se progress
        const centerY = viewportHeight / 2;
        let progress = (centerY - start) / total;

        // 0–1 range me clamp
        progress = Math.max(0, Math.min(1, progress));

        const maxTop = timeline.offsetHeight - heli.offsetHeight;
        heli.style.top = (maxTop * progress) + "px";
    }

    updateHeliPosition();
    window.addEventListener("scroll", updateHeliPosition);
    window.addEventListener("resize", updateHeliPosition);
});
 

// Open/Close chatbot
function toggleChatbot() {
    const bot = document.getElementById("chatbot");
    bot.style.display = bot.style.display === "flex" ? "none" : "flex";
    loadChatHistory();
}

// Quick reply buttons
function quickSend(text){
    document.getElementById("chatInput").value = text;
    sendMessage();
}

// Send message
function sendMessage() {
    const input = document.getElementById("chatInput");
    const msg = input.value.trim();
    if (!msg) return;

    addMessage(msg, "user");
    input.value = "";

    showTyping(true);

    setTimeout(() => {
        const reply = getSmartReply(msg.toLowerCase());
        addMessage(reply, "bot");
        showTyping(false);
    }, 800);
}

// Add message to chat
function addMessage(text, type){
    const body = document.getElementById("chatBody");
    const div = document.createElement("div");
    div.className = type === "user" ? "user-message" : "bot-message";
    div.innerText = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;

    saveChatHistory();
}

// Typing animation
function showTyping(show){
    document.getElementById("typingIndicator").style.display = show ? "block" : "none";
}

// Smart AI-like replies
function getSmartReply(msg){
    if(msg.includes("hire")) return "Amazing! You can hire me for frontend, backend or full-stack projects 🚀";
    if(msg.includes("resume")) return "You can download my resume in the Resume section 📄";
    if(msg.includes("project")) return "Tell me about your project idea. I can help you build it! 💡";
    if(msg.includes("price") || msg.includes("cost")) return "Prices depend on features. Share details and I'll estimate 😊";
    if(msg.includes("website") || msg.includes("web")) return "I create fast, modern and responsive websites using Django + JS ✨";
    if(msg.includes("hello") || msg.includes("hi")) return "Hello! 👋 How can I assist you today?";
    
    return "Thanks! I’ll respond shortly 😊";
}

// Save chat history
function saveChatHistory(){
    localStorage.setItem("chatHistory", document.getElementById("chatBody").innerHTML);
}

// Load chat history
function loadChatHistory(){
    const history = localStorage.getItem("chatHistory");
    if(history){
        document.getElementById("chatBody").innerHTML = history;
    }
}



  // Allow only letters in name
  document.querySelector('input[placeholder="Your Name"]')
    .addEventListener('input', function () {
      this.value = this.value.replace(/[^A-Za-z\s]/g, '');
    });

  // Allow only numbers in phone
  document.querySelector('input[placeholder="Phone Number"]')
    .addEventListener('input', function () {
      this.value = this.value.replace(/[^0-9]/g, '');
    });


    
