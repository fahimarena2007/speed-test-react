import React from 'react';
import { Route, Navigate } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import Dashboard from '../components/dashboard/Dashboard';

// Sales Module
import CustomerList from '../components/sales/CustomerList';
import CustomerDetail from '../components/sales/CustomerDetail';
import EstimateList from '../components/sales/EstimateList';
import EstimateDetail from '../components/sales/EstimateDetail';
import InvoiceList from '../components/sales/InvoiceList';
import InvoiceDetail from '../components/sales/InvoiceDetail';
import PaymentList from '../components/sales/PaymentList';
import PaymentDetail from '../components/sales/PaymentDetail';

// Purchase Module
import VendorList from '../components/purchases/VendorList';
import VendorDetail from '../components/purchases/VendorDetail';
import BillList from '../components/purchases/BillList';
import BillDetail from '../components/purchases/BillDetail';
import PurchaseOrderList from '../components/purchases/PurchaseOrderList';
import PurchaseOrderDetail from '../components/purchases/PurchaseOrderDetail';

// Banking Module
import BankAccountList from '../components/banking/BankAccountList';
import BankAccountDetail from '../components/banking/BankAccountDetail';
import ReconciliationList from '../components/banking/ReconciliationList';
import ReconciliationDetail from '../components/banking/ReconciliationDetail';
import TransferList from '../components/banking/TransferList';
import TransferDetail from '../components/banking/TransferDetail';

// Inventory Module
import ProductList from '../components/inventory/ProductList';
import ProductDetail from '../components/inventory/ProductDetail';
import StockAdjustmentList from '../components/inventory/StockAdjustmentList';
import StockAdjustmentDetail from '../components/inventory/StockAdjustmentDetail';

// Payroll Module
import EmployeeList from '../components/payroll/EmployeeList';
import EmployeeDetail from '../components/payroll/EmployeeDetail';
import PayrollRunList from '../components/payroll/PayrollRunList';
import PayrollRunDetail from '../components/payroll/PayrollRunDetail';
import PaySlipList from '../components/payroll/PaySlipList';
import PaySlipDetail from '../components/payroll/PaySlipDetail';

// Projects Module
import ProjectList from '../components/projects/ProjectList';
import ProjectDetail from '../components/projects/ProjectDetail';
import TimesheetList from '../components/projects/TimesheetList';
import TimesheetDetail from '../components/projects/TimesheetDetail';

// User Management
import UserList from '../components/users/UserList';
import UserDetail from '../components/users/UserDetail';
import RoleList from '../components/users/RoleList';
import RoleDetail from '../components/users/RoleDetail';

// Audit Logs
import AuditLogList from '../components/audit/AuditLogList';
import AuditLogDetail from '../components/audit/AuditLogDetail';

// Help & Support
import Help from '../components/help/Help';

// Reports & Settings
import Reports from '../components/reports/Reports';
import Settings from '../components/settings/Settings';

import { ROUTES } from './constants';

interface ProtectedRouteProps {
  children: React.ReactNode;
  isAuthenticated: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, isAuthenticated }) => {
  return isAuthenticated ? <>{children}</> : <Navigate to={ROUTES.LOGIN} replace />;
};

