const groupBtn = document.querySelector('.groupBtn');
const sanPhams = document.querySelector('.sanPham');

const isotope = new Isotope(sanPhams, {});

// them event click vao cho cac button thuoc class 'groupBtn'
groupBtn.addEventListener('click', function (event) {
    if (event.target.tagName === 'BUTTON') {
        const filterValue = event.target.getAttribute('data-filter');
        isotope.arrange({ filter: filterValue });
    }
});