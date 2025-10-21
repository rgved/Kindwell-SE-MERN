document.addEventListener('DOMContentLoaded', async () => {
    // ===== Get NGO ID from URL =====
    const params = new URLSearchParams(window.location.search);
    const ngoId = params.get('id');

    if (!ngoId) {
        alert('NGO ID not found in URL');
        return;
    }

    try {
        const response = await fetch(`/api/ngos/${ngoId}`);
        if (!response.ok) throw new Error('NGO not found');

        const ngo = await response.json();

        // Populate profile info
        document.getElementById('ngo-name').textContent = ngo.name;
        document.getElementById('mission').textContent = ngo.mission;
        document.getElementById('location').textContent = ngo.location;
        document.getElementById('email').textContent = ngo.email;
        document.getElementById('phone').textContent = ngo.phone;
        document.getElementById('regId').textContent = ngo.regId;
        document.getElementById('contactPerson').textContent = ngo.contactPerson || 'N/A';
        document.getElementById('ngo-about').textContent = ngo.aboutus || 'No description available.';

        // NGO Logo
        const logoEl = document.getElementById('ngo-logo');
        if (ngo.logo) {
            logoEl.src = `/uploads/${ngo.logo}`;  // assuming multer saves in /uploads
        } else {
            logoEl.src = 'Image/kindwell_Logo.png'; // fallback
        }

        // Services
        const servicesContainer = document.getElementById('services');
        servicesContainer.innerHTML = '';
        if (ngo.services && ngo.services.length > 0) {
            ngo.services.forEach(service => {
                const span = document.createElement('span');
                span.className = 'tag';
                span.textContent = service;
                servicesContainer.appendChild(span);
            });
        } else {
            servicesContainer.textContent = 'No services listed.';
        }

        // Photos
        const photosContainer = document.getElementById('ngo-photos');
        photosContainer.innerHTML = '';
        if (ngo.photos && ngo.photos.length > 0) {
            ngo.photos.forEach(photoUrl => {
                const img = document.createElement('img');
                img.src = photoUrl;
                img.alt = ngo.name;
                img.classList.add('animated-photo');
                photosContainer.appendChild(img);
            });
        } else {
            photosContainer.textContent = 'No photos available.';
        }

    } catch (err) {
        console.error('Error loading NGO profile:', err);
        alert('Unable to load NGO profile.');
    }

    // ===== Contact Form Handler =====
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const formData = {
                name: document.getElementById('contact-name').value.trim(),
                email: document.getElementById('contact-email').value.trim(),
                message: document.getElementById('contact-message').value.trim(),
                ngoId // attach NGO id so backend knows who it’s for
            };

            try {
                const response = await fetch('/api/contact-message', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                const data = await response.json();
                alert(data.message || 'Message sent!');
                contactForm.reset();
            } catch (err) {
                console.error(err);
                alert('Failed to send message.');
            }
        });
    }

    // ===== Donate buttons (optional placeholders) =====
    const donateNowBtn = document.querySelector('.donate-now-btn');
    donateNowBtn?.addEventListener('click', () => {
        document.querySelector('.profile-main').scrollIntoView({ behavior: 'smooth' });
    });

    const donateBtn = document.querySelector('.donate-btn');
    donateBtn?.addEventListener('click', () => {
        alert('Thank you for your interest in donating!');
    });
});
