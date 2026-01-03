import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  TextField,
  MenuItem,
  Divider
} from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import DownloadIcon from '@mui/icons-material/Download';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';

const PayrollView = () => {
  const [selectedMonth, setSelectedMonth] = useState('2024-03');

  const salaryData = {
    basic: 50000,
    hra: 15000,
    conveyance: 2000,
    medical: 1250,
    specialAllowance: 6750,
    totalEarnings: 75000,
    pf: 1800,
    professionalTax: 200,
    incomeTax: 7500,
    totalDeductions: 9500,
    netSalary: 65500,
    bankAccount: 'XXXX-XXXX-1234',
    paymentDate: '2024-03-30'
  };

  const payslipHistory = [
    { id: 1, month: 'February 2024', basic: 50000, deductions: 9500, netSalary: 65500, status: 'paid' },
    { id: 2, month: 'January 2024', basic: 50000, deductions: 9500, netSalary: 65500, status: 'paid' },
    { id: 3, month: 'December 2023', basic: 48000, deductions: 9200, netSalary: 62800, status: 'paid' },
    { id: 4, month: 'November 2023', basic: 48000, deductions: 9200, netSalary: 62800, status: 'paid' },
  ];

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight="600" gutterBottom>
            Payroll & Salary
          </Typography>
          <Typography variant="body1" color="text.secondary">
            View salary details and download payslips
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            select
            size="small"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            sx={{ minWidth: 150 }}
          >
            <MenuItem value="2024-03">March 2024</MenuItem>
            <MenuItem value="2024-02">February 2024</MenuItem>
            <MenuItem value="2024-01">January 2024</MenuItem>
          </TextField>
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
          >
            Export Payslip
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {/* Left Column - Salary Details */}
        <Grid item xs={12} md={7}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <AttachMoneyIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6" fontWeight="600">
                  Salary Breakdown - March 2024
                </Typography>
              </Box>

              <Grid container spacing={3}>
                {/* Earnings */}
                <Grid item xs={12} md={6}>
                  <Paper variant="outlined" sx={{ p: 2 }}>
                    <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                      Earnings
                    </Typography>
                    <Table size="small">
                      <TableBody>
                        <TableRow>
                          <TableCell>Basic Salary</TableCell>
                          <TableCell align="right">₹{salaryData.basic.toLocaleString()}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>House Rent Allowance</TableCell>
                          <TableCell align="right">₹{salaryData.hra.toLocaleString()}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Conveyance Allowance</TableCell>
                          <TableCell align="right">₹{salaryData.conveyance.toLocaleString()}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Medical Allowance</TableCell>
                          <TableCell align="right">₹{salaryData.medical.toLocaleString()}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Special Allowance</TableCell>
                          <TableCell align="right">₹{salaryData.specialAllowance.toLocaleString()}</TableCell>
                        </TableRow>
                        <TableRow sx={{ '& td': { fontWeight: '600', borderTop: '2px solid #ddd' } }}>
                          <TableCell>Total Earnings</TableCell>
                          <TableCell align="right">₹{salaryData.totalEarnings.toLocaleString()}</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </Paper>
                </Grid>

                {/* Deductions */}
                <Grid item xs={12} md={6}>
                  <Paper variant="outlined" sx={{ p: 2 }}>
                    <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                      Deductions
                    </Typography>
                    <Table size="small">
                      <TableBody>
                        <TableRow>
                          <TableCell>Provident Fund (PF)</TableCell>
                          <TableCell align="right">₹{salaryData.pf.toLocaleString()}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Professional Tax</TableCell>
                          <TableCell align="right">₹{salaryData.professionalTax.toLocaleString()}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Income Tax (TDS)</TableCell>
                          <TableCell align="right">₹{salaryData.incomeTax.toLocaleString()}</TableCell>
                        </TableRow>
                        <TableRow sx={{ '& td': { fontWeight: '600', borderTop: '2px solid #ddd' } }}>
                          <TableCell>Total Deductions</TableCell>
                          <TableCell align="right">₹{salaryData.totalDeductions.toLocaleString()}</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </Paper>
                </Grid>

                {/* Net Salary Card */}
                <Grid item xs={12}>
                  <Card sx={{ bgcolor: '#e8f5e9', border: 'none' }}>
                    <CardContent>
                      <Grid container alignItems="center">
                        <Grid item xs={6}>
                          <Typography variant="h6" fontWeight="600">
                            Net Salary Payable
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Bank: {salaryData.bankAccount}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Payment Date: {salaryData.paymentDate}
                          </Typography>
                        </Grid>
                        <Grid item xs={6} sx={{ textAlign: 'right' }}>
                          <Typography variant="h3" fontWeight="700" color="success.main">
                            ₹{salaryData.netSalary.toLocaleString()}
                          </Typography>
                          <Chip label="Paid" color="success" size="small" />
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Column - Payslip History */}
        <Grid item xs={12} md={5}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="600">
                Payslip History
              </Typography>
              
              <TableContainer component={Paper} variant="outlined">
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Month</TableCell>
                      <TableCell align="right">Basic</TableCell>
                      <TableCell align="right">Deductions</TableCell>
                      <TableCell align="right">Net Salary</TableCell>
                      <TableCell align="center">Status</TableCell>
                      <TableCell align="center">Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {payslipHistory.map((payslip) => (
                      <TableRow key={payslip.id}>
                        <TableCell>{payslip.month}</TableCell>
                        <TableCell align="right">₹{payslip.basic.toLocaleString()}</TableCell>
                        <TableCell align="right">₹{payslip.deductions.toLocaleString()}</TableCell>
                        <TableCell align="right">₹{payslip.netSalary.toLocaleString()}</TableCell>
                        <TableCell align="center">
                          <Chip 
                            label={payslip.status} 
                            color="success" 
                            size="small" 
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Button size="small" startIcon={<VisibilityIcon />}>
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              {/* Quick Actions */}
              <Box sx={{ mt: 3 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Quick Actions
                </Typography>
                <Grid container spacing={1}>
                  <Grid item xs={6}>
                    <Button
                      variant="outlined"
                      startIcon={<PictureAsPdfIcon />}
                      fullWidth
                      size="small"
                    >
                      Download PDF
                    </Button>
                  </Grid>
                  <Grid item xs={6}>
                    <Button
                      variant="outlined"
                      startIcon={<DownloadIcon />}
                      fullWidth
                      size="small"
                    >
                      Export Excel
                    </Button>
                  </Grid>
                </Grid>
              </Box>

              {/* Tax Information */}
              <Paper variant="outlined" sx={{ p: 2, mt: 3 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Tax Information
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  • PAN: ABCD1234E<br />
                  • Financial Year: 2024-25<br />
                  • Tax Regime: New<br />
                  • Total Tax Paid (FY): ₹90,000
                </Typography>
              </Paper>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PayrollView;