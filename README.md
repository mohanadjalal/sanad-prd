# Sanad - Butcher Shop Financial Management System

A complete, production-quality, responsive website built with HTML5, Bootstrap 5.3, and vanilla JavaScript. Designed specifically for butcher shop operations with full Arabic/English language support and RTL/LTR text direction.

## Features

- **Multi-language Support**: Arabic (default) and English with seamless toggle
- **RTL/LTR Support**: Proper right-to-left and left-to-right text direction
- **Responsive Design**: Mobile-first, works on all devices
- **Modern UI**: Clean, intuitive interface with Bootstrap 5.3
- **Accessibility**: WCAG-AA compliant with proper ARIA labels
- **No Framework Dependencies**: Pure vanilla JavaScript, no React/Vue/jQuery

## Project Structure

```
sanad-app/
├── index.html                      # Dashboard (Monthly/Daily Reports)
├── auth/
│   ├── login.html                 # Login page
│   ├── register.html              # Registration page
│   └── forgot-password.html       # Password reset page
├── pages/
│   ├── suppliers/
│   │   ├── index.html            # Suppliers list
│   │   ├── add.html              # Add supplier form
│   │   ├── edit.html             # Edit supplier form
│   │   └── profile.html          # Supplier profile & history
│   ├── expenses/
│   │   ├── index.html            # Expenses/purchases list
│   │   ├── add.html              # Add purchase form
│   │   └── edit.html             # Edit purchase form
│   ├── sales/
│   │   └── index.html            # Sales list with quick-add modal
│   ├── debt/
│   │   └── index.html            # Debt list with quick-add modal
│   └── settings/
│       └── index.html            # User settings
├── partials/
│   ├── header.html               # Top navigation bar
│   └── footer.html               # Footer with toast container
├── assets/
│   ├── css/
│   │   └── custom.css            # Custom styles with CSS variables
│   ├── js/
│   │   └── app.js                # Main application JavaScript
│   ├── img/                      # Images (placeholder directory)
│   └── data/
│       └── sample.json           # Sample data for demo
└── README.md                      # This file
```

## How to Run Locally

### Option 1: Using a Local Web Server (Recommended)

The application uses `fetch()` to load partials and data, which requires a web server due to CORS restrictions.

**Using Python:**
```bash
cd sanad-app
python -m http.server 8000
# Or for Python 2:
python -m SimpleHTTPServer 8000
```

**Using Node.js (http-server):**
```bash
npm install -g http-server
cd sanad-app
http-server -p 8000
```

**Using PHP:**
```bash
cd sanad-app
php -S localhost:8000
```

Then open your browser and navigate to:
```
http://localhost:8000/auth/login.html
```

### Option 2: Using VS Code Live Server

1. Install the "Live Server" extension in VS Code
2. Right-click on `auth/login.html`
3. Select "Open with Live Server"

### Default Login Credentials

For demo purposes, any username/password combination will work.

## Key Features Implemented

### 1. Language Toggle (Arabic/English)
- Click the language toggle button in the navigation bar
- Automatically switches all UI text
- Saves preference in localStorage

### 2. RTL/LTR Support
- Proper right-to-left layout for Arabic
- Icon mirroring in RTL mode
- All spacing and alignment adjusted

### 3. Dashboard
- Monthly and daily financial reports
- Tabbed interface for different expense categories
- Real-time profit/loss calculations
- Summary cards with color coding

### 4. Suppliers Module
- List, add, edit, and view supplier profiles
- Track outstanding balances
- View purchase history per supplier
- Search and pagination

### 5. Expenses/Purchases Module
- Support for 5 expense types:
  - Sheep (managed inventory)
  - Calves (managed inventory)
  - Turkey (managed inventory)
  - Shop Needs (non-inventory)
  - Goods (non-inventory)
- Dynamic form that adapts based on purchase type
- Auto-calculation of totals

### 6. Sales Module
- Quick-add modal for fast entry
- Daily total calculations
- Date range filtering

### 7. Debt Management
- Track personal debts separately
- Support for positive (owed) and negative (receivable) amounts
- Quick-add modal

### 8. Settings
- Profile management
- Password change
- Language selection
- Theme toggle (light/dark)
- RTL/LTR direction switch

## How to Add New Pages

### Step 1: Create HTML File

Create a new HTML file in the appropriate directory:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Title - سند</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css">
  <link rel="stylesheet" href="../../assets/css/custom.css">
</head>
<body>
  <!-- Header -->
  <div id="header-container"></div>

  <!-- Main Content -->
  <main id="main-content" role="main">
    <div class="container-fluid">
      <!-- Your content here -->
    </div>
  </main>

  <!-- Footer -->
  <div id="footer-container"></div>

  <!-- Scripts -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
  <script src="../../assets/js/app.js"></script>
  <script>
    // Your page-specific JavaScript
  </script>
</body>
</html>
```

### Step 2: Add Bilingual Attributes

Use `data-ar` and `data-en` attributes for translatable content:

```html
<h1 data-en="My Page" data-ar="صفحتي">صفحتي</h1>
<button data-en="Save" data-ar="حفظ">حفظ</button>
```

### Step 3: Use Utility Classes

Leverage the provided utility classes in `custom.css`:

```html
<!-- Card Section -->
<div class="card-section">
  <div class="card-section-header">
    <h2 class="card-section-title">Title</h2>
  </div>
  <!-- Content -->
