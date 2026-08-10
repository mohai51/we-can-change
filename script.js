// Simple Active State / Content Slider Logic for Chairman and Members

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Chairman Section Mock Data / Trigger Logic
    const chairPrev = document.getElementById('chair-prev');
    const chairNext = document.getElementById('chair-next');
    
    // Tumi jodi eka-dhik chairman ba data add korte chao ekhane dynamic korte parbe
    chairNext.addEventListener('click', () => {
        alert('Chairman Slide Event Triggered (Next)');
    });
    
    chairPrev.addEventListener('click', () => {
        alert('Chairman Slide Event Triggered (Previous)');
    });


    // 2. Member Testimonials Slider Trigger
    const memberPrev = document.getElementById('member-prev');
    const memberNext = document.getElementById('member-next');

    memberNext.addEventListener('click', () => {
        alert('Member Testimonial Slide Event Triggered (Next)');
    });

    memberPrev.addEventListener('click', () => {
        alert('Member Testimonial Slide Event Triggered (Previous)');
    });

    const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

// ৩ সেকেন্ড (৩০০০ মিলিসেকেন্ড) পর পর স্লাইড চেঞ্জ হবে
setInterval(nextSlide, 3000);
    
});