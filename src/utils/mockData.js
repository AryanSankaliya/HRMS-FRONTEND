// Mock database
export const employees = [
  {
    id: 'EMP001',
    employeeId: 'EMP001',
    name: 'John Doe',
    email: 'employee@dayflow.com',
    department: 'Engineering',
    position: 'Software Developer',
    salary: 75000,
    joinDate: '2023-01-15',
    phone: '+1 234-567-8900',
    address: '123 Main St, City, Country',
    profilePic: 'https://i.pravatar.cc/150?img=1',
    leaveBalance: 15,
    attendanceRate: 95
  },
  {
    id: 'EMP002',
    employeeId: 'EMP002',
    name: 'Jane Smith',
    email: 'jane.smith@company.com',
    department: 'Marketing',
    position: 'Marketing Manager',
    salary: 85000,
    joinDate: '2022-03-10',
    phone: '+1 234-567-8901',
    address: '456 Oak St, City, Country',
    profilePic: 'https://i.pravatar.cc/150?img=2',
    leaveBalance: 12,
    attendanceRate: 98
  },
  {
    id: 'ADM001',
    employeeId: 'ADM001',
    name: 'Admin User',
    email: 'admin@dayflow.com',
    department: 'HR',
    position: 'HR Manager',
    salary: 95000,
    joinDate: '2022-01-01',
    phone: '+1 234-567-8902',
    address: '789 Admin St, City, Country',
    profilePic: 'https://i.pravatar.cc/150?img=3',
    leaveBalance: 20,
    attendanceRate: 100
  }
];

export const attendanceData = [
  { id: 1, employeeId: 'EMP001', date: '2024-03-01', status: 'present', checkIn: '09:00', checkOut: '18:00' },
  { id: 2, employeeId: 'EMP001', date: '2024-03-02', status: 'present', checkIn: '09:15', checkOut: '17:45' },
  { id: 3, employeeId: 'EMP001', date: '2024-03-03', status: 'half-day', checkIn: '09:00', checkOut: '13:00' },
  { id: 4, employeeId: 'EMP001', date: '2024-03-04', status: 'absent', checkIn: null, checkOut: null },
  { id: 5, employeeId: 'EMP002', date: '2024-03-01', status: 'present', checkIn: '08:45', checkOut: '17:30' },
  { id: 6, employeeId: 'ADM001', date: '2024-03-01', status: 'present', checkIn: '08:30', checkOut: '18:15' },
];

export const leaveRequests = [
  { 
    id: 1, 
    employeeId: 'EMP001', 
    employeeName: 'John Doe',
    type: 'Sick Leave', 
    startDate: '2024-03-10', 
    endDate: '2024-03-12', 
    days: 3,
    status: 'approved', 
    remarks: 'Fever and doctor appointment',
    appliedDate: '2024-03-05'
  },
  { 
    id: 2, 
    employeeId: 'EMP001', 
    employeeName: 'John Doe',
    type: 'Paid Leave', 
    startDate: '2024-03-20', 
    endDate: '2024-03-22', 
    days: 3,
    status: 'pending', 
    remarks: 'Family vacation',
    appliedDate: '2024-03-15'
  },
  { 
    id: 3, 
    employeeId: 'EMP002', 
    employeeName: 'Jane Smith',
    type: 'Unpaid Leave', 
    startDate: '2024-03-05', 
    endDate: '2024-03-06', 
    days: 2,
    status: 'rejected', 
    remarks: 'Personal work',
    appliedDate: '2024-03-01'
  },
  { 
    id: 4, 
    employeeId: 'ADM001', 
    employeeName: 'Admin User',
    type: 'Paid Leave', 
    startDate: '2024-03-25', 
    endDate: '2024-03-27', 
    days: 3,
    status: 'approved', 
    remarks: 'Conference',
    appliedDate: '2024-03-10'
  },
];