export const createAppRoutes = (isAuthenticated: boolean) => (
  <Route 
    key="app"
    path="/" 
    element={
      <ProtectedRoute isAuthenticated={isAuthenticated}>
        <DashboardLayout />
      </ProtectedRoute>
    }
  >
    <Route index element={<Navigate to={ROUTES.DASHBOARD} replace />} />
    <Route path="dashboard" element={<Dashboard />} />
    
    {/* Sales Routes */}
    <Route path="customers" element={<CustomerList />} />
    <Route path="customers/:id" element={<CustomerDetail />} />
    
    <Route path="estimates" element={<EstimateList />} />
    <Route path="estimates/new" element={<EstimateList />} />
    <Route path="estimates/edit/:id" element={<EstimateList />} />
    <Route path="estimates/:id" element={<EstimateDetail />} />
    
    <Route path="invoices" element={<InvoiceList />} />
    <Route path="invoices/new" element={<InvoiceList />} />
    <Route path="invoices/edit/:id" element={<InvoiceList />} />
    <Route path="invoices/:id" element={<InvoiceDetail />} />
    
    <Route path="payments" element={<PaymentList />} />
    <Route path="payments/new" element={<PaymentList />} />
    <Route path="payments/edit/:id" element={<PaymentList />} />
    <Route path="payments/:id" element={<PaymentDetail />} />
    
    {/* Purchase Routes */}
    <Route path="vendors" element={<VendorList />} />
    <Route path="vendors/new" element={<VendorList />} />
    <Route path="vendors/edit/:id" element={<VendorList />} />
    <Route path="vendors/:id" element={<VendorDetail />} />
    
    <Route path="bills" element={<BillList />} />
    <Route path="bills/new" element={<BillList />} />
    <Route path="bills/edit/:id" element={<BillList />} />
    <Route path="bills/:id" element={<BillDetail />} />
    
    <Route path="purchase-orders" element={<PurchaseOrderList />} />
    <Route path="purchase-orders/new" element={<PurchaseOrderList />} />
    <Route path="purchase-orders/edit/:id" element={<PurchaseOrderList />} />
    <Route path="purchase-orders/:id" element={<PurchaseOrderDetail />} />
    
    {/* Banking Routes */}
    <Route path="bank-accounts" element={<BankAccountList />} />
    <Route path="bank-accounts/new" element={<BankAccountList />} />
    <Route path="bank-accounts/edit/:id" element={<BankAccountList />} />
    <Route path="bank-accounts/:id" element={<BankAccountDetail />} />
    
    <Route path="reconciliations" element={<ReconciliationList />} />
    <Route path="reconciliations/new" element={<ReconciliationList />} />
    <Route path="reconciliations/edit/:id" element={<ReconciliationList />} />
    <Route path="reconciliations/:id" element={<ReconciliationDetail />} />
    
    <Route path="transfers" element={<TransferList />} />
    <Route path="transfers/new" element={<TransferList />} />
    <Route path="transfers/edit/:id" element={<TransferList />} />
    <Route path="transfers/:id" element={<TransferDetail />} />
    
    {/* Inventory Routes */}
    <Route path="products" element={<ProductList />} />
    <Route path="products/new" element={<ProductList />} />
    <Route path="products/edit/:id" element={<ProductList />} />
    <Route path="products/:id" element={<ProductDetail />} />
    
    <Route path="stock-adjustments" element={<StockAdjustmentList />} />
    <Route path="stock-adjustments/new" element={<StockAdjustmentList />} />
    <Route path="stock-adjustments/edit/:id" element={<StockAdjustmentList />} />
    <Route path="stock-adjustments/:id" element={<StockAdjustmentDetail />} />
    
    {/* Payroll Routes */}
    <Route path="employees" element={<EmployeeList />} />
    <Route path="employees/new" element={<EmployeeList />} />
    <Route path="employees/edit/:id" element={<EmployeeList />} />
    <Route path="employees/:id" element={<EmployeeDetail />} />
    
    <Route path="payroll" element={<PayrollRunList />} />
    <Route path="payroll/new" element={<PayrollRunList />} />
    <Route path="payroll/edit/:id" element={<PayrollRunList />} />
    <Route path="payroll/:id" element={<PayrollRunDetail />} />
    
    <Route path="payslips" element={<PaySlipList />} />
    <Route path="payslips/:id" element={<PaySlipDetail />} />
    
    {/* Project Routes */}
    <Route path="projects" element={<ProjectList />} />
    <Route path="projects/new" element={<ProjectList />} />
    <Route path="projects/edit/:id" element={<ProjectList />} />
    <Route path="projects/:id" element={<ProjectDetail />} />
    
    <Route path="timesheets" element={<TimesheetList />} />
    <Route path="timesheets/new" element={<TimesheetList />} />
    <Route path="timesheets/edit/:id" element={<TimesheetList />} />
    <Route path="timesheets/:id" element={<TimesheetDetail />} />
    
    {/* User Management Routes */}
    <Route path="users" element={<UserList />} />
    <Route path="users/new" element={<UserList />} />
    <Route path="users/edit/:id" element={<UserList />} />
    <Route path="users/:id" element={<UserDetail />} />
    
    <Route path="roles" element={<RoleList />} />
    <Route path="roles/new" element={<RoleList />} />
    <Route path="roles/edit/:id" element={<RoleList />} />
    <Route path="roles/:id" element={<RoleDetail />} />
    
    {/* Audit Log Routes */}
    <Route path="audit" element={<AuditLogList />} />
    <Route path="audit/:id" element={<AuditLogDetail />} />
    
    {/* Help & Support */}
    <Route path="help" element={<Help />} />
    
    {/* Reports & Settings */}
    <Route path="reports" element={<Reports />} />
    <Route path="settings" element={<Settings />} />
  </Route>
);