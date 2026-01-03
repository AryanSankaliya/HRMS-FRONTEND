// App Constants
export const APP_NAME = 'Dayflow HRMS';
export const APP_VERSION = '1.0.0';

// User Roles
export const ROLES = {
  ADMIN: 'admin',
  EMPLOYEE: 'employee',
  MANAGER: 'manager'
};

// Attendance Status
export const ATTENDANCE_STATUS = {
  PRESENT: 'present',
  ABSENT: 'absent',
  HALF_DAY: 'half-day',
  LEAVE: 'leave',
  WEEKEND: 'weekend',
  HOLIDAY: 'holiday'
};

// Leave Types
export const LEAVE_TYPES = {
  PAID: 'paid',
  SICK: 'sick',
  CASUAL: 'casual',
  MATERNITY: 'maternity',
  PATERNITY: 'paternity',
  UNPAID: 'unpaid',
  COMP_OFF: 'comp-off'
};

// Leave Status
export const LEAVE_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  CANCELLED: 'cancelled'
};

// Payroll Status
export const PAYROLL_STATUS = {
  PENDING: 'pending',
  PROCESSED: 'processed',
  PAID: 'paid',
  FAILED: 'failed'
};

// Departments
export const DEPARTMENTS = [
  'Engineering',
  'Marketing',
  'Sales',
  'Human Resources',
  'Finance',
  'Operations',
  'Information Technology',
  'Customer Support',
  'Research & Development',
  'Quality Assurance'
];

// Positions
export const POSITIONS = [
  'Software Developer',
  'Senior Software Developer',
  'Team Lead',
  'Project Manager',
  'HR Manager',
  'Sales Executive',
  'Marketing Specialist',
  'Finance Analyst',
  'System Administrator',
  'Quality Assurance Engineer'
];

// Months
export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

// Years
export const YEARS = Array.from(
  { length: 6 },
  (_, i) => new Date().getFullYear() - i
).reverse();

// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  TIMEOUT: 30000,
  MAX_RETRIES: 3
};

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'dayflow_token',
  USER: 'dayflow_user',
  THEME: 'dayflow_theme',
  LANGUAGE: 'dayflow_language'
};

// Theme Colors
export const COLORS = {
  PRIMARY: '#1976d2',
  SECONDARY: '#dc004e',
  SUCCESS: '#4caf50',
  ERROR: '#f44336',
  WARNING: '#ff9800',
  INFO: '#2196f3'
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  LIMIT_OPTIONS: [5, 10, 25, 50]
};

// Date Formats
export const DATE_FORMATS = {
  DISPLAY: 'DD MMM YYYY',
  DISPLAY_WITH_TIME: 'DD MMM YYYY, hh:mm A',
  API: 'YYYY-MM-DD',
  API_WITH_TIME: 'YYYY-MM-DDTHH:mm:ss'
};

// Salary Components
export const SALARY_COMPONENTS = {
  EARNINGS: [
    'Basic Salary',
    'House Rent Allowance',
    'Conveyance Allowance',
    'Medical Allowance',
    'Special Allowance',
    'Performance Bonus',
    'Overtime',
    'Incentives'
  ],
  DEDUCTIONS: [
    'Provident Fund',
    'Professional Tax',
    'Income Tax',
    'Health Insurance',
    'Loan Recovery',
    'Other Deductions'
  ]
};

// Export all constants as default
export default {
  APP_NAME,
  ROLES,
  ATTENDANCE_STATUS,
  LEAVE_TYPES,
  LEAVE_STATUS,
  PAYROLL_STATUS,
  DEPARTMENTS,
  POSITIONS,
  MONTHS,
  YEARS,
  API_CONFIG,
  STORAGE_KEYS,
  COLORS,
  PAGINATION,
  DATE_FORMATS,
  SALARY_COMPONENTS
};