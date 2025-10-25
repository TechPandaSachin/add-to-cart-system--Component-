function storeData() {
  let addToCartBtn = document.querySelectorAll(".CartAddBtn");
  let allCarts = JSON.parse(localStorage.getItem("allCarts")) || [];
  addToCartBtn.forEach((cartbtn) => {
    cartbtn.addEventListener("click", () => {
      let card = cartbtn.closest(".carts");
      let image = card.querySelector(".image img").src;
      let name = card.querySelector(".product-name").innerText;
      let price = card.querySelector(".product-price").innerText;
      let priceNum = Number(price);
      let cartData = {
        image: image,
        name: name,
        price: priceNum,
        qty: 1,
        total: priceNum,
      };

      let exist = allCarts.some((cart) => cart.name === name);
      if (exist) {
        alert("This Cart is Already Saved !");
        return;
      }

      allCarts.push(cartData);

      localStorage.setItem("allCarts", JSON.stringify(allCarts));
    });
  });
}

function getData() {
  let tBody = document.getElementsByTagName("tbody")[0];
  tBody.innerHTML = "";
  let fechCart = localStorage.getItem("allCarts");
  //  localStorage.getItem("allCarts");
  // localStorage.removeItem("allCarts");  // if bug accour in code so we can remove bug using this method

  if (fechCart) {
    let fetchAllCarts = JSON.parse(fechCart);
    fetchAllCarts.forEach((fetch, index) => {
      let tr = document.createElement("tr");
      let imgTd = document.createElement(`td`);
      let imageClass = document.createElement("div");
      imageClass.classList.add("fetch");
      let img = document.createElement("img");
      img.src = fetch.image;
      imageClass.appendChild(img);
      let para1 = document.createElement("p");
      let para2 = document.createElement("p");
      let td1 = document.createElement("td");
      let td2 = document.createElement("td");
      // let priceInt = Number(fetch.price); // bug identify
      para1.innerText = fetch.name;
      para2.innerText = `₹ ${fetch.price}/ 1 kg`;

      let quantityContainer = document.createElement("div");
      quantityContainer.classList.add("qty-container");
      let incBtn = document.createElement("button");
      let decBtn = document.createElement("button");
      let qty = document.createElement("div");
      qty.classList.add("qty-output");
      let tdTotal = document.createElement("td");
      let totalOutput = document.createElement("p");

      incBtn.innerText = "+";
      decBtn.innerText = "-";
      fetch.qty;

      incBtn.addEventListener("click", () => {
        fetch.qty++;
        qty.innerText = fetch.qty;
        decBtn.disabled = false;
        fetch.total = fetch.price * fetch.qty;
        totalOutput.innerText = `${fetch.total} ₹`;
        localStorage.setItem("allCarts", JSON.stringify(fetchAllCarts));
        totalPrice();
      });
      decBtn.addEventListener("click", () => {
        if (fetch.qty > 1) {
          fetch.qty--;
          qty.innerText = fetch.qty;
          fetch.total = fetch.price * fetch.qty;
          totalOutput.innerText = `${fetch.total} ₹`;
          localStorage.setItem("allCarts", JSON.stringify(fetchAllCarts));
          totalPrice();
        }
        if (fetch.qty === 1) {
          decBtn.disabled = true;
        }
      });
      
      qty.innerText = `${fetch.qty}`;
      totalOutput.innerText = `${fetch.total} ₹`;

      // image and name and price system **************
      imgTd.appendChild(imageClass);
      td1.appendChild(para1);
      td2.appendChild(para2);
      tr.appendChild(imgTd);
      tr.appendChild(td1);
      tr.appendChild(td2);

      // Quantity system*********************
      quantityContainer.appendChild(decBtn);
      quantityContainer.appendChild(qty);
      quantityContainer.appendChild(incBtn);
      let tdQty = document.createElement("td");
      tdQty.appendChild(quantityContainer);
      tr.appendChild(tdQty);

      //  Total System********
      tdTotal.appendChild(totalOutput);
      tr.appendChild(tdTotal);

      // Delete Logic:
      let dltTd = document.createElement("td");
      dltTd.innerHTML = `
 <button class="dlt-btn" onclick=" dltProducts(${index})"><i class="fa-solid fa-xmark"></i></button>`;
      tr.appendChild(dltTd);

      //All tr append in td:--
      tBody.appendChild(tr);
    });
  }
  totalPrice();
}

function dltProducts(index) {
  let data = JSON.parse(localStorage.getItem("allCarts"));
  data.splice(index, 1); // remove 1 products:
  localStorage.setItem("allCarts", JSON.stringify(data));
  getData(); // table refresh:
}

//access total of every products:

function totalPrice() {
  let allCartsTotal = localStorage.getItem("allCarts");
  let AllCartsTotalAmmount = JSON.parse(allCartsTotal) || [];

  let productData = 0;

  AllCartsTotalAmmount.forEach((totalItem) => {
    productData += totalItem.total;
  });

  let grand = {
    grandTotal: productData,
  };

  let grandtext = document.querySelector("#grand-text");
  grandtext.innerText = `₹ ${productData.toLocaleString()} /-`;

  localStorage.setItem("grandTotal", JSON.stringify(grand));
}

