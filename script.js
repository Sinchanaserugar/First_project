document.getElementById('workshopForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const workshop = document.getElementById('workshop').value;
    const payment = document.getElementById('payment').value;
    const terms = document.getElementById('terms').checked;

    // Basic validation
    if (!fullName || !email || !phone || !workshop || !payment || !terms) {
        alert('Please fill in all fields and agree to the terms and conditions.');
        return;
    }

    // Successful submission
    alert(`Thank you, ${fullName}! You have successfully registered for the ${workshop}. We will contact you via email: ${email} for further details.`);

    // Reset form
    document.getElementById('workshopForm').reset();
});
