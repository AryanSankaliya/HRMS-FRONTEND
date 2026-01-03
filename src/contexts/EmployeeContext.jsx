import { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

const EmployeeContext = createContext(null);

export const EmployeeProvider = ({ children }) => {
  const { user } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [loading, setLoading] = useState(false);

  // Mock employees data
  const mockEmployees = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@dayflow.com',
      employeeId: 'EMP001',
      department: 'Engineering',
      position: 'Senior Software Developer',
      phone: '+1 (555) 123-4567',
      joinDate: '2022-03-15',
      salary: 85000,
      status: 'active',
      profilePic: 'https://i.pravatar.cc/150?img=1'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@dayflow.com',
      employeeId: 'EMP002',
      department: 'Marketing',
      position: 'Marketing Manager',
      phone: '+1 (555) 987-6543',
      joinDate: '2021-06-20',
      salary: 75000,
      status: 'active',
      profilePic: 'https://i.pravatar.cc/150?img=2'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@dayflow.com',
      employeeId: 'EMP003',
      department: 'Sales',
      position: 'Sales Executive',
      phone: '+1 (555) 456-7890',
      joinDate: '2023-01-10',
      salary: 65000,
      status: 'active',
      profilePic: 'https://i.pravatar.cc/150?img=3'
    },
  ];

  useEffect(() => {
    // In real app, fetch from API
    setEmployees(mockEmployees);
    
    // Select first employee by default (optional - to use setSelectedEmployee)
    if (mockEmployees.length > 0) {
      setSelectedEmployee(mockEmployees[0]);
    }
  }, []);

  const getEmployee = (id) => {
    return employees.find(emp => emp.id === id);
  };

  const addEmployee = (employee) => {
    const newEmployee = {
      ...employee,
      id: employees.length + 1,
      employeeId: `EMP${String(employees.length + 1).padStart(3, '0')}`,
      status: 'active'
    };
    setEmployees([...employees, newEmployee]);
    return newEmployee;
  };

  const updateEmployee = (id, updates) => {
    const updated = employees.map(emp => 
      emp.id === id ? { ...emp, ...updates } : emp
    );
    setEmployees(updated);
    
    // Also update selectedEmployee if it's the same employee
    if (selectedEmployee && selectedEmployee.id === id) {
      setSelectedEmployee(updated.find(emp => emp.id === id));
    }
  };

  const deleteEmployee = (id) => {
    const filtered = employees.filter(emp => emp.id !== id);
    setEmployees(filtered);
    
    // Clear selected employee if it's the deleted one
    if (selectedEmployee && selectedEmployee.id === id) {
      setSelectedEmployee(null);
    }
  };

  const selectEmployeeById = (id) => {
    const employee = getEmployee(id);
    setSelectedEmployee(employee);
  };

  const clearSelectedEmployee = () => {
    setSelectedEmployee(null);
  };

  const value = {
    employees,
    selectedEmployee,
    setSelectedEmployee,
    getEmployee,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    selectEmployeeById,
    clearSelectedEmployee,
    loading
  };

  return (
    <EmployeeContext.Provider value={value}>
      {children}
    </EmployeeContext.Provider>
  );
};

export const useEmployee = () => {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error('useEmployee must be used within EmployeeProvider');
  }
  return context;
};