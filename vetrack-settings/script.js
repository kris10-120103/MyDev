document.addEventListener('DOMContentLoaded',()=>{
  const menuItems=[...document.querySelectorAll('.menu-item')];
  menuItems.forEach(item=>{
    item.addEventListener('click',e=>{
      e.preventDefault();
      menuItems.forEach(i=>i.classList.remove('selected'));
      item.classList.add('selected');
    });
  });
});

