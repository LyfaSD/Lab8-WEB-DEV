
const form = document.getElementById("userForm");

    form.addEventListener("submit", function (event) {
      
      event.preventDefault();

      
      const name = document.getElementById("fullname").value.trim();
      const email = document.getElementById("email").value.trim();
      const age = parseInt(document.getElementById("age").value.trim());
      const bio = document.getElementById("bio").value.trim();
      const newsletter = document.getElementById("newsletter").checked;

      
      const nameError = document.getElementById("nameError");
      const emailError = document.getElementById("emailError");
      const ageError = document.getElementById("ageError");

      
      nameError.textContent = "";
      emailError.textContent = "";
      ageError.textContent = "";

      
      let valid = true;

      if (name.length < 3) {
        nameError.textContent = "Full Name must be at least 3 characters.";
        valid = false;
      }

      if (email === "") {
        emailError.textContent = "Email is required.";
        valid = false;
      }

      if (isNaN(age) || age < 13 || age > 120) {
        ageError.textContent = "Age must be between 13 and 120.";
        valid = false;
      }

      if (!valid) return;

      const resultDiv = document.getElementById("result");
      resultDiv.style.display = "block";
      resultDiv.innerHTML = `
        <h3>Profile Created Successfully!</h3>
        <p><strong>Full Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Bio:</strong> ${bio || "No bio provided"}</p>
        <p><strong>Newsletter:</strong> ${newsletter ? "Subscribed" : "Not Subscribed"}</p>
      `;

      form.reset();
    });