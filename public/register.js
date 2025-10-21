document.addEventListener('DOMContentLoaded', () => {
    const registrationForm = document.getElementById('registrationForm');
    const inputFields = registrationForm.querySelectorAll('.input-group input');

    // Add this function to handle the redirection
    function redirectToInterests() {
        window.location.href = "fieldOfInterest.html";
    }

    // This is the core logic that handles validation and redirection
    registrationForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent default form submission

        let isValid = true;
        const name = document.getElementById('name');
        const work = document.getElementById('work');
        const age = document.getElementById('age');
        const residence = document.getElementById('residence');

        // Basic form validation checks
        if (name.value.trim() === '') {
            alert('Please enter your Name.');
            name.focus();
            isValid = false;
        } else if (work.value.trim() === '') {
            alert('Please enter your Profession/Work.');
            work.focus();
            isValid = false;
        } else if (age.value.trim() === '' || parseInt(age.value) < 18 || parseInt(age.value) > 99) {
            alert('Please enter a valid Age (between 18 and 99).');
            age.focus();
            isValid = false;
        } else if (residence.value.trim() === '') {
            alert('Please enter your Place of Residence.');
            residence.focus();
            isValid = false;
        }

        if (isValid) {
            // If validation is successful, redirect the user
            alert('Registration Successful! Thank you for joining Kindwell.');
            
            // Call the function to redirect to the next page
            redirectToInterests();
        }
    });

    // You can keep this for the hover effect, but it's not strictly necessary for functionality
    const submitButton = document.querySelector('.submit-btn');
    submitButton.addEventListener('mouseover', () => {
        // ...
    });

    // Code to handle label animation on page load for autofilled fields
    inputFields.forEach(input => {
        input.addEventListener('input', () => {
            if (input.value.trim() !== '') {
                input.classList.add('has-value');
            } else {
                input.classList.remove('has-value');
            }
        });
        // Initial check for autofilled values on load
        if (input.value.trim() !== '') {
            input.classList.add('has-value');
        }
    });
});