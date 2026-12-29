function all(s){return Array.prototype.slice.call(document.querySelectorAll(s));}
function id(i){return document.getElementById(i);}
var bag=0;try{bag=Number(localStorage.getItem('bag'))||0;}catch(e){}
id('count').innerHTML=bag;
var s=all('#slider img'),n=0;
if(s.length){s[0].className='show';setInterval(function(){s[n].className='';n=(n+1)%s.length;s[n].className='show';},3500);}
all('.pick button').forEach(function(b){if(/buy/.test(b.className))return;b.onclick=function(){Array.prototype.forEach.call(b.parentNode.children,function(x){x.classList.remove('sel');});b.classList.add('sel');};});
all('.thumbs img').forEach(function(t){t.onclick=function(){id('main').src=t.src;};});
all('.buy').forEach(function(b){b.onclick=function(){var p=all('.pick .sel');if(p.length<2){id('msg').innerHTML='Please choose a colour and a size first.';return;}
bag++;id('count').innerHTML=bag;try{localStorage.setItem('bag',bag);}catch(e){}id('msg').innerHTML='Added to your bag. This is a demo, so no payment is taken.';};});
if(id('q'))id('q').onkeyup=function(){var v=this.value.toLowerCase();all('a.card').forEach(function(c){c.style.display=c.getAttribute('data-name').indexOf(v)<0?'none':'';});};
if(id('finder'))id('finder').onsubmit=function(){
var kid=all('.cat')[1].classList.contains('sel');
var names=kid?['2-3Y','4-5Y','6-7Y','8-9Y']:['S','M','L','XL'];
var max=kid?[[54,52,56],[58,54,61],[62,57,66],[67,60,72]]:[[86,68,92],[92,74,98],[98,80,104],[104,86,110]];
var v=['bust','waist','hips'].map(function(k){return Number(id(k).value);});
if(v.some(function(x){return !(x>0);})){id('result').innerHTML='Enter bust or chest, waist and hips as numbers in cm.';return false;}
var i=0;while(i<4&&v.some(function(x,j){return x>max[i][j];}))i++;
var fit=all('#finder .pill.sel')[0].innerHTML;
if(i<4&&fit=='Loose')i=Math.min(i+1,3);
id('result').innerHTML=i>3?'Your measurements are above our size chart. Please contact us.':'Recommended size: <strong>'+names[i]+'</strong> ('+fit+' fit)';return false;};
all('form.check').forEach(function(f){f.onsubmit=function(){var bad=all('form.check input[type=text],form.check input[type=password],textarea').some(function(e){return !e.value.trim();});
var m=f.elements.email.value;f.querySelector('.note').innerHTML=bad?'Please fill in every field.':m.indexOf('@')<1?'Please enter a valid email address.':'Thank you. This is a demo form, so nothing was sent.';return false;};});
var big = id('main');
if (big) {
  var pics = [big.getAttribute('src')].concat(all('.thumbs img').map(function (t) { return t.getAttribute('src'); }));
  var at = 0, wrap = document.createElement('div');
  wrap.className = 'slide';
  big.parentNode.insertBefore(wrap, big);
  wrap.appendChild(big);
  [['prev', '&#10094;', -1], ['next', '&#10095;', 1]].forEach(function (a) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = a[0];
    b.innerHTML = a[1];
    b.onclick = function () { at = (at + a[2] + pics.length) % pics.length; big.src = pics[at]; };
    wrap.appendChild(b);
  });
}
if (big) {
  var start = null;
  big.draggable = false;
  big.style.touchAction = 'pan-y';
  big.style.cursor = 'grab';
  big.onpointerdown = function (e) { start = e.clientX; big.setPointerCapture(e.pointerId); };
  big.onpointerup = function (e) {
    if (start === null) return;
    var move = e.clientX - start;
    start = null;
    if (Math.abs(move) < 40) return;
    at = (at + (move < 0 ? 1 : -1) + pics.length) % pics.length;
    big.src = pics[at];
  };
}
