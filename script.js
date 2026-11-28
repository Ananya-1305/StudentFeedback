let stars = document.querySelectorAll(".star");
let ratingText = document.getElementById("ratingText");
let form = document.getElementById("feedbackForm");
let successMessage = document.getElementById("successMessage");

let rating = 0;

let ratingNames = ["Poor", "Fair", "Good", "Very Good", "Excellent"];

// Star rating
stars.forEach(function(star) {

    star.addEventListener("click", function() {

        rating = star.dataset.value;

        stars.forEach(function(s) {
            s.classList.remove("active");
        });

        for (let i = 0; i < rating; i++) {
            stars[i].classList.add("active");
        }

        ratingText.textContent = ratingNames[rating - 1];

    });

});

// Form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (rating == 0) {
        alert("Please select a rating!");
        return;
    }

    let name = document.getElementById("firstName").value;
    let lastName = document.getElementById("lastName").value;

    form.style.display = "none";

    successMessage.style.display = "block";

    successMessage.innerHTML = `
        <h2>Thank You, ${name} ${lastName}!</h2>
        <p>Your feedback has been submitted successfully.</p>
        <p>Rating: ${ratingNames[rating - 1]}</p>
    `;

});