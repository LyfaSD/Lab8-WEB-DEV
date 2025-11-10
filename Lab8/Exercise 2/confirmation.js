const params = new URLSearchParams(window.location.search);

    // Extract data
    const name = params.get("name");
    const type = params.get("type");
    const size = params.get("size");
    const sizePrice = parseFloat(params.get("sizePrice"));
    const quantity = parseInt(params.get("quantity"));
    const instructions = params.get("instructions") || "None";

    const toppings = params.getAll("toppings");
    const toppingsPrices = params.getAll("toppingsPrice").map(parseFloat);

    // Calculate base price
    const basePrice = sizePrice * quantity;

    // Calculate toppings total
    const toppingTotal = toppingsPrices.reduce((sum, price) => sum + price, 0) * quantity;

    // Calculate total price
    const total = basePrice + toppingTotal;

    // Delivery time (30 minutes from now)
    const deliveryTime = new Date(Date.now() + 30 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Display everything
    const summaryDiv = document.getElementById("orderSummary");
    summaryDiv.innerHTML = `
      <p><strong>Customer Name:</strong> ${name}</p>
      <p><strong>Pizza Type:</strong> ${type}</p>
      <p><strong>Size:</strong> ${size} ($${sizePrice})</p>
      <p><strong>Quantity:</strong> ${quantity}</p>
      <p><strong>Toppings:</strong> ${toppings.length ? toppings.join(", ") : "No extra toppings"}</p>
      <p><strong>Delivery Instructions:</strong> ${instructions}</p>
      <div class="total">
        <p><strong>Base Price:</strong> $${basePrice.toFixed(2)}</p>
        <p><strong>Toppings Cost:</strong> $${toppingTotal.toFixed(2)}</p>
        <p><strong>Total Price:</strong> <b>$${total.toFixed(2)}</b></p>
      </div>
      <p><strong>Estimated Delivery Time:</strong> ${deliveryTime}</p>
    `;