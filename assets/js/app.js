/**
 * SANAD - Main Application JavaScript
 * Butcher Shop Financial Management System
 */

// ===========================================
// GLOBAL STATE & CONFIGURATION
// ===========================================
const App = {
  currentLang: 'ar',
  currentDir: 'rtl',
  currentTheme: 'light',
  apiBaseUrl: '/assets/data', // For loading sample data

  // Translation strings
  strings: {
    ar: {
      // Common
      loading: 'جاري التحميل...',
      error: 'حدث خطأ',
      success: 'تم بنجاح',
      save: 'حفظ',
      cancel: 'إلغاء',
      delete: 'حذف',
      edit: 'تعديل',
      view: 'عرض',
      search: 'بحث',
      filter: 'تصفية',
      clear: 'مسح',
      add: 'إضافة',
      noData: 'لا توجد بيانات',
      confirmDelete: 'هل أنت متأكد من الحذف؟',
      // Navigation
      dashboard: 'لوحة التحكم',
      suppliers: 'الموردين',
      expenses: 'المشتريات',
      sales: 'المبيعات',
      debts: 'الديون',
      settings: 'الإعدادات',
      // Forms
      required: 'حقل مطلوب',
      invalidEmail: 'بريد إلكتروني غير صالح',
      invalidNumber: 'رقم غير صالح'
    },
    en: {
      // Common
      loading: 'Loading...',
      error: 'An error occurred',
      success: 'Success',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      view: 'View',
      search: 'Search',
      filter: 'Filter',
      clear: 'Clear',
      add: 'Add',
      noData: 'No data available',
      confirmDelete: 'Are you sure you want to delete?',
      // Navigation
      dashboard: 'Dashboard',
      suppliers: 'Suppliers',
      expenses: 'Expenses',
      sales: 'Sales',
      debts: 'Debts',
      settings: 'Settings',
      // Forms
      required: 'This field is required',
      invalidEmail: 'Invalid email',
      invalidNumber: 'Invalid number'
    }
  }
};

// ===========================================
// INITIALIZATION
// ===========================================
document.addEventListener('DOMContentLoaded', function() {
  // Load saved preferences
  loadPreferences();

  // Load partials (header, footer)
  loadPartials();

  // Initialize language toggle
  initLanguageToggle();

  // Initialize theme toggle
  initThemeToggle();

  // Initialize breadcrumbs
  initBreadcrumbs();

  // Initialize tooltips and popovers
  initBootstrapComponents();

  // Set active nav item
  setActiveNavItem();

  console.log('Sanad App Initialized');
});

// ===========================================
// PREFERENCES MANAGEMENT
// ===========================================
function loadPreferences() {
  // Load language preference
  const savedLang = localStorage.getItem('sanad_lang') || 'ar';
  const savedDir = localStorage.getItem('sanad_dir') || 'rtl';
  const savedTheme = localStorage.getItem('sanad_theme') || 'light';

  App.currentLang = savedLang;
  App.currentDir = savedDir;
  App.currentTheme = savedTheme;

  // Apply settings
  document.documentElement.setAttribute('lang', savedLang);
  document.documentElement.setAttribute('dir', savedDir);
  document.documentElement.setAttribute('data-theme', savedTheme);
}

function savePreferences() {
  localStorage.setItem('sanad_lang', App.currentLang);
  localStorage.setItem('sanad_dir', App.currentDir);
  localStorage.setItem('sanad_theme', App.currentTheme);
}

// ===========================================
// PARTIALS LOADER
// ===========================================
async function loadPartials() {
  const headerContainer = document.getElementById('header-container');
  const footerContainer = document.getElementById('footer-container');

  try {
    // Determine the correct path depth based on current location
    const pathDepth = getPathDepth();
    const basePath = '../'.repeat(pathDepth);

    // Load header
    if (headerContainer) {
      const headerResponse = await fetch(`${basePath}partials/header.html`);
      if (headerResponse.ok) {
        headerContainer.innerHTML = await headerResponse.text();
        // Re-initialize language toggle after header loads
        initLanguageToggle();
        setActiveNavItem();
      }
    }

    // Load footer
    if (footerContainer) {
      const footerResponse = await fetch(`${basePath}partials/footer.html`);
      if (footerResponse.ok) {
        footerContainer.innerHTML = await footerResponse.text();
      }
    }

    // Update all translatable text
    updateLanguage();
  } catch (error) {
    console.error('Error loading partials:', error);
  }
}

