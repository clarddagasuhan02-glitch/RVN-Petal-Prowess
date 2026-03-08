function submitOrder(e) {
  e.preventDefault();

  // Get product name
  const product = document.getElementById("product").value.trim();
  if (!product) return alert("Product is required");

  // Common customer info
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const dateNeeded = document.getElementById("date").value;

  if (!name || !email || !phone || !address || !dateNeeded) {
    return alert("Please fill in all required fields");
  }

  let order = {
    product,
    name,
    email,
    phone,
    address,
    dateNeeded,
    status: "Pending", // default status
    createdAt: new Date().toISOString()
  };

  // Check if this is an assorted flower order
  if (product.toLowerCase().includes("assorted")) {
    const quantity = document.getElementById("quantity").value || 1;
    order.quantity = quantity;
  } else {
    // CUSTOM ORDER FIELDS
    order.bouquetType = document.getElementById("bouquetType").value;
    order.flowerPreferences = Array.from(
      document.querySelectorAll("#customOptions .checkbox-group input:checked")
    ).map(c => c.value);
    order.colorTheme = document.getElementById("colorTheme").value;
    order.size = document.getElementById("size").value;

    // Pot options (if potted)
    if (order.bouquetType === "Potted Arrangement") {
      order.potType = document.getElementById("potType").value;
      order.potColor = document.getElementById("potColor").value;
      order.plantType = document.getElementById("plantType").value;
    }

    order.wrapStyle = document.getElementById("wrapStyle").value;
    order.ribbonColor = document.getElementById("ribbonColor").value;
    order.message = document.getElementById("message").value.trim();
    order.occasion = document.getElementById("occasion").value;
    order.details = document.getElementById("details").value.trim();
  }

  // Save order to localStorage
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  alert("Order submitted successfully!");
  e.target.reset();

  // Hide/show fields based on product again
  const params = new URLSearchParams(window.location.search);
  const prod = params.get("product") || "";
  if (prod.toLowerCase().includes("assorted")) {
    document.getElementById("assortedQuantity").style.display = "block";
    document.getElementById("customOptions").style.display = "none";
  } else {
    document.getElementById("assortedQuantity").style.display = "none";
    document.getElementById("customOptions").style.display = "block";
  }
}