</div>

<!-- Form Grid -->
<div class="form-grid">
  <div>
    <label class="form-label required">Field</label>
    <input type="text" class="form-control">
  </div>
</div>

<!-- Empty State -->
<div class="empty-state">
  <div class="empty-state-icon"><i class="bi bi-inbox"></i></div>
  <h3 class="empty-state-title">No Data</h3>
  <p class="empty-state-description">Description here</p>
</div>

<!-- Loading State -->
<div id="myContainer"></div>
<script>
  showLoading('myContainer');
</script>
```

## How to Add New Components

### Adding a Modal

```html
<!-- Trigger Button -->
<button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#myModal">
  Open Modal
</button>

<!-- Modal -->
<div class="modal fade" id="myModal" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Modal Title</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
      </div>
      <div class="modal-body">
        <!-- Modal content -->
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
        <button type="button" class="btn btn-primary">Save</button>
      </div>
    </div>
  </div>
</div>
```

### Using JavaScript Helpers

```javascript
// Show toast notification
showToast('Success', 'Operation completed successfully', 'success');
showToast('Error', 'Something went wrong', 'error');

// Show/hide modals
showModal('myModal');
hideModal('myModal');

// Confirm dialog
showConfirmDialog('Delete Item', 'Are you sure?', function() {
  // Handle confirmation
});

// Form validation
if (validateForm('myForm')) {
  // Form is valid
}

// Format currency
const formatted = formatCurrency(12345.67); // Returns "12,345.67"

// Format dates
const date = formatDate('2025-10-21'); // Returns localized date
const shortDate = formatDateShort('2025-10-21'); // Returns "10/21/2025"

// Load sample data
const data = await loadSampleData('sample.json');

// Show loading/empty/error states
showLoading('containerId');
showEmptyState('containerId', 'No items found');
showErrorState('containerId', 'Failed to load data');

// Table pagination
const pagination = new TablePagination(
  'myTable',           // Table ID
  data,                // Array of data
  renderFunction,      // Function to render rows
  20                   // Items per page
);

// Filter table
pagination.filter('search term', ['field1', 'field2']);

// Sort table
pagination.sort('fieldName', true); // true = ascending
```

### Adding Form Validation

```html
<form id="myForm">
  <div class="mb-3">
    <label class="form-label required">Name</label>
    <input type="text" class="form-control" required>
    <div class="invalid-feedback">Please enter a name</div>
  </div>
  <button type="submit" class="btn btn-primary">Submit</button>
</form>

<script>
document.getElementById('myForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  if (validateForm('myForm')) {
    // Form is valid, proceed with submission
    showToast('Success', 'Form submitted successfully', 'success');
  }
});
</script>
```

## Customization

### Changing Colors

Edit the CSS variables in `assets/css/custom.css`:

```css
:root {
  --primary: #0d6efd;        /* Primary color */
  --secondary: #6c757d;      /* Secondary color */
  --success: #198754;        /* Success color */
  --danger: #dc3545;         /* Danger/error color */
  --bg-body: #f8f9fa;        /* Body background */
  --text-primary: #212529;   /* Primary text color */
}
```

### Adding New Translations

Edit the strings object in `assets/js/app.js`:

```javascript
const App = {
  strings: {
    ar: {
      myNewString: 'النص بالعربية'
    },
    en: {
      myNewString: 'Text in English'
    }
  }
};
```

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- **HTML5**: Semantic markup with ARIA labels
- **CSS3**: CSS Grid, Flexbox, CSS Variables
- **Bootstrap 5.3**: UI framework (via CDN)
- **Bootstrap Icons 1.11**: Icon library (via CDN)
- **Vanilla JavaScript**: No frameworks or libraries
- **LocalStorage API**: For persisting user preferences

## API Integration Notes

This is a static demo with sample data. To connect to a real backend:

1. Replace `loadSampleData()` calls with actual API calls:

```javascript
// Instead of:
const data = await loadSampleData('sample.json');

// Use:
const response = await fetch('https://your-api.com/suppliers');
const data = await response.json();
```

2. Update form submissions to POST to your API:

```javascript
document.getElementById('myForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById('name').value,
    // ... other fields
  };
  
  const response = await fetch('https://your-api.com/suppliers', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData)
  });
  
  if (response.ok) {
    showToast('Success', 'Supplier added successfully', 'success');
  }
});
```

## Production Deployment Checklist

- [ ] Replace CDN links with local files for offline support
- [ ] Minify CSS and JavaScript files
- [ ] Optimize images
- [ ] Set up proper authentication system
- [ ] Implement real API integration
- [ ] Add proper error handling
- [ ] Set up SSL certificate
- [ ] Configure CSP headers
- [ ] Add analytics (if needed)
- [ ] Test on all target browsers
- [ ] Test accessibility with screen readers
- [ ] Set up automated backups

## License

This project is created for Sanad Butcher Shop Financial Management System.

## Support

For issues or questions, please contact the development team.

---

**Version**: 1.0  
**Last Updated**: October 21, 2025  
**Built with**: HTML5, Bootstrap 5.3, Vanilla JavaScript
