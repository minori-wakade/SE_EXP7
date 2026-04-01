let subscriptions = [];

function addSubscription() {
  const name = document.getElementById('name').value.trim();
  const price = parseFloat(document.getElementById('price').value);

  if (!name || isNaN(price)) {
    alert("Please enter valid details");
    return;
  }

  subscriptions.push({ name, price });
  document.getElementById('name').value = '';
  document.getElementById('price').value = '';
  render();
}

function render() {
  const list = document.getElementById('list');
  const totalEl = document.getElementById('total');

  list.innerHTML = '';
  let total = 0;

  subscriptions.forEach((sub, index) => {
    total += sub.price;

    const li = document.createElement('li');
    li.innerHTML = `
      <span>${sub.name} - ₹${sub.price}</span>
      <button class="delete-btn" onclick="removeSubscription(${index})">DELETE</button>
    `;

    list.appendChild(li);
  });

  totalEl.textContent = total.toFixed(2);
}

function removeSubscription(index) {
  subscriptions.splice(index, 1);
  render();
}
