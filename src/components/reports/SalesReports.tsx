import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { 
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  ShoppingCart,
  CreditCard,
  Download,
  Search,
  Filter,
  Calendar,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { ChartContainer, ChartTooltip } from '../ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

// Mock data for sales reports
const salesSummaryData = {
  totalSales: 125000,
  totalOrders: 342,
  averageOrderValue: 365.50,
  newCustomers: 28,
  previousPeriod: {
    totalSales: 108000,
    totalOrders: 298,
    averageOrderValue: 362.42,
    newCustomers: 23
  }
};

const monthlySalesData = [
  { month: 'Jan', sales: 95000, orders: 245, customers: 89 },
  { month: 'Feb', sales: 108000, orders: 298, customers: 102 },
  { month: 'Mar', sales: 125000, orders: 342, customers: 115 },
  { month: 'Apr', sales: 132000, orders: 378, customers: 128 },
  { month: 'May', sales: 145000, orders: 412, customers: 134 },
  { month: 'Jun', sales: 158000, orders: 445, customers: 142 }
];

const topCustomersData = [
  { name: 'Acme Corporation', sales: 25000, orders: 12, lastOrder: '2024-01-15', status: 'active' },
  { name: 'Global Industries', sales: 22000, orders: 8, lastOrder: '2024-01-12', status: 'active' },
  { name: 'Tech Solutions Ltd', sales: 18500, orders: 15, lastOrder: '2024-01-14', status: 'active' },
  { name: 'Modern Enterprises', sales: 16000, orders: 6, lastOrder: '2024-01-10', status: 'active' },
  { name: 'Digital Dynamics', sales: 14200, orders: 9, lastOrder: '2024-01-13', status: 'active' },
  { name: 'Innovation Inc', sales: 12800, orders: 7, lastOrder: '2024-01-11', status: 'pending' },
  { name: 'Future Systems', sales: 11500, orders: 5, lastOrder: '2024-01-09', status: 'active' },
  { name: 'Smart Solutions', sales: 10200, orders: 8, lastOrder: '2024-01-08', status: 'overdue' }
];

const salesByProductData = [
  { name: 'Software Licenses', value: 45000, orders: 125, percentage: 36 },
  { name: 'Consulting Services', value: 32000, orders: 89, percentage: 26 },
  { name: 'Support Packages', value: 28000, orders: 156, percentage: 22 },
  { name: 'Training Programs', value: 20000, orders: 67, percentage: 16 }
];

const customerAgingData = [
  { customer: 'Acme Corporation', current: 5000, days30: 2000, days60: 1000, days90: 0, total: 8000, overdue: 3000 },
  { customer: 'Global Industries', current: 8000, days30: 0, days60: 0, days90: 500, total: 8500, overdue: 500 },
  { customer: 'Tech Solutions Ltd', current: 3000, days30: 1500, days60: 0, days90: 0, total: 4500, overdue: 1500 },
  { customer: 'Modern Enterprises', current: 6000, days30: 0, days60: 2000, days90: 1000, total: 9000, overdue: 3000 },
  { customer: 'Digital Dynamics', current: 4500, days30: 500, days60: 0, days90: 0, total: 5000, overdue: 500 },
  { customer: 'Innovation Inc', current: 0, days30: 3000, days60: 2000, days90: 1500, total: 6500, overdue: 6500 },
  { customer: 'Future Systems', current: 2500, days30: 0, days60: 0, days90: 0, total: 2500, overdue: 0 },
  { customer: 'Smart Solutions', current: 0, days30: 0, days60: 1500, days90: 2500, total: 4000, overdue: 4000 }
];

const paymentSummaryData = [
  { method: 'Bank Transfer', amount: 65000, percentage: 52, count: 145 },
  { method: 'Credit Card', amount: 35000, percentage: 28, count: 89 },
  { method: 'Check', amount: 20000, percentage: 16, count: 67 },
  { method: 'Cash', amount: 5000, percentage: 4, count: 23 }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export default function SalesReports() {
  const [activeReport, setActiveReport] = useState('summary');
  const [dateRange, setDateRange] = useState('current-month');
  const [searchTerm, setSearchTerm] = useState('');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const calculateChange = (current: number, previous: number) => {
    return ((current - previous) / previous * 100).toFixed(1);
  };

  const getChangeColor = (change: number) => {
    return change >= 0 ? 'text-green-600' : 'text-red-600';
  };

  const getChangeIcon = (change: number) => {
    return change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />;
  };

  const filteredCustomers = topCustomersData.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2>Sales Reports</h2>
          <p className="text-muted-foreground">
            Customer performance and revenue analysis
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current-month">Current Month</SelectItem>
              <SelectItem value="current-quarter">Current Quarter</SelectItem>
              <SelectItem value="current-year">Current Year</SelectItem>
              <SelectItem value="last-month">Last Month</SelectItem>
              <SelectItem value="last-quarter">Last Quarter</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Sales</p>
                <p className="text-2xl font-bold">{formatCurrency(salesSummaryData.totalSales)}</p>
                <div className={`text-xs flex items-center gap-1 mt-1 ${getChangeColor(Number(calculateChange(salesSummaryData.totalSales, salesSummaryData.previousPeriod.totalSales)))}`}>
                  {getChangeIcon(Number(calculateChange(salesSummaryData.totalSales, salesSummaryData.previousPeriod.totalSales)))}
                  {calculateChange(salesSummaryData.totalSales, salesSummaryData.previousPeriod.totalSales)}%
                </div>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-2xl font-bold">{salesSummaryData.totalOrders}</p>
                <div className={`text-xs flex items-center gap-1 mt-1 ${getChangeColor(Number(calculateChange(salesSummaryData.totalOrders, salesSummaryData.previousPeriod.totalOrders)))}`}>
                  {getChangeIcon(Number(calculateChange(salesSummaryData.totalOrders, salesSummaryData.previousPeriod.totalOrders)))}
                  {calculateChange(salesSummaryData.totalOrders, salesSummaryData.previousPeriod.totalOrders)}%
                </div>
              </div>
              <ShoppingCart className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Order Value</p>
                <p className="text-2xl font-bold">{formatCurrency(salesSummaryData.averageOrderValue)}</p>
                <div className={`text-xs flex items-center gap-1 mt-1 ${getChangeColor(Number(calculateChange(salesSummaryData.averageOrderValue, salesSummaryData.previousPeriod.averageOrderValue)))}`}>
                  {getChangeIcon(Number(calculateChange(salesSummaryData.averageOrderValue, salesSummaryData.previousPeriod.averageOrderValue)))}
                  {calculateChange(salesSummaryData.averageOrderValue, salesSummaryData.previousPeriod.averageOrderValue)}%
                </div>
              </div>
              <TrendingUp className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">New Customers</p>
                <p className="text-2xl font-bold">{salesSummaryData.newCustomers}</p>
                <div className={`text-xs flex items-center gap-1 mt-1 ${getChangeColor(Number(calculateChange(salesSummaryData.newCustomers, salesSummaryData.previousPeriod.newCustomers)))}`}>
                  {getChangeIcon(Number(calculateChange(salesSummaryData.newCustomers, salesSummaryData.previousPeriod.newCustomers)))}
                  {calculateChange(salesSummaryData.newCustomers, salesSummaryData.previousPeriod.newCustomers)}%
                </div>
              </div>
              <Users className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Report Tabs */}
      <Tabs value={activeReport} onValueChange={setActiveReport} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="summary">Sales Summary</TabsTrigger>
          <TabsTrigger value="customers">Top Customers</TabsTrigger>
          <TabsTrigger value="products">Sales by Product</TabsTrigger>
          <TabsTrigger value="aging">Customer Aging</TabsTrigger>
          <TabsTrigger value="payments">Payment Summary</TabsTrigger>
        </TabsList>

        {/* Sales Summary */}
        <TabsContent value="summary" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Sales Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlySalesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip />
                      <Area type="monotone" dataKey="sales" stroke="#0088FE" fill="#0088FE" fillOpacity={0.3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Orders & Customers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlySalesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip />
                      <Line type="monotone" dataKey="orders" stroke="#00C49F" strokeWidth={2} />
                      <Line type="monotone" dataKey="customers" stroke="#FF8042" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Top Customers */}
        <TabsContent value="customers" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Top Customers</CardTitle>
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Search customers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-64"
                  />
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Customer</th>
                      <th className="text-right py-2">Sales</th>
                      <th className="text-right py-2">Orders</th>
                      <th className="text-right py-2">Last Order</th>
                      <th className="text-center py-2">Status</th>
                      <th className="text-center py-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCustomers.map((customer, index) => (
                      <tr key={index} className="border-b hover:bg-accent/50">
                        <td className="py-3">
                          <div>
                            <div className="font-medium">{customer.name}</div>
                            <div className="text-sm text-muted-foreground">#{index + 1} Customer</div>
                          </div>
                        </td>
                        <td className="text-right py-3 font-medium">
                          {formatCurrency(customer.sales)}
                        </td>
                        <td className="text-right py-3">{customer.orders}</td>
                        <td className="text-right py-3 text-sm">{customer.lastOrder}</td>
                        <td className="text-center py-3">
                          <Badge 
                            variant={customer.status === 'active' ? 'default' : customer.status === 'pending' ? 'secondary' : 'destructive'}
                            className="text-xs"
                          >
                            {customer.status}
                          </Badge>
                        </td>
                        <td className="text-center py-3">
                          <Button variant="ghost" size="sm">
                            View Details
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sales by Product */}
        <TabsContent value="products" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Sales Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={salesByProductData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({name, percentage}) => `${name} ${percentage}%`}
                      >
                        {salesByProductData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <ChartTooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Product Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {salesByProductData.map((product, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        ></div>
                        <div>
                          <div className="font-medium">{product.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {product.orders} orders
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{formatCurrency(product.value)}</div>
                        <div className="text-sm text-muted-foreground">
                          {product.percentage}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Customer Aging */}
        <TabsContent value="aging" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Customer Aging Report</CardTitle>
              <CardDescription>
                Outstanding customer balances by aging period
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Customer</th>
                      <th className="text-right py-2">Current</th>
                      <th className="text-right py-2">1-30 Days</th>
                      <th className="text-right py-2">31-60 Days</th>
                      <th className="text-right py-2">61-90 Days</th>
                      <th className="text-right py-2">Total Due</th>
                      <th className="text-right py-2">Overdue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customerAgingData.map((customer, index) => (
                      <tr key={index} className="border-b hover:bg-accent/50">
                        <td className="py-3 font-medium">{customer.customer}</td>
                        <td className="text-right py-3">{formatCurrency(customer.current)}</td>
                        <td className="text-right py-3">{customer.days30 > 0 ? formatCurrency(customer.days30) : '-'}</td>
                        <td className="text-right py-3">{customer.days60 > 0 ? formatCurrency(customer.days60) : '-'}</td>
                        <td className="text-right py-3">{customer.days90 > 0 ? formatCurrency(customer.days90) : '-'}</td>
                        <td className="text-right py-3 font-medium">{formatCurrency(customer.total)}</td>
                        <td className={`text-right py-3 font-medium ${customer.overdue > 0 ? 'text-red-600' : ''}`}>
                          {customer.overdue > 0 ? formatCurrency(customer.overdue) : '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 font-bold">
                      <td className="py-2">Totals</td>
                      <td className="text-right py-2">
                        {formatCurrency(customerAgingData.reduce((sum, c) => sum + c.current, 0))}
                      </td>
                      <td className="text-right py-2">
                        {formatCurrency(customerAgingData.reduce((sum, c) => sum + c.days30, 0))}
                      </td>
                      <td className="text-right py-2">
                        {formatCurrency(customerAgingData.reduce((sum, c) => sum + c.days60, 0))}
                      </td>
                      <td className="text-right py-2">
                        {formatCurrency(customerAgingData.reduce((sum, c) => sum + c.days90, 0))}
                      </td>
                      <td className="text-right py-2">
                        {formatCurrency(customerAgingData.reduce((sum, c) => sum + c.total, 0))}
                      </td>
                      <td className="text-right py-2 text-red-600">
                        {formatCurrency(customerAgingData.reduce((sum, c) => sum + c.overdue, 0))}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment Summary */}
        <TabsContent value="payments" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={paymentSummaryData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="method" />
                      <YAxis />
                      <ChartTooltip />
                      <Bar dataKey="amount" fill="#0088FE" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentSummaryData.map((payment, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <CreditCard className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <div className="font-medium">{payment.method}</div>
                          <div className="text-sm text-muted-foreground">
                            {payment.count} transactions
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{formatCurrency(payment.amount)}</div>
                        <div className="text-sm text-muted-foreground">
                          {payment.percentage}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}