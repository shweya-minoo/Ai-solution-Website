//Function to Submit Form Data
// async function submitForm(data) {
//   try {
//     const response = await fetch('http://localhost:5000/api/contact', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(data),
//     });

//     if (response.ok) {
//       const result = await response.json();
//       console.log(result.message);
//       return true;
//     } else {
//       console.error('Failed to submit form.');
//       return false;
//     }
//   } catch (error) {
//     console.error('Error:', error);
//     return false;
//   }
// }

// Function to Validate Form Data
// Function to Validate Form Data
function validateForm(formData) {
  const errors = [];
  if (!formData.name) errors.push('Name is required.');
  if (!formData.email) errors.push('Email is required.');
  if (!formData.phone) errors.push('Phone is required.');
  if (!formData.country) errors.push('Country is required.');
  if (!formData.jobDescription) errors.push('Job Description is required.');
  return errors;
}

// Function to Submit Form Data
document.getElementById('contact-form').addEventListener('submit', async function (e) {
  e.preventDefault();

  // Collect Form Data
  const services = Array.from(document.querySelectorAll('input[name="service[]"]:checked')).map(checkbox => checkbox.value);
  const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      company: document.getElementById('company').value,
      country: document.getElementById('country').value,
      jobTitle: document.getElementById('job-title').value,
      jobDescription: document.getElementById('job-description').value,
  };

  // Validate Form Data
  try {
    // Submit Form Data to Backend
    const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
    });

    if (response.ok) {
        // Display a "Thank You" message
        const thankYouMessage = document.createElement('div');
        thankYouMessage.className = 'thank-you-message';
        thankYouMessage.textContent = 'Thank you for contacting us! We will get back to you soon.';
        document.body.appendChild(thankYouMessage);

        // Hide the message after 5 seconds
        setTimeout(() => {
            thankYouMessage.remove();
        }, 5000);

        // Reset the form
        this.reset();
    } else {
        alert('Failed to submit the form. Please try again.');
    }
} catch (error) {
    console.error('Error:', error);
    alert('Something went wrong. Please try again later.');
}
});