function getPathDepth() {
  const path = window.location.pathname;
  // Count the number of '/' to determine depth
  const depth = (path.match(/\//g) || []).length - 1;
  return depth > 0 ? depth : 0;
}

// ===========================================
// LANGUAGE TOGGLE
// ===========================================
function initLanguageToggle() {
  const langToggleBtn = document.getElementById('langToggle');

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', toggleLanguage);
  }

  // Update current language display
  updateLanguage();
}

function toggleLanguage() {
  // Toggle between Arabic and English
  if (App.currentLang === 'ar') {
    App.currentLang = 'en';
    App.currentDir = 'ltr';
  } else {
    App.currentLang = 'ar';
    App.currentDir = 'rtl';
  }

  // Apply changes
  document.documentElement.setAttribute('lang', App.currentLang);
  document.documentElement.setAttribute('dir', App.currentDir);

  // Save preferences
  savePreferences();

  // Update all translatable text
  updateLanguage();

  // Show success toast
  showToast(App.strings[App.currentLang].success, 'Language updated successfully');
}

function updateLanguage() {
  const lang = App.currentLang;

  // Update all elements with data-ar and data-en attributes
  document.querySelectorAll('[data-ar][data-en]').forEach(element => {
    const text = element.getAttribute(`data-${lang}`);
    if (text) {
      // For input placeholders
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        element.setAttribute('placeholder', text);
      } else if (element.classList.contains('nav-text') ||
                 element.classList.contains('dropdown-text')) {
        // For nav and dropdown text
        element.textContent = text;
      } else {
        // For all other elements
        element.textContent = text;
      }
    }
  });

  // Update current language button text
  const currentLangEl = document.getElementById('currentLang');
  if (currentLangEl) {
    currentLangEl.textContent = lang === 'ar' ? 'العربية' : 'English';
  }
}

// ===========================================
// THEME TOGGLE
// ===========================================
function initThemeToggle() {
  // This can be triggered from settings page
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('change', function() {
      App.currentTheme = this.checked ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', App.currentTheme);
      savePreferences();
    });

    // Set initial state
    themeToggle.checked = App.currentTheme === 'dark';
  }
}

// ===========================================
// BREADCRUMBS
// ===========================================
function initBreadcrumbs() {
  const breadcrumb = document.getElementById('breadcrumb');
  if (!breadcrumb) return;

  const path = window.location.pathname;
  const pathParts = path.split('/').filter(part => part && part !== 'index.html');

  let breadcrumbHTML = `
    <li class="breadcrumb-item">
      <a href="/index.html">${App.strings[App.currentLang].dashboard}</a>
    </li>
  `;

  let currentPath = '';
  pathParts.forEach((part, index) => {
    currentPath += '/' + part;
    const isLast = index === pathParts.length - 1;
    const partName = part.replace('.html', '').replace(/-/g, ' ');
    const capitalizedPart = partName.charAt(0).toUpperCase() + partName.slice(1);

    if (isLast) {
      breadcrumbHTML += `<li class="breadcrumb-item active" aria-current="page">${capitalizedPart}</li>`;
    } else {
      breadcrumbHTML += `<li class="breadcrumb-item"><a href="${currentPath}">${capitalizedPart}</a></li>`;
    }
  });

  breadcrumb.innerHTML = breadcrumbHTML;
}

// ===========================================
// ACTIVE NAV ITEM
// ===========================================
function setActiveNavItem() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && currentPath.includes(href.replace(/^\//, ''))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// ===========================================
// BOOTSTRAP COMPONENTS INITIALIZATION
// ===========================================
function initBootstrapComponents() {
  // Initialize all tooltips
  const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });

  // Initialize all popovers
  const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
  popoverTriggerList.map(function (popoverTriggerEl) {
    return new bootstrap.Popover(popoverTriggerEl);
  });
}

// ===========================================
// TOAST NOTIFICATIONS
// ===========================================
function showToast(title, message, type = 'success') {
  const toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) return;

  const toastId = 'toast-' + Date.now();
  const iconMap = {
    success: 'bi-check-circle-fill text-success',
    error: 'bi-x-circle-fill text-danger',
    warning: 'bi-exclamation-triangle-fill text-warning',
    info: 'bi-info-circle-fill text-info'
  };

  const toastHTML = `
    <div id="${toastId}" class="toast" role="alert" aria-live="assertive" aria-atomic="true">
      <div class="toast-header">
        <i class="bi ${iconMap[type]} me-2"></i>
        <strong class="me-auto">${title}</strong>
        <small class="text-muted">now</small>
        <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
      <div class="toast-body">
        ${message}
      </div>
    </div>
  `;

  toastContainer.insertAdjacentHTML('beforeend', toastHTML);

  const toastElement = document.getElementById(toastId);
  const toast = new bootstrap.Toast(toastElement, { autohide: true, delay: 3000 });
  toast.show();

  // Remove toast element after it's hidden
  toastElement.addEventListener('hidden.bs.toast', function() {
    toastElement.remove();
  });
}

