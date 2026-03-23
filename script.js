

const getSumBtn = document.createElement("button");
getSumBtn.innerText = "Get Total Price";
document.body.appendChild(getSumBtn);

const getSum = () => {

  // Remove old total row if exists
  const oldTotal = document.getElementById("total-row");
  if (oldTotal) {
    oldTotal.remove();
  }

  // Get all price elements
  const prices = document.querySelectorAll(".price");

  let total = 0;

  prices.forEach(price => {
    total += Number(price.textContent);
  });

  // Create new row
  const table = document.querySelector("table");
  const tr = document.createElement("tr");
  tr.id = "total-row";

  const td = document.createElement("td");
  td.colSpan = 2;
  td.innerText = total;

  tr.appendChild(td);
  table.appendChild(tr);
};

// Event listener
getSumBtn.addEventListener("click", getSum);
