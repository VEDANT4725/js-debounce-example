
    const products = [
      "Laptop", "Smartphone", "Smartwatch", "Bluetooth Speaker",
      "Wireless Earbuds", "Gaming Mouse", "Mechanical Keyboard",
      "LED Monitor", "Webcam", "Power Bank", "Tablet", "Smart TV",
      "Air Conditioner", "Refrigerator", "Microwave Oven"
    ];

    function debounce(func, delay) {
      let timeout;
      return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          func.apply(this, args);
        }, delay);
      };
    }

    function searchProducts(query) {
      const result = document.getElementById('results');
      result.innerHTML = '';

      if (!query) return;

      const filtered = products.filter(product =>
        product.toLowerCase().includes(query.toLowerCase())
      );

      if (filtered.length === 0) {
        result.innerHTML = `<li>No results found</li>`;
        return;
      }

      filtered.forEach(product => {
        const li = document.createElement('li');
        li.textContent = product;
        li.addEventListener('click', () => {
          document.getElementById('searchBox').value = product;
          result.innerHTML = '';
        });
        result.appendChild(li);
      });
    }

    const debouncedSearch = debounce(searchProducts, 500);

    document.getElementById('searchBox').addEventListener('input', function (e) {
      debouncedSearch(e.target.value);
    });
  