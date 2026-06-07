let products = [], cart = [], selectedProduct = null;

$(document).ready(function () {

  // Load products
  $.ajax({
    url: "data/products.json",
    dataType: "json",
    success: function (data) {
      products = data;
      renderProducts(products);
      renderFeatured(products);
      handleScrollFade(); // trigger initial fade-in
    }
  });

  // Smooth scrolling
  $("a[href^='#']").on("click", function(e) {
    e.preventDefault();
    $("html, body").animate({
      scrollTop: $($(this).attr("href")).offset().top - 70
    }, 600);
  });

  // Filters
  $("#category-filter, #sort-products").on("change", filterAndSort);

  // Product modal
  $(document).on("click", ".product-card", function() {
    let id = $(this).data("id");
    selectedProduct = products.find(p => p.id === id);
    $("#modal-img").attr("src", selectedProduct.image);
    $("#modal-name").text(selectedProduct.name);
    $("#modal-desc").text(selectedProduct.desc);
    $("#modal-price").text("$" + selectedProduct.price);
    new bootstrap.Modal("#productModal").show();
  });

  // Add to cart
  $(document).on("click", ".add-cart, #modal-cart-btn", function(e) {
    e.stopPropagation();
    let id = $(this).data("id") || selectedProduct.id;
    let product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
  });

  // Scroll fade
  $(window).on('scroll', handleScrollFade);
});

function renderProducts(list) {
  let html = "";
  list.forEach(p => {
    html += `
      <div class="col-md-3 mb-4 fade-scroll">
        <div class="card product-card h-100" data-id="${p.id}">
          <img src="${p.image}" class="card-img-top">
          <div class="card-body text-center">
            <h5>${p.name}</h5>
            <p class="fw-bold">$${p.price}</p>
            <button class="btn btn-outline-dark rounded-pill add-cart" data-id="${p.id}">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
  });
  $("#product-list").html(html);
}

function renderFeatured(list) {
  let html = "";
  list.slice(0,3).forEach((p,i)=>{
    html += `
      <div class="carousel-item fade-scroll ${i===0?'active':''}">
        <img src="${p.image}" class="d-block w-100">
        <div class="carousel-caption">
          <h3>${p.name}</h3>
          <p>$${p.price}</p>
        </div>
      </div>
    `;
  });
  $("#featured-list").html(html);
}

function filterAndSort() {
  let category = $("#category-filter").val();
  let sort = $("#sort-products").val();
  let filtered = [...products];
  if(category !== "all") filtered = filtered.filter(p=>p.category===category);
  if(sort==='low') filtered.sort((a,b)=>a.price-b.price);
  if(sort==='high') filtered.sort((a,b)=>b.price-a.price);
  renderProducts(filtered);
  handleScrollFade();
}

function updateCart() {
  let total = cart.reduce((sum,item)=>sum+item.price,0);
  $("#cart-count").text(cart.length + " items");
  $("#cart-total").text("$"+total);
  $(".cart-box").fadeOut(100).fadeIn(200);
}

function handleScrollFade() {
  $('.fade-scroll').each(function(){
    let top = $(this).offset().top;
    let bottom = $(window).scrollTop() + $(window).height();
    if(bottom > top + 50){ $(this).addClass('show'); }
  });
}