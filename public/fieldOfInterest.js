document.addEventListener('DOMContentLoaded', () => {
    const interestsGrid = document.getElementById('interestsGrid');
    const findNgosBtn = document.getElementById('findNgosBtn');
    const deselectAllBtn = document.getElementById('deselectAllBtn');

    if (interestsGrid) {
        interestsGrid.addEventListener('click', (event) => {
            const interestItem = event.target.closest('.interest-item');
            if (interestItem) {
                // Toggles the 'selected' class on the clicked item.
                // This is the key for selecting and deselecting on a second click.
                interestItem.classList.toggle('selected');
            }
        });
    }

    if (findNgosBtn) {
        findNgosBtn.addEventListener('click', () => {
            const selectedInterests = [];
            const selectedItems = document.querySelectorAll('.interest-item.selected');
            
            selectedItems.forEach(item => {
                const interest = item.getAttribute('data-interest');
                if (interest) {
                    selectedInterests.push(interest);
                }
            });

            if (selectedInterests.length > 0) {
                alert(`You selected the following interests: ${selectedInterests.join(', ')}. Now we can show you NGOs related to these interests!`);
                console.log('User Interests:', selectedInterests);
                // In a real application, you would use this data to filter and display relevant NGOs.
            } else {
                alert('Please select at least one interest to proceed.');
            }
        });
    }

    if (deselectAllBtn) {
        deselectAllBtn.addEventListener('click', () => {
            const selectedItems = document.querySelectorAll('.interest-item.selected');
            selectedItems.forEach(item => {
                item.classList.remove('selected');
            });
            alert('All selections have been cleared.');
        });
    }
});