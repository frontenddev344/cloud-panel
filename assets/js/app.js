/**
 * CloudPanel Dashboard - Main JavaScript
 * Handles UI interactions: sidebar toggle, mobile navigation, etc.
 */

(function() {
  'use strict';

  // ============================================
  // DOM Elements
  // ============================================
  const app = document.querySelector('.app');
  const sidebar = document.querySelector('.sidebar');
  const menuToggle = document.querySelector('.menu-toggle');
  const overlay = document.querySelector('.app-overlay');
  const navItems = document.querySelectorAll('.nav-item');
  const dropdowns = document.querySelectorAll('.dropdown');
  const tabs = document.querySelectorAll('.tab');
  const toggleInputs = document.querySelectorAll('.toggle-input');


  // ============================================
  // Sidebar Toggle
  // ============================================
  
  /**
   * Toggle sidebar visibility (mobile)
   */
  function toggleSidebar() {
    app.classList.toggle('sidebar-open');
    document.body.style.overflow = app.classList.contains('sidebar-open') ? 'hidden' : '';
  }

  /**
   * Close sidebar
   */
  function closeSidebar() {
    app.classList.remove('sidebar-open');
    document.body.style.overflow = '';
  }

  // Event listeners for sidebar
  if (menuToggle) {
    menuToggle.addEventListener('click', toggleSidebar);
  }

  if (overlay) {
    overlay.addEventListener('click', closeSidebar);
  }

  // Close sidebar on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && app.classList.contains('sidebar-open')) {
      closeSidebar();
    }
  });

  // Close sidebar when clicking a nav item (mobile)
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        closeSidebar();
      }
    });
  });


  // ============================================
  // Dropdown Menus
  // ============================================
  
  /**
   * Toggle dropdown menu
   * @param {Element} dropdown - Dropdown element
   */
  function toggleDropdown(dropdown) {
    // Close other dropdowns
    dropdowns.forEach(d => {
      if (d !== dropdown) {
        d.classList.remove('open');
      }
    });
    
    dropdown.classList.toggle('open');
  }

  /**
   * Close all dropdowns
   */
  function closeAllDropdowns() {
    dropdowns.forEach(d => d.classList.remove('open'));
  }

  // Event listeners for dropdowns
  dropdowns.forEach(dropdown => {
    const trigger = dropdown.querySelector('[data-dropdown-trigger]');
    if (trigger) {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleDropdown(dropdown);
      });
    }
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown')) {
      closeAllDropdowns();
    }
  });


  // ============================================
  // Tabs
  // ============================================
  
  /**
   * Switch active tab
   * @param {Element} tab - Tab element to activate
   */
  function switchTab(tab) {
    const tabGroup = tab.closest('.tabs');
    const tabContent = tab.dataset.tab;
    const container = tabGroup.parentElement;

    // Update tab states
    tabGroup.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    // Update content visibility
    container.querySelectorAll('.tab-content').forEach(content => {
      content.classList.remove('active');
      if (content.id === tabContent) {
        content.classList.add('active');
      }
    });
  }

  // Event listeners for tabs
  tabs.forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab));
  });


  // ============================================
  // Toggle Switches
  // ============================================
  
  toggleInputs.forEach(toggle => {
    toggle.addEventListener('change', (e) => {
      const label = e.target.closest('.toggle').querySelector('.toggle-label');
      if (label && e.target.dataset.labelOn && e.target.dataset.labelOff) {
        label.textContent = e.target.checked ? e.target.dataset.labelOn : e.target.dataset.labelOff;
      }
    });
  });


  // ============================================
  // Search Functionality
  // ============================================
  
  const searchInput = document.querySelector('.search-bar input');
  
  if (searchInput) {
    // Focus search on Ctrl/Cmd + K
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
      }
    });

    // Search input handler (placeholder for future implementation)
    searchInput.addEventListener('input', debounce((e) => {
      const query = e.target.value.trim();
      if (query.length > 0) {
        console.log('Searching for:', query);
        // Future: Implement search functionality
      }
    }, 300));
  }


  // ============================================
  // Table Row Selection
  // ============================================
  
  const tableRows = document.querySelectorAll('.table tbody tr');
  
  tableRows.forEach(row => {
    row.addEventListener('click', (e) => {
      // Don't select if clicking on action buttons
      if (e.target.closest('.table-action') || e.target.closest('button')) {
        return;
      }
      
      // Toggle selection (for future multi-select functionality)
      row.classList.toggle('selected');
    });
  });


  // ============================================
  // Animations on Scroll
  // ============================================
  
  /**
   * Add animation classes when elements come into view
   */
  function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1
      });

      animatedElements.forEach(el => observer.observe(el));
    } else {
      // Fallback for older browsers
      animatedElements.forEach(el => el.classList.add('animated'));
    }
  }

  initScrollAnimations();


  // ============================================
  // Responsive Behavior
  // ============================================
  
  /**
   * Handle window resize
   */
  function handleResize() {
    // Close sidebar on larger screens
    if (window.innerWidth > 768) {
      closeSidebar();
    }
  }

  window.addEventListener('resize', debounce(handleResize, 150));


  // ============================================
  // Notification Bell Animation
  // ============================================
  
  const notificationBtn = document.querySelector('.header-action .notification-dot');
  
  if (notificationBtn) {
    // Pulse animation for unread notifications
    notificationBtn.closest('.header-action').addEventListener('click', () => {
      notificationBtn.style.display = 'none';
    });
  }


  // ============================================
  // Storage Progress Animation
  // ============================================
  
  const progressBars = document.querySelectorAll('.storage-progress-bar, .progress-bar');
  
  /**
   * Animate progress bars on load
   */
  function animateProgressBars() {
    progressBars.forEach(bar => {
      const targetWidth = bar.style.width || bar.dataset.progress + '%';
      bar.style.width = '0%';
      
      setTimeout(() => {
        bar.style.width = targetWidth;
      }, 300);
    });
  }

  // Run on page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', animateProgressBars);
  } else {
    animateProgressBars();
  }


  // ============================================
  // Form Validation (Basic)
  // ============================================
  
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const requiredFields = form.querySelectorAll('[required]');
      let isValid = true;

      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          field.classList.add('error');
        } else {
          field.classList.remove('error');
        }
      });

      if (isValid) {
        console.log('Form submitted:', new FormData(form));
        // Future: Handle form submission
      }
    });
  });


  // ============================================
  // Utility Functions
  // ============================================
  
  /**
   * Debounce function - limits how often a function can fire
   * @param {Function} func - Function to debounce
   * @param {number} wait - Wait time in milliseconds
   * @returns {Function} Debounced function
   */
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  /**
   * Format file size
   * @param {number} bytes - Size in bytes
   * @returns {string} Formatted size string
   */
  function formatFileSize(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }

  /**
   * Format date relative to now
   * @param {Date} date - Date to format
   * @returns {string} Formatted date string
   */
  function formatRelativeDate(date) {
    const now = new Date();
    const diff = now - date;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 7) {
      return date.toLocaleDateString();
    } else if (days > 0) {
      return days + ' day' + (days > 1 ? 's' : '') + ' ago';
    } else if (hours > 0) {
      return hours + ' hour' + (hours > 1 ? 's' : '') + ' ago';
    } else if (minutes > 0) {
      return minutes + ' minute' + (minutes > 1 ? 's' : '') + ' ago';
    } else {
      return 'Just now';
    }
  }

  // Expose utilities globally if needed
  window.CloudPanel = {
    formatFileSize,
    formatRelativeDate,
    toggleSidebar,
    closeSidebar
  };

})();

