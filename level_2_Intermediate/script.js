// Task 4: Button aur Body element ko select kiya
const button = document.getElementById('colorBtn');
const body = document.body;

// List of colors jo click karne par badlenge
const colors = ['#f4f7f6', '#d4edda', '#d1ecf1', '#fff3cd', '#f8d7da'];
let colorIndex = 0;

// Button click event listener joda
button.addEventListener('click', function() {
    // Agla color index select karein
    colorIndex = (colorIndex + 1) % colors.length;
    
    // Body ka background color badlein
    body.style.backgroundColor = colors[colorIndex];
});