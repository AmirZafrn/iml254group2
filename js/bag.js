var items = [];
try { items = JSON.parse(localStorage.getItem('items')) || []; } catch (e) {}

function save() {
  var total = 0;
  items.forEach(function (x) { total += x.qty; });
  try {
    localStorage.setItem('items', JSON.stringify(items));
    localStorage.setItem('bag', total);
  } catch (e) {}
  document.getElementById('count').innerHTML = total;
}

/* Product pages: Add to bag and Buy now */
Array.prototype.forEach.call(document.querySelectorAll('.buy'), function (b) {
  b.onclick = function () {
    var colour = document.querySelector('.dot.sel');
    var size = document.querySelector('.pick .pill.sel');
    var msg = document.getElementById('msg');
    if (!colour || !size) { msg.innerHTML = 'Please choose a colour and a size first.'; return; }
    var name = document.querySelector('.info h1').innerHTML;
    var price = 0;
    Array.prototype.forEach.call(document.querySelectorAll('.info h3'), function (h) {
      if (h.innerHTML.indexOf('RM') === 0) { price = parseFloat(h.innerHTML.slice(2)); }
    });
    var found = items.filter(function (x) {
      return x.name === name && x.colour === colour.title && x.size === size.innerHTML;
    })[0];
    if (found) { found.qty++; }
    else {
      items.push({ name: name, price: price, colour: colour.title, size: size.innerHTML,
        img: document.querySelector('.thumbs img').getAttribute('src'), qty: 1 });
    }
    save();
    if (b.innerHTML === 'Buy now') { window.location.href = 'bag.html'; }
    else { msg.innerHTML = 'Added to your bag. <a href="bag.html">View bag</a>'; }
  };
});

/* Bag page: tick, remove, total and Buy Now */
var SHOP = 'https://shopee.com.my/seri_cotton?uls_trackid=57g40ekq001h&utm_content=yfLqRNE5vPy2KvCoKmyTeviqEto';

function show() {
  var box = document.getElementById('bag-list');
  if (!box) { return; }
  document.querySelector('#content h2').className = 'bag-title';
  if (!items.length) { box.innerHTML = '<p>Your bag is empty. <a href="collections.html">Browse dresses</a></p>'; return; }
  var rows = '', list = '', sum = 0, ticked = 0;
  items.forEach(function (x, i) {
    var cost = x.price * x.qty;
    var x_btn = '<button type="button" class="x" data-i="' + i + '" title="Remove">&#10005;</button>';
    rows += '<div class="bag-row"><input type="checkbox" data-i="' + i + '" title="Select"' + (x.off ? '' : ' checked="checked"') + ' />' +
      '<img src="' + x.img + '" alt="' + x.name + '" />' +
      '<div class="bag-info">' + x.name + '<br />Colour: ' + x.colour + '<br />Size: ' + x.size +
      (x.qty > 1 ? '<br />Quantity: ' + x.qty : '') + '<br />RM' + cost.toFixed(2) + '</div>' + x_btn + '</div>';
    if (!x.off) {
      sum += cost;
      ticked++;
      list += '<li>' + x.name + x_btn + '</li>';
    }
  });
  box.innerHTML = '<div class="bag-page"><div>' + rows + '</div><div class="summary"><ol>' + list + '</ol>' +
    '<p>Total: RM' + sum.toFixed(2) + '</p>' +
    (ticked ? '<a class="btn" href="' + SHOP + '" target="_blank">Buy Now</a>' : '<p>Tick a dress to buy.</p>') + '</div></div>';
  Array.prototype.forEach.call(box.querySelectorAll('.x'), function (b) {
    b.onclick = function () { items.splice(Number(b.getAttribute('data-i')), 1); save(); show(); };
  });
  Array.prototype.forEach.call(box.querySelectorAll('input'), function (c) {
    c.onclick = function () { items[Number(c.getAttribute('data-i'))].off = !c.checked; save(); show(); };
  });
}

save();
show();
