document.addEventListener('DOMContentLoaded', function() {

    // --- 1. CAREERS PAGE SLIDE-IN LOGIC ---
    const body = document.querySelector('body');
    const careersNavLink = document.getElementById('careers-nav-link');
    const careersPage = document.getElementById('careers-page');
    const backArrow = document.getElementById('back-arrow');

    function openCareersPage(e) {
        e.preventDefault();
        if (careersPage) {
            careersPage.classList.add('active');
            body.classList.add('careers-open');
        }
    }

    function closeCareersPage() {
        if (careersPage) {
            careersPage.classList.remove('active');
            body.classList.remove('careers-open');
        }
    }

    if (careersNavLink) careersNavLink.addEventListener('click', openCareersPage);
    if (backArrow) backArrow.addEventListener('click', closeCareersPage);


    // --- 2. WORKING SIDEBAR MENU LOGIC ---
    const hamburgers = document.querySelectorAll('.hamburger'); // Selects ALL hamburger buttons
    const sidebar = document.getElementById('sidebar-menu');
    const closeBtn = document.getElementById('close-sidebar-btn');
    const overlay = document.getElementById('overlay');
    const dropdownToggles = document.querySelectorAll('.sidebar-nav .dropdown-toggle');

    function openSidebar() {
        if (sidebar && overlay) {
            sidebar.classList.add('active');
            overlay.classList.add('active');
            body.classList.add('sidebar-open');
        }
    }

    function closeSidebar() {
        if (sidebar && overlay) {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
            body.classList.remove('sidebar-open');
        }
    }
    
    function setInitialDropdowns() {
        document.querySelectorAll('.sidebar-nav .dropdown.open').forEach(dropdown => {
            const content = dropdown.querySelector('.dropdown-content');
            if (content) {
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    }

    // This loop attaches the click event to BOTH hamburger buttons
    hamburgers.forEach(button => {
        button.addEventListener('click', function() {
            this.classList.toggle('active'); // This line creates the animation
            openSidebar();
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            closeSidebar();
            hamburgers.forEach(button => button.classList.remove('active')); // Reset animation on close
        });
    }

    if (overlay) {
        overlay.addEventListener('click', function() {
            closeSidebar();
            hamburgers.forEach(button => button.classList.remove('active')); // Reset animation on close
        });
    }

    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const parentLi = this.parentElement;
            const content = parentLi.querySelector('.dropdown-content');
            parentLi.classList.toggle('open');
            if (parentLi.classList.contains('open')) {
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                content.style.maxHeight = '0px';
            }
        });
    });
    
    setInitialDropdowns();


    // --- 3. FAQ ACCORDION LOGIC ---
    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        if (header) {
            header.addEventListener('click', () => {
                const content = item.querySelector('.accordion-content');
                const currentlyActive = item.classList.contains('active');
                accordionItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                        otherItem.querySelector('.accordion-content').style.maxHeight = null;
                    }
                });
                if (currentlyActive) {
                    item.classList.remove('active');
                    content.style.maxHeight = null;
                } else {
                    item.classList.add('active');
                    content.style.maxHeight = content.scrollHeight + 'px';
                }
            });
        }
    });

    // --- 4. LOGOUT MODAL LOGIC ---
    const logoutLink = document.getElementById('logout-link');
    const logoutModal = document.getElementById('logout-modal');
    const cancelLogoutBtn = document.getElementById('cancel-logout-btn');
    const confirmLogoutBtn = document.getElementById('confirm-logout-btn');

    if (logoutLink && logoutModal) {
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            closeSidebar();
             hamburgers.forEach(button => button.classList.remove('active'));
            setTimeout(() => {
                logoutModal.classList.add('active');
            }, 200);
        });
    }
    
    function closeLogoutModal() {
        logoutModal.classList.remove('active');
    }

    if (cancelLogoutBtn) {
        cancelLogoutBtn.addEventListener('click', closeLogoutModal);
    }
    
    if (confirmLogoutBtn) {
        confirmLogoutBtn.addEventListener('click', function() {
            alert("Logging out...");
            closeLogoutModal();
        });
    }
});