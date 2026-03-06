
const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {

  // get all price elements
  const prices = document.querySelectorAll(".price");

  let total = 0;

  // calculate sum
  prices.forEach(price => {
    total += Number(price.textContent);
  });

  // create new row
  const table = document.querySelector("table");
  const tr = document.createElement("tr");
  const td = document.createElement("td");

  td.colSpan = 2;
  td.textContent = total;

  tr.appendChild(td);
  table.appendChild(tr);
};

getSumBtn.addEventListener("click", getSum);
