import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '../../routes/constants';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from '../ui/sidebar';
import {
  Building2,
  LayoutDashboard,
  Users,
  FileText,
  CreditCard,
  ShoppingCart,
  Package,
  Banknote,
  BarChart3,
  Settings,
  UserCheck,
  Shield,
  Receipt,
  TrendingUp,
  Wallet,
  ArrowUpDown,
  Clock,
  FileBarChart,
  Calculator,
  Database,
  HelpCircle
} from 'lucide-react';

const menuItems = [
  {
    title: 'Dashboard',
    items: [
      { title: 'Overview', url: ROUTES.DASHBOARD, icon: LayoutDashboard }
    ]
  },
  {
    title: 'Sales',
    items: [
      { title: 'Customers', url: ROUTES.CUSTOMERS, icon: Users },
      { title: 'Estimates', url: ROUTES.ESTIMATES, icon: FileText },
      { title: 'Invoices', url: ROUTES.INVOICES, icon: Receipt },
      { title: 'Payments', url: ROUTES.PAYMENTS, icon: CreditCard }
    ]
  },
  {
    title: 'Purchases',
    items: [
      { title: 'Vendors', url: ROUTES.VENDORS, icon: Building2 },
      { title: 'Bills', url: ROUTES.BILLS, icon: FileText },
      { title: 'Purchase Orders', url: ROUTES.PURCHASE_ORDERS, icon: ShoppingCart }
    ]
  },
  {
    title: 'Banking',
    items: [
      { title: 'Bank Accounts', url: ROUTES.BANK_ACCOUNTS, icon: Banknote },
      { title: 'Reconciliation', url: ROUTES.RECONCILIATIONS, icon: ArrowUpDown },
      { title: 'Transfers', url: ROUTES.TRANSFERS, icon: Wallet }
    ]
  },
  {
    title: 'Inventory',
    items: [
      { title: 'Products', url: ROUTES.PRODUCTS, icon: Package },
      { title: 'Stock Adjustments', url: ROUTES.STOCK_ADJUSTMENTS, icon: TrendingUp }
    ]
  },
  {
    title: 'Payroll',
    items: [
      { title: 'Employees', url: ROUTES.EMPLOYEES, icon: Users },
      { title: 'Payroll Runs', url: ROUTES.PAYROLL, icon: Calculator },
      { title: 'Pay Slips', url: ROUTES.PAYSLIPS, icon: FileText }
    ]
  },
  {
    title: 'Projects',
    items: [
      { title: 'Projects', url: ROUTES.PROJECTS, icon: FileBarChart },
      { title: 'Timesheets', url: ROUTES.TIMESHEETS, icon: Clock }
    ]
  },
  {
    title: 'Reports',
    items: [
      { title: 'Financial Reports', url: ROUTES.REPORTS, icon: BarChart3 },
      { title: 'Tax Reports', url: '/tax-reports', icon: FileBarChart }
    ]
  },
  {
    title: 'Management',
    items: [
      { title: 'Users', url: ROUTES.USERS, icon: UserCheck },
      { title: 'Roles', url: ROUTES.ROLES, icon: Shield }
    ]
  },
  {
    title: 'System',
    items: [
      { title: 'Settings', url: ROUTES.SETTINGS, icon: Settings },
      { title: 'Audit Log', url: ROUTES.AUDIT, icon: Database },
      { title: 'Help & Support', url: ROUTES.HELP, icon: HelpCircle }
    ]
  }
];

export default function AppSidebar() {
  const location = useLocation();
  

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <Building2 className="h-8 w-8 text-primary" />
          <div>
            <h2 className="font-semibold">AccounTech</h2>
            <p className="text-xs text-muted-foreground">Accounting Software</p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        {menuItems.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild
                      isActive={location.pathname === item.url}
                    >
                      <Link to={item.url}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}