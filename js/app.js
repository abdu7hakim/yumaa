// Loading Screen
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 1234);
});

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
});

// Contact Sidebar Toggle
const mobileContactBtn = document.getElementById('mobileContactBtn');
const contactSidebar = document.getElementById('contactSidebar');
const closeContact = document.getElementById('closeContact');

mobileContactBtn.addEventListener('click', () => {
    contactSidebar.classList.add('active');
});

closeContact.addEventListener('click', () => {
    contactSidebar.classList.remove('active');
});

// Close contact sidebar when clicking outside
document.addEventListener('click', (e) => {
    if (!contactSidebar.contains(e.target) &&
        !mobileContactBtn.contains(e.target) &&
        contactSidebar.classList.contains('active')) {
        contactSidebar.classList.remove('active');
    }
});

// Menu Category Filter
const sidebarMenuItems = document.querySelectorAll('.sidebar .menu-item');
const mobileMenuItems = document.querySelectorAll('.mobile-menu .menu-item');
const menuSections = document.querySelectorAll('.menu-section');

function filterMenuCategories(category) {
    menuSections.forEach(section => {
        const sectionCategory = section.getAttribute('data-category');

        if (category === 'hammasi') {
            // Show all sections
            section.classList.remove('hidden');
            setTimeout(() => {
                section.classList.add('visible');
            }, 100);
        } else {
            // Show only selected category
            if (sectionCategory === category) {
                section.classList.remove('hidden');
                setTimeout(() => {
                    section.classList.add('visible');
                }, 100);
            } else {
                section.classList.remove('visible');
                section.classList.add('hidden');
            }
        }
    });
}

// Desktop Sidebar Menu Navigation
sidebarMenuItems.forEach(item => {
    item.addEventListener('click', () => {
        const category = item.getAttribute('data-category');

        // Remove active class from all items
        sidebarMenuItems.forEach(menuItem => menuItem.classList.remove('active'));
        mobileMenuItems.forEach(menuItem => menuItem.classList.remove('active'));

        // Add active class to clicked item
        item.classList.add('active');

        // Sync with mobile menu
        mobileMenuItems.forEach(mobileItem => {
            if (mobileItem.getAttribute('data-category') === category) {
                mobileItem.classList.add('active');
            }
        });

        // Filter categories
        filterMenuCategories(category);

        // Scroll to top of menu container
        window.scrollTo({
            top: document.querySelector('.hero').offsetHeight,
            behavior: 'smooth'
        });
    });
});

// Mobile Menu Navigation
const menuCarousel = document.querySelector('.menu-carousel');

mobileMenuItems.forEach(item => {
    item.addEventListener('click', () => {
        const category = item.getAttribute('data-category');

        // Remove active class from all mobile menu items
        mobileMenuItems.forEach(menuItem => menuItem.classList.remove('active'));
        sidebarMenuItems.forEach(menuItem => menuItem.classList.remove('active'));

        // Add active class to clicked item
        item.classList.add('active');

        // Sync with desktop menu
        sidebarMenuItems.forEach(sidebarItem => {
            if (sidebarItem.getAttribute('data-category') === category) {
                sidebarItem.classList.add('active');
            }
        });

        // Filter categories
        filterMenuCategories(category);

        // Scroll to top of menu container
        window.scrollTo({
            top: document.querySelector('.hero').offsetHeight,
            behavior: 'smooth'
        });

        // Center the active item in carousel
        const itemRect = item.getBoundingClientRect();
        const carouselRect = menuCarousel.getBoundingClientRect();
        const scrollLeft = item.offsetLeft - (carouselRect.width / 2) + (itemRect.width / 2);

        menuCarousel.scrollTo({
            left: scrollLeft,
            behavior: 'smooth'
        });
    });
});

// Initialize - Show all categories on load
window.addEventListener('load', () => {
    setTimeout(() => {
        filterMenuCategories('hammasi');

        // Center active item in mobile carousel
        if (window.innerWidth <= 768) {
            const activeItem = document.querySelector('.mobile-menu .menu-item.active');
            if (activeItem && menuCarousel) {
                const itemRect = activeItem.getBoundingClientRect();
                const carouselRect = menuCarousel.getBoundingClientRect();
                const scrollLeft = activeItem.offsetLeft - (carouselRect.width / 2) + (itemRect.width / 2);

                menuCarousel.scrollTo({
                    left: scrollLeft,
                    behavior: 'smooth'
                });
            }
        }
    }, 2100);
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Recalculate carousel position if on mobile
        if (window.innerWidth <= 768) {
            const activeItem = document.querySelector('.mobile-menu .menu-item.active');
            if (activeItem && menuCarousel) {
                const itemRect = activeItem.getBoundingClientRect();
                const carouselRect = menuCarousel.getBoundingClientRect();
                const scrollLeft = activeItem.offsetLeft - (carouselRect.width / 2) + (itemRect.width / 2);

                menuCarousel.scrollTo({
                    left: scrollLeft,
                    behavior: 'smooth'
                });
            }
        }
    }, 250);
});