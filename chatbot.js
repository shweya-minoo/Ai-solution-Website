// Toggle Chatbox Visibility
function toggleChatbox() {
    const chatbox = document.getElementById('chatbox');
    chatbox.style.display = chatbox.style.display === 'block' ? 'none' : 'block';

    // Display initial message when chatbox is opened
    if (chatbox.style.display === 'block') {
        displayBotMessage("How can I help you?", [
            { text: "Tell me about your services", value: "services" },
            { text: "Contact support", value: "support" },
            { text: "Visit our blog", value: "blog" }
        ]);
    }
}

// Display Bot Message with Buttons
function displayBotMessage(message, buttons = []) {
    const chatboxBody = document.getElementById('chatbox-body');

    // Clear previous messages (optional)
    // chatboxBody.innerHTML = '';

    // Display Bot Message
    const botMessage = document.createElement('div');
    botMessage.className = 'message bot';
    botMessage.textContent = message;
    chatboxBody.appendChild(botMessage);

    // Display Buttons (if any)
    if (buttons.length > 0) {
        const buttonContainer = document.createElement('div');
        buttonContainer.className = 'button-container';

        buttons.forEach(button => {
            const buttonElement = document.createElement('button');
            buttonElement.textContent = button.text;
            buttonElement.onclick = () => handleButtonClick(button.value);
            buttonContainer.appendChild(buttonElement);
        });

        chatboxBody.appendChild(buttonContainer);
    }

    // Scroll to Bottom
    chatboxBody.scrollTop = chatboxBody.scrollHeight;
}

// Handle Button Click
function handleButtonClick(value) {
    const chatboxBody = document.getElementById('chatbox-body');

    // Display User's Selection
    const userMessage = document.createElement('div');
    userMessage.className = 'message user';
    userMessage.textContent = `You selected: ${value}`;
    chatboxBody.appendChild(userMessage);

    // Bot's Response Based on Selection
    let botResponse = '';
    switch (value) {
        case 'services':
            botResponse = "We offer AI-driven solutions for businesses, including chatbots, data analysis, and automation.";
            break;
        case 'support':
            botResponse = "Please visit our Contact Us page or email us at support@aisolutions.com.";
            break;
        case 'blog':
            botResponse = "Check out our latest blog posts at https://aisolutions.com/blog.";
            break;
        default:
            botResponse = "I'm sorry, I didn't understand that. How can I assist you?";
    }

    // Display Bot's Response
    displayBotMessage(botResponse);
}

// Send Message (for manual input)
async function sendMessage() {
    const userInput = document.getElementById('user-input');
    const chatboxBody = document.getElementById('chatbox-body');

    if (userInput.value.trim() === '') return;

    // Display User Message
    const userMessage = document.createElement('div');
    userMessage.className = 'message user';
    userMessage.textContent = userInput.value;
    chatboxBody.appendChild(userMessage);

    // Clear Input
    const message = userInput.value;
    userInput.value = '';

    // Call Backend API
    try {
        const response = await fetch('http://localhost:5000/api/chat', { // Ensure the correct port and endpoint
            method: 'POST',
            headers: {
                'Content-Type': 'application/json', // Ensure this header is set
            },
            body: JSON.stringify({ message }), // Ensure the request body is correctly formatted
        });

        const data = await response.json();
        const botResponse = data.response; // Ensure the correct field is accessed

        // Display Bot's Response
        displayBotMessage(botResponse);
    } catch (error) {
        console.error('Error:', error);
        displayBotMessage("Sorry, I couldn't process your request. Please try again.");
    }

    // Scroll to Bottom
    chatboxBody.scrollTop = chatboxBody.scrollHeight;
}
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) { // Adjust the scroll threshold as needed
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});