// ===========================================
// MODAL HELPERS
// ===========================================
function showModal(modalId) {
  const modalElement = document.getElementById(modalId);
  if (modalElement) {
    const modal = new bootstrap.Modal(modalElement);
    modal.show();
  }
}

function hideModal(modalId) {
  const modalElement = document.getElementById(modalId);
  if (modalElement) {
    const modal = bootstrap.Modal.getInstance(modalElement);
    if (modal) {
      modal.hide();
    }
  }
}

// ===========================================
// CONFIRM DIALOG
// ===========================================
function showConfirmDialog(title, message, onConfirm) {
  const confirmModalHTML = `
    <div class="modal fade" id="confirmModal" tabindex="-1" aria-labelledby="confirmModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="confirmModalLabel">${title}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            ${message}
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">${App.strings[App.currentLang].cancel}</button>
            <button type="button" class="btn btn-danger" id="confirmBtn">${App.strings[App.currentLang].delete}</button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Remove existing modal if present
  const existingModal = document.getElementById('confirmModal');
  if (existingModal) {
    existingModal.remove();
  }

  // Add modal to body
  document.body.insertAdjacentHTML('beforeend', confirmModalHTML);

  const modal = new bootstrap.Modal(document.getElementById('confirmModal'));

  document.getElementById('confirmBtn').addEventListener('click', function() {
    onConfirm();
    modal.hide();
  });

  modal.show();

  // Clean up after modal is hidden
  document.getElementById('confirmModal').addEventListener('hidden.bs.modal', function() {
    this.remove();
  });
}

// ===========================================
// FORM VALIDATION
// ===========================================
function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;

  let isValid = true;
  const requiredFields = form.querySelectorAll('[required]');

  requiredFields.forEach(field => {
    const value = field.value.trim();
    const feedbackEl = field.nextElementSibling;

    if (!value) {
      isValid = false;
      field.classList.add('is-invalid');
      if (feedbackEl && feedbackEl.classList.contains('invalid-feedback')) {
        feedbackEl.textContent = App.strings[App.currentLang].required;
      }
    } else {
      field.classList.remove('is-invalid');
      field.classList.add('is-valid');

      // Additional validation for specific field types
      if (field.type === 'email' && !isValidEmail(value)) {
        isValid = false;
        field.classList.add('is-invalid');
        field.classList.remove('is-valid');
        if (feedbackEl) {
          feedbackEl.textContent = App.strings[App.currentLang].invalidEmail;
        }
      }

      if (field.type === 'number' && isNaN(value)) {
        isValid = false;
        field.classList.add('is-invalid');
        field.classList.remove('is-valid');
        if (feedbackEl) {
          feedbackEl.textContent = App.strings[App.currentLang].invalidNumber;
        }
      }
    }
  });

  return isValid;
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Clear validation on input
document.addEventListener('input', function(e) {
  if (e.target.classList.contains('is-invalid')) {
    e.target.classList.remove('is-invalid');
  }
});

// ===========================================
// TABLE PAGINATION
// ===========================================
class TablePagination {
  constructor(tableId, data, renderFunction, itemsPerPage = 50) {
    this.tableId = tableId;
    this.data = data;
    this.renderFunction = renderFunction;
    this.itemsPerPage = itemsPerPage;
    this.currentPage = 1;
    this.filteredData = [...data];

    this.init();
  }

  init() {
    this.render();
    this.renderPagination();
  }

  filter(searchTerm, searchFields = []) {
    if (!searchTerm) {
      this.filteredData = [...this.data];
    } else {
      this.filteredData = this.data.filter(item => {
        return searchFields.some(field => {
          const value = item[field];
          if (value) {
            return value.toString().toLowerCase().includes(searchTerm.toLowerCase());
          }
          return false;
        });
      });
    }

    this.currentPage = 1;
    this.render();
    this.renderPagination();
  }

  sort(field, ascending = true) {
    this.filteredData.sort((a, b) => {
      const aVal = a[field];
      const bVal = b[field];

      if (aVal < bVal) return ascending ? -1 : 1;
      if (aVal > bVal) return ascending ? 1 : -1;
      return 0;
    });

    this.render();
  }

  goToPage(page) {
    const totalPages = Math.ceil(this.filteredData.length / this.itemsPerPage);
    if (page < 1 || page > totalPages) return;

    this.currentPage = page;
    this.render();
    this.renderPagination();
  }

  render() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    const pageData = this.filteredData.slice(start, end);

    this.renderFunction(pageData);
  }

  renderPagination() {
    const totalPages = Math.ceil(this.filteredData.length / this.itemsPerPage);
    const paginationContainer = document.getElementById(`${this.tableId}-pagination`);

    if (!paginationContainer) return;

    if (totalPages <= 1) {
      paginationContainer.innerHTML = '';
      return;
    }

    let paginationHTML = '<nav aria-label="Table pagination"><ul class="pagination justify-content-center">';

    // Previous button
    paginationHTML += `
      <li class="page-item ${this.currentPage === 1 ? 'disabled' : ''}">
        <a class="page-link" href="#" data-page="${this.currentPage - 1}" aria-label="Previous">
          <span aria-hidden="true">&laquo;</span>
        </a>
      </li>
    `;

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= this.currentPage - 2 && i <= this.currentPage + 2)) {
        paginationHTML += `
          <li class="page-item ${i === this.currentPage ? 'active' : ''}">
            <a class="page-link" href="#" data-page="${i}">${i}</a>
          </li>
        `;
      } else if (i === this.currentPage - 3 || i === this.currentPage + 3) {
        paginationHTML += '<li class="page-item disabled"><span class="page-link">...</span></li>';
      }
    }

    // Next button
    paginationHTML += `
      <li class="page-item ${this.currentPage === totalPages ? 'disabled' : ''}">
        <a class="page-link" href="#" data-page="${this.currentPage + 1}" aria-label="Next">
          <span aria-hidden="true">&raquo;</span>
        </a>
      </li>
    `;

    paginationHTML += '</ul></nav>';
    paginationContainer.innerHTML = paginationHTML;

    // Attach event listeners
    paginationContainer.querySelectorAll('.page-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = parseInt(e.currentTarget.getAttribute('data-page'));
        if (!isNaN(page)) {
          this.goToPage(page);
        }
      });
    });
  }
}

// ===========================================
// DATA LOADING HELPERS
// ===========================================
async function loadSampleData(filename) {
  try {
    const pathDepth = getPathDepth();
    const basePath = '../'.repeat(pathDepth);
    const response = await fetch(`${basePath}assets/data/${filename}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error loading sample data:', error);
    return null;
  }
}

