// When form is submitted, redirect to confirmation.html with parameters
    document.getElementById("pizzaForm").addEventListener("submit", function(event) {
      event.preventDefault();

      const name = document.getElementById("name").value;
      const type = document.getElementById("type").value;
      const quantity = document.getElementById("quantity").value;
      const instructions = document.getElementById("instructions").value;

      // Get selected size
      const sizeRadio = document.querySelector('input[name="size"]:checked');
      const size = sizeRadio.value;
      const sizePrice = sizeRadio.getAttribute("data-price");

      // Get toppings
      const selectedToppings = Array.from(document.querySelectorAll('input[name="toppings"]:checked')).map(el => el.value);
      const toppingsPrices = Array.from(document.querySelectorAll('input[name="toppings"]:checked')).map(el => el.getAttribute("data-price"));

      // Build query string
      const params = new URLSearchParams({
        name, type, size, sizePrice, quantity, instructions
      });

      // Add toppings separately
      selectedToppings.forEach(t => params.append("toppings", t));
      toppingsPrices.forEach(p => params.append("toppingsPrice", p));

      // Redirect with parameters
      window.location.href = "confirmation.html?" + params.toString();
    });