function closeSaleBanner() {
    document.getElementById("saleBanner").style.display = "none";
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Select the main elements
    const sortButton = document.getElementById('sort-by');
    const categoryButton = document.getElementById('category');
    const filtersButton = document.getElementById('filters');
    const productContainer = document.querySelector('.newarrivals_container'); // Assuming this is the main container
    let products = Array.from(document.querySelectorAll('.prouct_card')); // Get all product cards

    // --- Helper function to re-render products ---
    const renderProducts = () => {
        // Clear the current display
        productContainer.innerHTML = '';
        // Add products back in their new (sorted/filtered) order
        products.forEach(product => productContainer.appendChild(product));
    };

    // --- 2. Sorting Logic (Example: Sort by Price Low to High) ---
    const handleSort = () => {
        // Simple prompt for demonstration
        const sortType = prompt("Sort by:\n1. Price: Low to High\n2. Price: High to Low").toLowerCase();

        // Get the price value from the inner text of the '.current-price' element
        const getPrice = (product) => {
            const priceText = product.querySelector('.current-price').textContent;
            // Extract the number, assuming format "Rs. 2799"
            return parseFloat(priceText.replace(/[^0-9.]/g, ''));
        };

        if (sortType.includes('low') || sortType.includes('1')) {
            products.sort((a, b) => getPrice(a) - getPrice(b));
            console.log('Products sorted by Price: Low to High.');
        } else if (sortType.includes('high') || sortType.includes('2')) {
            products.sort((a, b) => getPrice(b) - getPrice(a));
            console.log('Products sorted by Price: High to Low.');
        } else {
            console.log('Invalid sort option.');
            return; // Exit if no valid option is selected
        }

        renderProducts(); // Update the HTML display
    };


    // --- 3. Filtering Logic (Example: Filter by Category) ---
    const handleFilter = () => {
        const filterCategory = prompt("Enter category to filter by (e.g., MEN, WOMEN, COMBO, or 'all' to reset):").toUpperCase();

        products.forEach(product => {
            const badge = product.querySelector('.badge'); // Assuming category is in the span with class 'badge'
            const isMatch = filterCategory === 'ALL' || (badge && badge.textContent.toUpperCase().includes(filterCategory));

            // Toggle visibility based on filter
            product.style.display = isMatch ? 'block' : 'none';
        });

        console.log(`Products filtered by: ${filterCategory}`);
    };

    // --- 4. Event Handlers ---
    // The 'Category' button will use the same filter logic as 'Filters' for this example
    sortButton.addEventListener('click', handleSort);
    categoryButton.addEventListener('click', handleFilter);
    filtersButton.addEventListener('click', handleFilter); 
});