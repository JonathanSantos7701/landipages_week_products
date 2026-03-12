// ========================================
// LAUNCH ELITE - Landing Page Scripts
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize Lucide icons
    lucide.createIcons();
    
    // Initialize countdown
    initCountdown();
    
    // Initialize form
    initForm();
});

// ========== Countdown Timer ==========
function initCountdown() {
    // Event date: March 18, 2026 at 20:00 (Brazilian time)
    const eventDate = new Date('2026-03-18T20:00:00-03:00').getTime();
    
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = eventDate - now;
        
        if (distance < 0) {
            // Event has started
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }
    
    // Update immediately and then every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ========== Form Handling ==========
function initForm() {
    const form = document.getElementById('vip-form');
    const nameInput = document.getElementById('name');
    const whatsappInput = document.getElementById('whatsapp');
    const nameError = document.getElementById('name-error');
    const whatsappError = document.getElementById('whatsapp-error');
    
    // WhatsApp number to redirect (format: country code + number without spaces/dashes)
    const whatsappNumber = '5511951358956';
    
    // Format WhatsApp input as user types
    whatsappInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 11) {
            value = value.slice(0, 11);
        }
        
        // Format: (XX) XXXXX-XXXX
        if (value.length > 0) {
            if (value.length <= 2) {
                value = '(' + value;
            } else if (value.length <= 7) {
                value = '(' + value.slice(0, 2) + ') ' + value.slice(2);
            } else {
                value = '(' + value.slice(0, 2) + ') ' + value.slice(2, 7) + '-' + value.slice(7);
            }
        }
        
        e.target.value = value;
    });
    
    // Clear errors on input
    nameInput.addEventListener('input', function() {
        nameInput.classList.remove('error');
        nameError.textContent = '';
    });
    
    whatsappInput.addEventListener('input', function() {
        whatsappInput.classList.remove('error');
        whatsappError.textContent = '';
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Validate name
        const name = nameInput.value.trim();
        if (name.length < 3) {
            nameInput.classList.add('error');
            nameError.textContent = 'Por favor, digite seu nome completo.';
            isValid = false;
        }
        
        // Validate WhatsApp
        const whatsapp = whatsappInput.value.replace(/\D/g, '');
        if (whatsapp.length < 10 || whatsapp.length > 11) {
            whatsappInput.classList.add('error');
            whatsappError.textContent = 'Digite um número de WhatsApp válido.';
            isValid = false;
        }
        
        if (!isValid) return;
        
        // Build WhatsApp message
        const message = encodeURIComponent(`Quero participar da Product Week e saber mais sobre o MBA`);
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
        
        // Redirect to WhatsApp
        window.open(whatsappUrl, '_blank');
    });
}

// ========== Smooth Scroll Enhancement ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});