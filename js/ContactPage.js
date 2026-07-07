document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('global-loader');

    //contact us
    const contactForm = document.querySelector('.contact-section form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault(); 

            const name = document.getElementById('Name').value.trim();
            const email = document.getElementById('Email-address').value.trim();
            const subject = document.getElementById('Subject').value.trim();
            const enquiry = document.getElementById('ENQUIRY').value;
            const message = document.getElementById('Message').value.trim();

            if (!name || !email || !subject || !message) {
                alert('please fill in all required fields.');
                return;
            }

            if (loader) loader.classList.remove('hidden');

            try {
                const response = await fetch('https://foodieland-oq9b.onrender.com/api/contact/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: name,
                        email: email,
                        subject: subject,
                        enquiryType: enquiry,
                        message: message
                    })
                });

                if (!response.ok) throw new Error('Error sending message');

                alert('Your message has been sent successfully!');
                contactForm.reset(); 

            } catch (error) {
                console.error("Contact Error:", error);
                alert('An error occurred while sending your message. Please try again.');
            } finally {
                if (loader) loader.classList.add('hidden');
            }
        });
    }

    //email
    const newsletterForm = document.querySelector('.comment form');
    const emailInput = document.getElementById('email-input');

    if (newsletterForm && emailInput) {
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault(); 
            
            const emailValue = emailInput.value.trim();
            
            if (!emailValue) {
                alert('Please enter your email address.');
                return;
            }

            if (loader) loader.classList.remove('hidden');

            try {
                const response = await fetch('https://foodieland-oq9b.onrender.com/api/subscribe/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: emailValue }) 
                });

                if (!response.ok) throw new Error('Error subscribing to newsletter');

                alert('Your email has been successfully subscribed to the newsletter!');
                emailInput.value = ''; 

            } catch (error) {
                console.error("Subscribe Error:", error);
                alert('An error occurred while subscribing to the newsletter. Please try again.');
            } finally {
                if (loader) loader.classList.add('hidden');
            }
        });
    }
}); 