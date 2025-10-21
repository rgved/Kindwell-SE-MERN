document.addEventListener('DOMContentLoaded', () => {
    // Hardcoded data for NGOs (can be replaced with an API call later)
    const ngos = [
        {
            name: "Hope Foundation",
            location: "Mumbai, Maharashtra",
            interests: ["Child Education", "Healthcare", "Food Distribution"],
            description: "Dedicated to providing quality education and healthcare to underprivileged children.",
            id: "ngo-1"
        },
        {
            name: "Green Earth Alliance",
            location: "Mumbai, Maharashtra",
            interests: ["Environmental Protection", "Community Development"],
            description: "Working towards a sustainable future by planting trees and cleaning up local parks.",
            id: "ngo-2"
        },
        {
            name: "Elder Care Initiative",
            location: "Pune, Maharashtra",
            interests: ["Elderly Care", "Healthcare"],
            description: "Providing companionship and medical support to the elderly in our community.",
            id: "ngo-3"
        },
        {
            name: "Animal Welfare Warriors",
            location: "Mumbai, Maharashtra",
            interests: ["Animal Welfare", "Healthcare"],
            description: "Rescuing and rehabilitating stray animals, and promoting pet adoption.",
            id: "ngo-4"
        },
        {
            name: "The Literacy Project",
            location: "Nagpur, Maharashtra",
            interests: ["Adult Education", "Child Education"],
            description: "Offering free literacy classes for adults and running after-school programs for children.",
            id: "ngo-5"
        },
        {
            name: "Disaster Response Team",
            location: "Mumbai, Maharashtra",
            interests: ["Disaster Relief", "Food Distribution"],
            description: "A rapid response team providing essential supplies and support during natural disasters.",
            id: "ngo-6"
        },
        {
            name: "Tech for Good Foundation",
            location: "Pune, Maharashtra",
            interests: ["Tech for Good", "Adult Education"],
            description: "Empowering communities with digital literacy and technology skills.",
            id: "ngo-7"
        },
        {
            name: "Community Builders",
            location: "Nagpur, Maharashtra",
            interests: ["Community Development", "Housing Support"],
            description: "Building affordable housing and community centers for low-income families.",
            id: "ngo-8"
        },
        {
            name: "Art for Change",
            location: "Mumbai, Maharashtra",
            interests: ["Arts & Culture", "Child Education"],
            description: "Using art as a tool for social change and providing art education to disadvantaged youth.",
            id: "ngo-9"
        }
    ];

    const ngoListContainer = document.getElementById('ngoListContainer');

    // Function to render all NGOs
    function renderNgos() {
        ngoListContainer.innerHTML = ''; // Clear previous content

        ngos.forEach(ngo => {
            const ngoCard = document.createElement('div');
            ngoCard.className = 'ngo-card';

            const interestTagsHtml = ngo.interests.map(interest => 
                `<span class="interest-tag">${interest}</span>`
            ).join('');

            ngoCard.innerHTML = `
                <h3>${ngo.name}</h3>
                <p>${ngo.description}</p>
                <div class="ngo-card-details">
                    <p><i class="fas fa-map-marker-alt"></i> ${ngo.location}</p>
                    <div class="interests-list">${interestTagsHtml}</div>
                </div>
                <a href="ngo-profile.html?id=${ngo.id}" class="view-profile-btn">View Profile</a>
            `;
            ngoListContainer.appendChild(ngoCard);
        });
    }

    renderNgos();
});