// ===========================================
// LOADING STATE
// ===========================================
function showLoading(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <div class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">${App.strings[App.currentLang].loading}</span>
      </div>
      <p class="mt-3">${App.strings[App.currentLang].loading}</p>
    </div>
  `;
}

function showEmptyState(containerId, message, icon = 'bi-inbox') {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <div class="empty-state">
      <div class="empty-state-icon">
        <i class="bi ${icon}"></i>
      </div>
      <h3 class="empty-state-title">${App.strings[App.currentLang].noData}</h3>
      <p class="empty-state-description">${message}</p>
    </div>
  `;
}

function showErrorState(containerId, message) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <div class="error-state">
      <div class="error-state-icon">
        <i class="bi bi-exclamation-triangle"></i>
      </div>
      <h3>${App.strings[App.currentLang].error}</h3>
      <p>${message}</p>
    </div>
  `;
}

// ===========================================
// UTILITY FUNCTIONS
// ===========================================
function formatCurrency(amount) {
  return new Intl.NumberFormat(App.currentLang === 'ar' ? 'ar-SA' : 'en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat(App.currentLang === 'ar' ? 'ar-SA' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
}

function formatDateShort(dateString) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat(App.currentLang === 'ar' ? 'ar-SA' : 'en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(date);
}

// ===========================================
// EXPORT FUNCTIONS TO GLOBAL SCOPE
// ===========================================
window.App = App;
window.showToast = showToast;
window.showModal = showModal;
window.hideModal = hideModal;
window.showConfirmDialog = showConfirmDialog;
window.validateForm = validateForm;
window.TablePagination = TablePagination;
window.loadSampleData = loadSampleData;
window.showLoading = showLoading;
window.showEmptyState = showEmptyState;
window.showErrorState = showErrorState;
window.formatCurrency = formatCurrency;
window.formatDate = formatDate;
window.formatDateShort = formatDateShort;
window.toggleLanguage = toggleLanguage;
