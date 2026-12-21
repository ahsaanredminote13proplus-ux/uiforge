// Mobile menu toggle
var burger=document.querySelector('.burger');
var menu=document.querySelector('.menu');
if(burger&&menu){burger.addEventListener('click',function(){menu.classList.toggle('open');});}
if(menu){menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('open');}});}
// FAQ accordion
document.querySelectorAll('.faq-q').forEach(function(btn){
  btn.addEventListener('click',function(){
    var item=btn.parentElement;
    var wasOpen=item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(function(i){i.classList.remove('open');});
    if(!wasOpen){item.classList.add('open');}
  });
});
// Current year
var y=document.getElementById('year');
if(y){y.textContent=new Date().getFullYear();}
// Demo contact form (no backend connected yet)
var form=document.getElementById('contact-form');
if(form){form.addEventListener('submit',function(e){
  e.preventDefault();
  var msg=document.getElementById('form-msg');
  if(msg){msg.style.display='block';msg.textContent='Thanks! For a faster reply, message us on WhatsApp +14509549009, Telegram @usasmmitpro, or email fwork773@gmail.com.';}
  form.reset();
});}
