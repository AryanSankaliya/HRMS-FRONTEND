import dayjs from 'dayjs';

// Format date
export const formatDate = (date, format = 'DD MMM YYYY') => {
  if (!date) return '';
  return dayjs(date).format(format);
};

// Format currency
export const formatCurrency = (amount, currency = '₹') => {
  if (amount === null || amount === undefined) return '';
  return `${currency}${amount.toLocaleString('en-IN')}`;
};

// Calculate work hours
export const calculateWorkHours = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;
  
  const start = dayjs(checkIn);
  const end = dayjs(checkOut);
  const diffHours = end.diff(start, 'hour', true);
  
  return Math.round(diffHours * 10) / 10; // Round to 1 decimal
};

// Calculate leave days
export const calculateLeaveDays = (startDate, endDate) => {
  if (!startDate || !endDate) return 0;
  
  const start = dayjs(startDate);
  const end = dayjs(endDate);
  return end.diff(start, 'day') + 1;
};

// Get status color
export const getStatusColor = (status) => {
  const colors = {
    // Attendance
    present: 'success',
    absent: 'error',
    'half-day': 'warning',
    leave: 'info',
    weekend: 'default',
    
    // Leave
    approved: 'success',
    pending: 'warning',
    rejected: 'error',
    cancelled: 'default',
    
    // Payroll
    paid: 'success',
    // pending: 'warning',
    processed: 'info',
    failed: 'error'
  };
  
  return colors[status] || 'default';
};

// Get status icon
export const getStatusIcon = (status) => {
  const icons = {
    present: '✓',
    absent: '✗',
    'half-day': '⏳',
    approved: '✓',
    pending: '⏳',
    rejected: '✗',
    paid: '✓',
    processed: '⚙️'
  };
  
  return icons[status] || '';
};

// Validate email
export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Validate phone number
export const isValidPhone = (phone) => {
  const re = /^[\+]?[1-9][\d]{0,15}$/;
  return re.test(phone.replace(/[\s\-\(\)]/g, ''));
};

// Truncate text
export const truncateText = (text, length = 50) => {
  if (!text) return '';
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
};

// Generate random ID
export const generateId = (prefix = '') => {
  return `${prefix}${Date.now()}${Math.random().toString(36).substr(2, 9)}`;
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Sort array by key
export const sortByKey = (array, key, ascending = true) => {
  return [...array].sort((a, b) => {
    if (a[key] < b[key]) return ascending ? -1 : 1;
    if (a[key] > b[key]) return ascending ? 1 : -1;
    return 0;
  });
};

// Filter array by search term
export const filterBySearch = (array, searchTerm, keys = ['name']) => {
  if (!searchTerm) return array;
  
  const term = searchTerm.toLowerCase();
  return array.filter(item => 
    keys.some(key => 
      String(item[key]).toLowerCase().includes(term)
    )
  );
};

// Download file
export const downloadFile = (content, fileName, contentType = 'text/plain') => {
  const a = document.createElement('a');
  const file = new Blob([content], { type: contentType });
  a.href = URL.createObjectURL(file);
  a.download = fileName;
  a.click();
};

// Calculate age from date of birth
export const calculateAge = (dob) => {
  if (!dob) return null;
  const birthDate = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
};

// Get initial letters for avatar
export const getInitials = (name) => {
  if (!name) return '?';
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
};

// Check if value is empty
export const isEmpty = (value) => {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
};

// Parse query string to object
export const parseQueryString = (queryString) => {
  const params = new URLSearchParams(queryString);
  const result = {};
  
  for (const [key, value] of params.entries()) {
    result[key] = value;
  }
  
  return result;
};

// Convert object to query string
export const toQueryString = (params) => {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      searchParams.append(key, String(value));
    }
  });
  
  return searchParams.toString();
};

// Export all helpers as default
export default {
  formatDate,
  formatCurrency,
  calculateWorkHours,
  calculateLeaveDays,
  getStatusColor,
  getStatusIcon,
  isValidEmail,
  isValidPhone,
  truncateText,
  generateId,
  debounce,
  sortByKey,
  filterBySearch,
  downloadFile,
  calculateAge,
  getInitials,
  isEmpty,
  parseQueryString,
  toQueryString
};