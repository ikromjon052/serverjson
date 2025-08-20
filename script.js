document.getElementById("searchInput").addEventListener("input", function () {
  const inputValue = this.value.toLowerCase();
  const items = document.querySelectorAll(".item");
  const itemDiv = document.querySelector('.itemDiv1'); 
  let anyVisible = false;

  items.forEach(item => {
    const text = item.textContent.toLowerCase();
    if (text.includes(inputValue)) {
      item.style.display = "block";  
      anyVisible = true;
    } else {
      item.style.display = "none";
    }
  });

  if (itemDiv) {
    itemDiv.style.display = anyVisible ? "flex" : "none";
  }
});

fetch('json/data.json')
  .then(res => res.json())
  .then(data => {
    const elements = {
      navText1: 'navText1',
      navText2: 'navText2',
      title: 'title',
      btn1: 'btnText1',
      btn2: 'btnText2',
      btn3: 'btnText3',
      btn4: 'btnText4',
      btn5: 'btnText5',
      btn6: 'btnText6',
      domain: 'domain'
    };

    for (const key in elements) {
      const element = document.getElementById(elements[key]);
      if (element && data[key] !== undefined) {
        element.textContent = data[key];
      }
    }
  });

function searchAndShowAll(keywords) {
  const input = document.getElementById('searchInput');
  input.value = keywords.join(', '); // Faqat ko‘rsatish uchun

  const elements = document.querySelectorAll('.item');
  let anyFound = false;

  elements.forEach(el => {
    const text = el.textContent.toLowerCase();
    const matched = keywords.some(keyword => text.includes(keyword.toLowerCase()));
    if (matched) {
      el.style.display = 'block';
      anyFound = true;
    } else {
      el.style.display = 'none';
    }
  });

  const itemDiv = document.querySelector('.itemDiv1');
  if (itemDiv) {
    itemDiv.style.display = anyFound ? 'flex' : 'none';
  }
}

document.getElementById('btnText1').onclick = function () {
  searchAndShowAll(['atir']); 
};

document.getElementById('btnText2').onclick = function () {
  searchAndShowAll(['yotoq']);
};

document.getElementById('btnText3').onclick = function () {
  searchAndShowAll(['mebel']);
};


fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    if (data.products && data.products.length > 0) {
      const firstProduct = data.products[20];
      const firstImageUrl = firstProduct.images[0];
      const imgContainer = document.querySelector('.img1');
      if (imgContainer) {
        imgContainer.innerHTML = `
          <img src="${firstImageUrl}" alt="Product Image" style="width: 300px; height: auto;" />
        `;
      }
    }
  });
fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    if (data.products && data.products.length > 0) {
      const firstProduct = data.products[22];
      const firstImageUrl = firstProduct.images[0];
      const imgContainer = document.querySelector('.img2');
      if (imgContainer) {
        imgContainer.innerHTML = `
          <img src="${firstImageUrl}" alt="Product Image" style="width: 300px; height: auto;" />
        `;
      }
    }
  });
  fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    if (data.products && data.products.length > 0) {
      const firstProduct = data.products[23];
      const firstImageUrl = firstProduct.images[0];
      const imgContainer = document.querySelector('.img3');
      if (imgContainer) {
        imgContainer.innerHTML = `
          <img src="${firstImageUrl}" alt="Product Image" style="width: 300px; height: auto;" />
        `;
      }
    }
  });
   fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    if (data.products && data.products.length > 0) {
      const firstProduct = data.products[24];
      const firstImageUrl = firstProduct.images[0];
      const imgContainer = document.querySelector('.img4');
      if (imgContainer) {
        imgContainer.innerHTML = `
          <img src="${firstImageUrl}" alt="Product Image" style="width: 300px; height: auto;" />
        `;
      }
    }
  });
   fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    if (data.products && data.products.length > 0) {
      const firstProduct = data.products[4];
      const firstImageUrl = firstProduct.images[0];
      const imgContainer = document.querySelector('.img5');
      if (imgContainer) {
        imgContainer.innerHTML = `
          <img src="${firstImageUrl}" alt="Product Image" style="width: 200px; height: auto;" />
        `;
      }
    }
  });
   fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    if (data.products && data.products.length > 0) {
      const firstProduct = data.products[5];
      const firstImageUrl = firstProduct.images[0];
      const imgContainer = document.querySelector('.img6');
      if (imgContainer) {
        imgContainer.innerHTML = `
          <img src="${firstImageUrl}" alt="Product Image" style="width: 300px; height: 100px;" />
        `;
      }
    }
  });
   fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    if (data.products && data.products.length > 0) {
      const firstProduct = data.products[6];
      const firstImageUrl = firstProduct.images[0];
      const imgContainer = document.querySelector('.img5');
      if (imgContainer) {
        imgContainer.innerHTML = `
          <img src="${firstImageUrl}" alt="Product Image" style="width: 300px; height: auto;" />
        `;
      }
    }
  });
    fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    if (data.products && data.products.length > 0) {
      const firstProduct = data.products[7];
      const firstImageUrl = firstProduct.images[0];
      const imgContainer = document.querySelector('.img6');
      if (imgContainer) {
        imgContainer.innerHTML = `
          <img src="${firstImageUrl}" alt="Product Image" style="width: 300px; height: auto;" />
        `;
      }
    }
  });


    fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    if (data.products && data.products.length > 0) {
      const firstProduct = data.products[7];
      const firstImageUrl = firstProduct.images[0];
      const imgContainer = document.querySelector('.img6');
      if (imgContainer) {
        imgContainer.innerHTML = `
          <img src="${firstImageUrl}" alt="Product Image" style="width: 300px; height: auto;" />
        `;
      }
    }
  });
      fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    if (data.products && data.products.length > 0) {
      const firstProduct = data.products[8];
      const firstImageUrl = firstProduct.images[0];
      const imgContainer = document.querySelector('.img7');
      if (imgContainer) {
        imgContainer.innerHTML = `
          <img src="${firstImageUrl}" alt="Product Image" style="width: 300px; height: auto;" />
        `;
      }
    }
  });
      fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    if (data.products && data.products.length > 0) {
      const firstProduct = data.products[9];
      const firstImageUrl = firstProduct.images[0];
      const imgContainer = document.querySelector('.img8');
      if (imgContainer) {
        imgContainer.innerHTML = `
          <img src="${firstImageUrl}" alt="Product Image" style="width: 300px; height: auto;" />
        `;
      }
    }
  });
      fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    if (data.products && data.products.length > 0) {
      const firstProduct = data.products[10];
      const firstImageUrl = firstProduct.images[0];
      const imgContainer = document.querySelector('.img9');
      if (imgContainer) {
        imgContainer.innerHTML = `
          <img src="${firstImageUrl}" alt="Product Image" style="width: 300px; height: auto;" />
        `;
      }
    }
  });
      fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    if (data.products && data.products.length > 0) {
      const firstProduct = data.products[11];
      const firstImageUrl = firstProduct.images[0];
      const imgContainer = document.querySelector('.img10');
      if (imgContainer) {
        imgContainer.innerHTML = `
          <img src="${firstImageUrl}" alt="Product Image" style="width: 300px; height: auto;" />
        `;
      }
    }
  });
      fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    if (data.products && data.products.length > 0) {
      const firstProduct = data.products[12];
      const firstImageUrl = firstProduct.images[0];
      const imgContainer = document.querySelector('.img11');
      if (imgContainer) {
        imgContainer.innerHTML = `
          <img src="${firstImageUrl}" alt="Product Image" style="width: 300px; height: auto;" />
        `;
      }
    }
  });
      fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    if (data.products && data.products.length > 0) {
      const firstProduct = data.products[13];
      const firstImageUrl = firstProduct.images[0];
      const imgContainer = document.querySelector('.img12');
      if (imgContainer) {
        imgContainer.innerHTML = `
          <img src="${firstImageUrl}" alt="Product Image" style="width: 300px; height: auto;" />
        `;
      }
    }
  });

  const imgContainer1 = document.querySelector('.img1');
  const imgContainer2 = document.querySelector('.img2');
  const imgContainer3 = document.querySelector('.img3');
  const imgContainer4 = document.querySelector('.img4');
  const imgContainer5 = document.querySelector('.img5');
  const imgContainer6 = document.querySelector('.img6');
  const imgContainer7 = document.querySelector('.img7');
  const imgContainer8 = document.querySelector('.img8');
  const imgContainer9 = document.querySelector('.img9');
  const imgContainer10 = document.querySelector('.img10');
  const imgContainer11 = document.querySelector('.img11');
  const imgContainer12 = document.querySelector('.img12');

if (imgContainer1 || imgContainer2 || imgContainer3) {
  imgContainer1.innerHTML = `<div class="spinner"></div>`;
  imgContainer2.innerHTML = `<div class="spinner"></div>`;
  imgContainer3.innerHTML = `<div class="spinner"></div>`;
  imgContainer4.innerHTML = `<div class="spinner"></div>`;
  imgContainer5.innerHTML = `<div class="spinner"></div>`;
  imgContainer6.innerHTML = `<div class="spinner"></div>`;
  imgContainer7.innerHTML = `<div class="spinner"></div>`;
  imgContainer8.innerHTML = `<div class="spinner"></div>`;
  imgContainer9.innerHTML = `<div class="spinner"></div>`;
  imgContainer10.innerHTML = `<div class="spinner"></div>`;
  imgContainer11.innerHTML = `<div class="spinner"></div>`;
  imgContainer12.innerHTML = `<div class="spinner"></div>`;
}
