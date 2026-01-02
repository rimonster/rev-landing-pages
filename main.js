document.addEventListener('DOMContentLoaded', () => {
    // Scroll Animations using Intersection Observer
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .glass-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // Storage Savings Calculator Logic (if present in HTML)
    const calcBtn = document.getElementById('calc-savings');
    const storageInput = document.getElementById('storage-amount');
    const storageResult = document.getElementById('savings-result');

    if (calcBtn && storageInput && storageResult) {
        calcBtn.addEventListener('click', () => {
            const gb = parseFloat(storageInput.value);
            if (isNaN(gb) || gb <= 0) {
                storageResult.innerHTML = "Please enter a valid amount.";
                return;
            }
            
            // Logic: 100GB Google One plan is approx $20/year. 2TB is $100/year.
            // Simplified: $1 per 10GB per year saved.
            const savings = (gb * 0.1).toFixed(2);
            storageResult.innerHTML = `You could save up to <strong>$${savings}/year</strong> by avoiding storage upgrades!`;
        });
    }
});
