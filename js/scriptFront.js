const cartCount = document.getElementById('cartCount');
const addButtons = document.querySelectorAll('.add-cart');
const categoryToggle = document.getElementById('categoryToggle');
const sidebar = document.getElementById('sidebar');

let count = 0;

addButtons.forEach((button) => {
  button.addEventListener('click', () => {
    count++;
    cartCount.textContent = count;
    button.textContent = '✓';
    button.style.background = '#f05a24';
    setTimeout(() => {
      button.textContent = 'Add';
      button.style.background = '#0a8b52';
    }, 900);
  });
});

categoryToggle.addEventListener('click', () => {
  sidebar.classList.toggle('active');
});
