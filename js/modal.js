// Portfolio Modal Functionality
const portfolioButtons = document.querySelectorAll('.portfolio-btn');
const portfolioModal = document.getElementById('portfolio-modal');
const portfolioClose = portfolioModal.querySelector('.modal_close');
const portfolioCloseBtn = portfolioModal.querySelector('.btn');

// Open portfolio modal
portfolioButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        portfolioModal.style.display = 'block';
    });
});

// Close portfolio modal
portfolioClose.addEventListener('click', function() {
    portfolioModal.style.display = 'none';
});

portfolioCloseBtn.addEventListener('click', function(e) {
    e.preventDefault();
    portfolioModal.style.display = 'none';
});

// Close modal when clicking outside
portfolioModal.addEventListener('click', function(e) {
    if (e.target === portfolioModal) {
        portfolioModal.style.display = 'none';
    }
});