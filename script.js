// Get Started button functionality

const startButton = document.querySelector("#home button");

startButton.addEventListener("click", function() {
    document.querySelector("#about").scrollIntoView({
        behavior: "smooth"
    });
});

// Skills registration form

const opportunities = document.querySelector("#opportunities");

const form = document.createElement("form");

form.innerHTML = `
    <h2>Register Your Skills</h2>

    <input type="text" id="name" placeholder="Your Full Name" required>

    <input type="text" id="skill" placeholder="Your Professional Skills" required>

    <input type="email" id="email" placeholder="Your Email Address" required>

    <button type="submit">Submit Profile</button>
`;

opportunities.appendChild(form);

// Handle registration

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.querySelector("#name").value;
    const skill = document.querySelector("#skill").value;
    const email = document.querySelector("#email").value;

    const profile = {
        name: name,
        skill: skill,
        email: email
    };

// Save profile in browser storage
let profiles = JSON.parse(localStorage.getItem("talentProfiles")) || [];

profiles.push(profile);

localStorage.setItem("talentProfiles", JSON.stringify(profiles));

// Display success message
alert("Congratulations " + name + "! Your profile has been saved successfully.");

// Clear form
form.reset();

console.log("All Registered Profiles:", profiles);


});