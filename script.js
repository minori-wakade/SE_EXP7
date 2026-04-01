let subscriptions = JSON.parse(localStorage.getItem('subs')) || [];

function save() {
  localStorage.setItem('subs', JSON.stringify(subscriptions));
}

function addSubscription() {
  const name = document.getElementById('name').value.trim();
  const price = parseFloat(document.getElementById('price').value);

  if (!name || isNaN(price)) return;

  subscriptions.push({ name, price });
  save();
  render();
}

function render() {
  const list = document.getElementById('list');
  const totalEl = document.getElementById('total');
  const yearlyEl = document.getElementById('yearly');

  list.innerHTML = '';
  let total = 0;

  subscriptions.forEach((sub, index) => {
    total += sub.price;

    const li = document.createElement('li');
    li.innerHTML = `
      <span>${sub.name} - ₹${sub.price}</span>
      <div class="actions">
        <button class="edit-btn" onclick="editSubscription(${index})">EDIT</button>
        <button class="delete-btn" onclick="removeSubscription(${index})">DELETE</button>
      </div>
    `;

    list.appendChild(li);
  });

  totalEl.textContent = total.toFixed(2);
  yearlyEl.textContent = (total * 12).toFixed(2);
}

function removeSubscription(index) {
  subscriptions.splice(index, 1);
  save();
  render();
}

function editSubscription(index) {
  const newName = prompt("Edit name:", subscriptions[index].name);
  const newPrice = prompt("Edit price:", subscriptions[index].price);

  if (newName && !isNaN(parseFloat(newPrice))) {
    subscriptions[index] = {
      name: newName,
      price: parseFloat(newPrice)
    };
    save();
    render();
  }
}

// initial render
render();