export const leaveTypes = [
  { id: 1, name: 'Paid Leave', maxDays: 20 },
  { id: 2, name: 'Sick Leave', maxDays: 15 },
  { id: 3, name: 'Unpaid Leave', maxDays: 30 },
  { id: 4, name: 'Maternity Leave', maxDays: 180 },
  { id: 5, name: 'Paternity Leave', maxDays: 30 },
];

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API functions
export const mockAPI = {
  // Authentication
  login: async (email, password) => {
    await delay(500);
    const user = employees.find(u => u.email === email);
    if (user && password === 'password123') {
      const { password: _, ...userWithoutPassword } = user;
      return { success: true, data: userWithoutPassword };
    }
    return { success: false, error: 'Invalid email or password' };
  },

  // Employee data
  getEmployees: async () => {
    await delay(300);
    return employees;
  },

  getEmployeeById: async (id) => {
    await delay(200);
    const employee = employees.find(emp => emp.id === id);
    return employee || null;
  },

  // Attendance
  getAttendance: async (employeeId) => {
    await delay(300);
    return employeeId 
      ? attendanceData.filter(a => a.employeeId === employeeId)
      : attendanceData;
  },

  checkIn: async (employeeId) => {
    await delay(200);
    return { success: true, message: 'Checked in successfully', time: new Date().toLocaleTimeString() };
  },

  checkOut: async (employeeId) => {
    await delay(200);
    return { success: true, message: 'Checked out successfully', time: new Date().toLocaleTimeString() };
  },

  // Leave management
  getLeaveRequests: async (employeeId) => {
    await delay(300);
    return employeeId
      ? leaveRequests.filter(l => l.employeeId === employeeId)
      : leaveRequests;
  },

  getLeaveTypes: async () => {
    await delay(200);
    return leaveTypes;
  },

  applyLeave: async (data) => {
    await delay(500);
    const newLeave = {
      id: Date.now(),
      ...data,
      status: 'pending',
      appliedDate: new Date().toISOString().split('T')[0]
    };
    leaveRequests.push(newLeave);
    return { success: true, data: newLeave };
  },

  updateLeaveStatus: async (id, status, remarks = '') => {
    await delay(300);
    const index = leaveRequests.findIndex(l => l.id === id);
    if (index !== -1) {
      leaveRequests[index].status = status;
      if (remarks) {
        leaveRequests[index].remarks = remarks;
      }
      return { success: true };
    }
    return { success: false, error: 'Leave request not found' };
  },

  // Employee profile
  updateEmployee: async (id, data) => {
    await delay(400);
    const index = employees.findIndex(emp => emp.id === id);
    if (index !== -1) {
      employees[index] = { ...employees[index], ...data };
      return { success: true };
    }
    return { success: false, error: 'Employee not found' };
  },

  // Payroll
  getPayrollData: async (employeeId) => {
    await delay(300);
    const employee = employees.find(emp => emp.id === employeeId);
    if (!employee) return null;

    return {
      basic: Math.round(employee.salary * 0.6),
      hra: Math.round(employee.salary * 0.2),
      conveyance: 2000,
      medical: 1250,
      specialAllowance: employee.salary - (Math.round(employee.salary * 0.6) + Math.round(employee.salary * 0.2) + 2000 + 1250),
      totalEarnings: employee.salary,
      pf: Math.round(employee.salary * 0.12),
      professionalTax: 200,
      incomeTax: Math.round(employee.salary * 0.1),
      totalDeductions: Math.round(employee.salary * 0.12) + 200 + Math.round(employee.salary * 0.1),
      netSalary: employee.salary - (Math.round(employee.salary * 0.12) + 200 + Math.round(employee.salary * 0.1)),
      bankAccount: 'XXXX-XXXX-1234',
      paymentDate: '2024-03-30'
    };
  },

  // Dashboard stats
  getDashboardStats: async (role) => {
    await delay(400);
    
    if (role === 'admin') {
      return {
        totalEmployees: employees.length,
        presentToday: attendanceData.filter(a => a.date === new Date().toISOString().split('T')[0] && a.status === 'present').length,
        pendingLeaves: leaveRequests.filter(l => l.status === 'pending').length,
        monthlyPayroll: employees.reduce((sum, emp) => sum + emp.salary, 0)
      };
    } else {
      return {
        presentDays: attendanceData.filter(a => a.status === 'present').length,
        leaveBalance: employees.find(emp => emp.email === 'employee@dayflow.com')?.leaveBalance || 12,
        nextPayday: '2024-03-30',
        pendingTasks: leaveRequests.filter(l => l.status === 'pending').length
      };
    }
  }
};

// Export default
export default mockAPI;