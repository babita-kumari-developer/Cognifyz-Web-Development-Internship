// ==================== TASK 4: BACKGROUND COLOR CHANGER ====================
const button = document.getElementById('colorBtn');
const body = document.body;
const colors = ['#f4f7f6', '#d4edda', '#d1ecf1', '#fff3cd', '#f8d7da'];
let colorIndex = 0;

button.addEventListener('click', function() {
    colorIndex = (colorIndex + 1) % colors.length;
    body.style.backgroundColor = colors[colorIndex];
});


// ==================== TASK 5: API INTEGRATION ====================
// Live fetch post from JSONPlaceholder API
fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(response => response.json())
    .then(data => {
        document.getElementById('api-loading').style.display = 'none';
        document.getElementById('api-content').style.display = 'block';
        
        // Title aur Body text ko live update kiya
        document.getElementById('api-title').innerText = data.title;
        document.getElementById('api-body').innerText = data.body;
    })
    .catch(error => {
        document.getElementById('api-loading').innerText = "Failed to load live data.";
        console.error('Error fetching API:', error);
    });


// ==================== TASK 6: FORM VALIDATION ====================
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Default submission roka
    
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const successMsg = document.getElementById('successMsg');
    
    let isValid = true;
    
    // 1. Name Validation
    if (nameInput.value.trim() === "") {
        nameError.innerText = "Please enter your full name.";
        isValid = false;
    } else {
        nameError.innerText = "";
    }
    
    // 2. Email Validation (Regex Pattern)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === "") {
        emailError.innerText = "Please enter your email address.";
        isValid = false;
    } else if (!emailPattern.test(emailInput.value.trim())) {
        emailError.innerText = "Please enter a valid email address.";
        isValid = false;
    } else {
        emailError.innerText = "";
    }
    
    // Success State Check
    if (isValid) {
        successMsg.style.display = "block";
        nameInput.value = ""; // Input clear kiya
        emailInput.value = ""; // Input clear kiya
    } else {
        successMsg.style.display = "none";
    }
});