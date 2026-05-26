// ==================== TASK 4: COLOR CHANGER ====================
const button = document.getElementById('colorBtn');
const body = document.body;
const colors = ['#f8f9fa', '#e2e6ea', '#d1ecf1', '#d4edda', '#fff3cd'];
let colorIndex = 0;

button.addEventListener('click', function() {
    colorIndex = (colorIndex + 1) % colors.length;
    body.style.backgroundColor = colors[colorIndex];
    body.classList.remove('bg-light'); // Bootstrap standard background clear karne ke liye
});


// ==================== TASK 5: API INTEGRATION ====================
fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(response => response.json())
    .then(data => {
        document.getElementById('api-loading').style.display = 'none';
        document.getElementById('api-content').style.display = 'block';
        
        document.getElementById('api-title').innerText = data.title;
        document.getElementById('api-body').innerText = data.body;
    })
    .catch(error => {
        document.getElementById('api-loading').innerText = "Failed to load live data.";
        console.error('Error fetching API:', error);
    });


// ==================== TASK 6: FORM VALIDATION ====================
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const successMsg = document.getElementById('successMsg');
    
    let isValid = true;
    
    // Name Verify
    if (nameInput.value.trim() === "") {
        nameError.innerText = "Please enter your full name.";
        isValid = false;
    } else {
        nameError.innerText = "";
    }
    
    // Email Verify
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
    
    // Final Status Check
    if (isValid) {
        successMsg.style.display = "block";
        nameInput.value = "";
        emailInput.value = "";
    } else {
        successMsg.style.display = "none";
    }
});