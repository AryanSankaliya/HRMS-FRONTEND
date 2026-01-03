import axios from 'axios';

// Base URL - Change this to your backend URL
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('dayflow_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Handle network errors
    if (error.code === 'ERR_NETWORK' || error.code === 'ECONNREFUSED') {
      console.error('Network error - Backend might be down');
      return Promise.reject({
        success: false,
        message: 'Cannot connect to server. Please check your connection.',
        error: error.message
      });
    }

    // Handle authentication errors
    if (error.response?.status === 401) {
      localStorage.removeItem('dayflow_token');
      localStorage.removeItem('dayflow_user');
      window.location.href = '/login';
    }

    // Handle other errors
    const errorData = error.response?.data || {
      success: false,
      message: 'An unexpected error occurred',
      error: error.message
    };

    return Promise.reject(errorData);
  }
);

// Mock data for development
const mockData = {
  users: [
    {
      id: 1,
      name: 'John Doe',
      email: 'employee@dayflow.com',
      role: 'employee',
      department: 'Engineering',
      position: 'Software Developer'
    },
    {
      id: 2,
      name: 'Admin User',
      email: 'admin@dayflow.com',
      role: 'admin',
      department: 'HR',
      position: 'HR Manager'
    }
  ],
  attendance: [
    { id: 1, date: '2024-03-01', status: 'present', checkIn: '09:00', checkOut: '18:00' },
    { id: 2, date: '2024-03-02', status: 'present', checkIn: '09:15', checkOut: '17:45' },
  ],
  leaves: [
    { id: 1, type: 'Paid Leave', startDate: '2024-03-10', endDate: '2024-03-12', status: 'approved' },
    { id: 2, type: 'Sick Leave', startDate: '2024-03-15', endDate: '2024-03-15', status: 'pending' },
  ],
  payroll: [
    { id: 1, month: 'March 2024', netSalary: 63000, status: 'paid' },
    { id: 2, month: 'February 2024', netSalary: 63000, status: 'paid' },
  ]
};

// Auth APIs
export const authAPI = {
  login: (email, password) => {
    // For development, use mock login
    const user = mockData.users.find(u => u.email === email);
    if (user) {
      const token = 'mock-jwt-token-' + Date.now();
      localStorage.setItem('dayflow_token', token);
      localStorage.setItem('dayflow_user', JSON.stringify(user));
      
      return Promise.resolve({
        success: true,
        data: {
          token,
          user
        }
      });
    }
    
    return Promise.reject({
      success: false,
      message: 'Invalid credentials'
    });
  },
  
  logout: () => {
    localStorage.removeItem('dayflow_token');
    localStorage.removeItem('dayflow_user');
    return Promise.resolve({ success: true });
  },
  
  getProfile: () => {
    const user = JSON.parse(localStorage.getItem('dayflow_user') || 'null');
    if (user) {
      return Promise.resolve({
        success: true,
        data: user
      });
    }
    return Promise.reject({
      success: false,
      message: 'Not authenticated'
    });
  },
  
  register: (data) => api.post('/auth/register', data)
};

// User APIs
export const userAPI = {
  getUsers: () => Promise.resolve({ success: true, data: mockData.users }),
  getUser: (id) => {
    const user = mockData.users.find(u => u.id === id);
    if (user) {
      return Promise.resolve({ success: true, data: user });
    }
    return Promise.reject({ success: false, message: 'User not found' });
  },
  updateUser: (id, data) => api.put(`/users/${id}`, data),
  deleteUser: (id) => api.delete(`/users/${id}`)
};

// Attendance APIs
export const attendanceAPI = {
  checkIn: () => api.post('/attendance/check-in'),
  checkOut: () => api.post('/attendance/check-out'),
  getAttendance: () => Promise.resolve({ success: true, data: mockData.attendance }),
  getAttendanceSummary: () => Promise.resolve({
    success: true,
    data: {
      present: 18,
      absent: 2,
      halfDay: 3,
      late: 4,
      totalHours: 144.5
    }
  })
};

// Leave APIs
export const leaveAPI = {
  applyLeave: (data) => {
    console.log('Leave application:', data);
    return Promise.resolve({ 
      success: true, 
      message: 'Leave application submitted successfully' 
    });
  },
  getLeaves: () => Promise.resolve({ success: true, data: mockData.leaves }),
  getLeaveBalance: () => Promise.resolve({
    success: true,
    data: {
      paid: { total: 20, used: 8, remaining: 12 },
      sick: { total: 12, used: 3, remaining: 9 },
      casual: { total: 8, used: 5, remaining: 3 }
    }
  }),
  approveLeave: (id) => api.put(`/leave/${id}/approve`),
  rejectLeave: (id) => api.put(`/leave/${id}/reject`)
};

// Payroll APIs
export const payrollAPI = {
  getPayroll: () => Promise.resolve({ success: true, data: mockData.payroll }),
  getPayslip: (id) => {
    const payroll = mockData.payroll.find(p => p.id === id);
    if (payroll) {
      return Promise.resolve({
        success: true,
        data: {
          ...payroll,
          earnings: [
            { component: 'Basic Salary', amount: 60000 },
            { component: 'HRA', amount: 12000 },
            { component: 'Conveyance', amount: 3000 },
          ],
          deductions: [
            { component: 'PF', amount: 2400 },
            { component: 'Tax', amount: 6000 },
          ],
          netSalary: 66600
        }
      });
    }
    return Promise.reject({ success: false, message: 'Payslip not found' });
  },
  generatePayroll: (data) => api.post('/payroll/generate', data)
};

// Admin APIs
export const adminAPI = {
  getDashboard: () => Promise.resolve({
    success: true,
    data: {
      stats: {
        totalEmployees: 147,
        pendingApprovals: 8,
        monthlyPayroll: '$245,800',
        activeToday: 132
      }
    }
  }),
  getReports: (type) => Promise.resolve({
    success: true,
    data: [],
    message: `Report for ${type}`
  })
};

export default api;