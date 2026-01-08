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
  Building2,
  DollarSign,
  ShoppingCart,
  FileText,
  Download,
  Search,
  Filter,
  Calendar,
  AlertTriangle
} from 'lucide-react';
import { ChartContainer, ChartTooltip } from '../ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

// Mock data for purchase reports
const purchaseSummaryData = {
  totalPurchases: 85000,
  totalOrders: 156,
  averageOrderValue: 544.87,
  activeVendors: 24,
  previousPeriod: {
    totalPurchases: 78000,
    totalOrders: 142,
    averageOrderValue: 549.30,
    activeVendors: 22
  }
};

const monthlyPurchaseData = [
  { month: 'Jan', purchases: 68000, orders: 124, vendors: 18 },
  { month: 'Feb', purchases: 72000, orders: 134, vendors: 20 },
  { month: 'Mar', purchases: 85000, orders: 156, vendors: 24 },
  { month: 'Apr', purchases: 78000, orders: 142, vendors: 22 },
  { month: 'May', purchases: 92000, orders: 167, vendors: 26 },
  { month: 'Jun', purchases: 88000, orders: 159, vendors: 25 }
];

const topVendorsData = [
  { name: 'Office Supply Co', purchases: 15000, orders: 24, lastOrder: '2024-01-15', status: 'active', paymentTerms: 'Net 30' },
  { name: 'Tech Equipment Ltd', purchases: 12500, orders: 8, lastOrder: '2024-01-12', status: 'active', paymentTerms: 'Net 15' },
  { name: 'Industrial Materials', purchases: 10800, orders: 15, lastOrder: '2024-01-14', status: 'active', paymentTerms: 'Net 30' },
  { name: 'Professional Services', purchases: 9600, orders: 12, lastOrder: '2024-01-10', status: 'active', paymentTerms: 'Due on Receipt' },
  { name: 'Manufacturing Parts', purchases: 8200, orders: 9, lastOrder: '2024-01-13', status: 'active', paymentTerms: 'Net 45' },
  { name: 'Software Solutions', purchases: 7800, orders: 6, lastOrder: '2024-01-11', status: 'pending', paymentTerms: 'Net 30' },
  { name: 'Logistics Partner', purchases: 6500, orders: 18, lastOrder: '2024-01-09', status: 'active', paymentTerms: 'Net 15' },
  { name: 'Utilities & Services', purchases: 5200, orders: 12, lastOrder: '2024-01-08', status: 'overdue', paymentTerms: 'Net 30' }
];

const expenseCategoryData = [
  { name: 'Office Supplies', value: 18000, orders: 45, percentage: 21 },
  { name: 'Equipment', value: 25000, orders: 12, percentage: 29 },
  { name: 'Professional Services', value: 15000, orders: 28, percentage: 18 },
  { name: 'Utilities', value: 12000, orders: 36, percentage: 14 },
  { name: 'Marketing', value: 8000, orders: 18, percentage: 9 },
  { name: 'Travel', value: 7000, orders: 17, percentage: 8 }
];

const vendorAgingData = [
  { vendor: 'Office Supply Co', current: 2000, days30: 1500, days60: 500, days90: 0, total: 4000, overdue: 2000 },
  { vendor: 'Tech Equipment Ltd', current: 5000, days30: 0, days60: 0, days90: 1000, total: 6000, overdue: 1000 },
  { vendor: 'Industrial Materials', current: 1500, days30: 800, days60: 0, days90: 0, total: 2300, overdue: 800 },
  { vendor: 'Professional Services', current: 3000, days30: 0, days60: 1200, days90: 800, total: 5000, overdue: 2000 },
  { vendor: 'Manufacturing Parts', current: 2500, days30: 300, days60: 0, days90: 0, total: 2800, overdue: 300 },
  { vendor: 'Software Solutions', current: 0, days30: 2000, days60: 1500, days90: 1000, total: 4500, overdue: 4500 },
  { vendor: 'Logistics Partner', current: 1200, days30: 0, days60: 0, days90: 0, total: 1200, overdue: 0 },
  { vendor: 'Utilities & Services', current: 0, days30: 0, days60: 800, days90: 1500, total: 2300, overdue: 2300 }
];

const purchaseTaxData = [
  { period: 'Jan 2024', taxPaid: 4200, taxableAmount: 68000, rate: 6.2 },
  { period: 'Feb 2024', taxPaid: 4480, taxableAmount: 72000, rate: 6.2 },
  { period: 'Mar 2024', taxPaid: 5270, taxableAmount: 85000, rate: 6.2 },
  { period: 'Apr 2024', taxPaid: 4836, taxableAmount: 78000, rate: 6.2 },
  { period: 'May 2024', taxPaid: 5704, taxableAmount: 92000, rate: 6.2 },
  { period: 'Jun 2024', taxPaid: 5456, taxableAmount: 88000, rate: 6.2 }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82ca9d'];

export default function PurchaseReports() {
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
    return change >= 0 ? 'text-red-600' : 'text-green-600'; // For expenses, increase is bad (red)
  };

  const getChangeIcon = (change: number) => {
    return change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />;
  };

  const filteredVendors = topVendorsData.filter(vendor =>
    vendor.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2>Purchase Reports</h2>
          <p className="text-muted-foreground">
            Vendor performance and expense analysis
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
                <p className="text-sm text-muted-foreground">Total Purchases</p>
                <p className="text-2xl font-bold">{formatCurrency(purchaseSummaryData.totalPurchases)}</p>
                <div className={`text-xs flex items-center gap-1 mt-1 ${getChangeColor(Number(calculateChange(purchaseSummaryData.totalPurchases, purchaseSummaryData.previousPeriod.totalPurchases)))}`}>
                  {getChangeIcon(Number(calculateChange(purchaseSummaryData.totalPurchases, purchaseSummaryData.previousPeriod.totalPurchases)))}
                  {calculateChange(purchaseSummaryData.totalPurchases, purchaseSummaryData.previousPeriod.totalPurchases)}%
                </div>
              </div>
              <DollarSign className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Purchase Orders</p>
                <p className="text-2xl font-bold">{purchaseSummaryData.totalOrders}</p>
                <div className={`text-xs flex items-center gap-1 mt-1 ${getChangeColor(Number(calculateChange(purchaseSummaryData.totalOrders, purchaseSummaryData.previousPeriod.totalOrders)))}`}>
                  {getChangeIcon(Number(calculateChange(purchaseSummaryData.totalOrders, purchaseSummaryData.previousPeriod.totalOrders)))}
                  {calculateChange(purchaseSummaryData.totalOrders, purchaseSummaryData.previousPeriod.totalOrders)}%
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
                <p className="text-2xl font-bold">{formatCurrency(purchaseSummaryData.averageOrderValue)}</p>
                <div className={`text-xs flex items-center gap-1 mt-1 ${getChangeColor(Number(calculateChange(purchaseSummaryData.averageOrderValue, purchaseSummaryData.previousPeriod.averageOrderValue)))}`}>
                  {getChangeIcon(Number(calculateChange(purchaseSummaryData.averageOrderValue, purchaseSummaryData.previousPeriod.averageOrderValue)))}
                  {Math.abs(Number(calculateChange(purchaseSummaryData.averageOrderValue, purchaseSummaryData.previousPeriod.averageOrderValue)))}%
                </div>
              </div>
              <FileText className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Vendors</p>
                <p className="text-2xl font-bold">{purchaseSummaryData.activeVendors}</p>
                <div className={`text-xs flex items-center gap-1 mt-1 text-blue-600`}>
                  <TrendingUp className="w-4 h-4" />
                  {calculateChange(purchaseSummaryData.activeVendors, purchaseSummaryData.previousPeriod.activeVendors)}%
                </div>
              </div>
              <Building2 className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Report Tabs */}
      <Tabs value={activeReport} onValueChange={setActiveReport} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="summary">Purchase Summary</TabsTrigger>
          <TabsTrigger value="vendors">Top Vendors</TabsTrigger>
          <TabsTrigger value="expenses">Expense Categories</TabsTrigger>
          <TabsTrigger value="aging">Vendor Aging</TabsTrigger>
          <TabsTrigger value="tax">Purchase Tax</TabsTrigger>
        </TabsList>

        {/* Purchase Summary */}
        <TabsContent value="summary" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Purchase Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyPurchaseData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip />
                      <Area type="monotone" dataKey="purchases" stroke="#FF8042" fill="#FF8042" fillOpacity={0.3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Orders & Vendors</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyPurchaseData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip />
                      <Line type="monotone" dataKey="orders" stroke="#00C49F" strokeWidth={2} />
                      <Line type="monotone" dataKey="vendors" stroke="#8884D8" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Top Vendors */}
        <TabsContent value="vendors" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Top Vendors</CardTitle>
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Search vendors..."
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
                      <th className="text-left py-2">Vendor</th>
                      <th className="text-right py-2">Purchases</th>
                      <th className="text-right py-2">Orders</th>
                      <th className="text-right py-2">Last Order</th>
                      <th className="text-center py-2">Payment Terms</th>
                      <th className="text-center py-2">Status</th>
                      <th className="text-center py-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredVendors.map((vendor, index) => (
                      <tr key={index} className="border-b hover:bg-accent/50">
                        <td className="py-3">
                          <div>
                            <div className="font-medium">{vendor.name}</div>
                            <div className="text-sm text-muted-foreground">#{index + 1} Vendor</div>
                          </div>
                        </td>
                        <td className="text-right py-3 font-medium">
                          {formatCurrency(vendor.purchases)}
                        </td>
                        <td className="text-right py-3">{vendor.orders}</td>
                        <td className="text-right py-3 text-sm">{vendor.lastOrder}</td>
                        <td className="text-center py-3 text-sm">{vendor.paymentTerms}</td>
                        <td className="text-center py-3">
                          <Badge 
                            variant={vendor.status === 'active' ? 'default' : vendor.status === 'pending' ? 'secondary' : 'destructive'}
                            className="text-xs"
                          >
                            {vendor.status}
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

        {/* Expense Categories */}
        <TabsContent value="expenses" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Expense Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={expenseCategoryData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({name, percentage}) => `${name} ${percentage}%`}
                      >
                        {expenseCategoryData.map((entry, index) => (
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
                <CardTitle>Category Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {expenseCategoryData.map((category, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        ></div>
                        <div>
                          <div className="font-medium">{category.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {category.orders} orders
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{formatCurrency(category.value)}</div>
                        <div className="text-sm text-muted-foreground">
                          {category.percentage}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Vendor Aging */}
        <TabsContent value="aging" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <CardTitle>Vendor Aging Report</CardTitle>
                <AlertTriangle className="w-5 h-5 text-orange-500" />
              </div>
              <CardDescription>
                Outstanding vendor balances by aging period
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Vendor</th>
                      <th className="text-right py-2">Current</th>
                      <th className="text-right py-2">1-30 Days</th>
                      <th className="text-right py-2">31-60 Days</th>
                      <th className="text-right py-2">61-90 Days</th>
                      <th className="text-right py-2">Total Due</th>
                      <th className="text-right py-2">Overdue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vendorAgingData.map((vendor, index) => (
                      <tr key={index} className="border-b hover:bg-accent/50">
                        <td className="py-3 font-medium">{vendor.vendor}</td>
                        <td className="text-right py-3">{formatCurrency(vendor.current)}</td>
                        <td className="text-right py-3">{vendor.days30 > 0 ? formatCurrency(vendor.days30) : '-'}</td>
                        <td className="text-right py-3">{vendor.days60 > 0 ? formatCurrency(vendor.days60) : '-'}</td>
                        <td className="text-right py-3">{vendor.days90 > 0 ? formatCurrency(vendor.days90) : '-'}</td>
                        <td className="text-right py-3 font-medium">{formatCurrency(vendor.total)}</td>
                        <td className={`text-right py-3 font-medium ${vendor.overdue > 0 ? 'text-red-600' : ''}`}>
                          {vendor.overdue > 0 ? formatCurrency(vendor.overdue) : '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 font-bold">
                      <td className="py-2">Totals</td>
                      <td className="text-right py-2">
                        {formatCurrency(vendorAgingData.reduce((sum, v) => sum + v.current, 0))}
                      </td>
                      <td className="text-right py-2">
                        {formatCurrency(vendorAgingData.reduce((sum, v) => sum + v.days30, 0))}
                      </td>
                      <td className="text-right py-2">
                        {formatCurrency(vendorAgingData.reduce((sum, v) => sum + v.days60, 0))}
                      </td>
                      <td className="text-right py-2">
                        {formatCurrency(vendorAgingData.reduce((sum, v) => sum + v.days90, 0))}
                      </td>
                      <td className="text-right py-2">
                        {formatCurrency(vendorAgingData.reduce((sum, v) => sum + v.total, 0))}
                      </td>
                      <td className="text-right py-2 text-red-600">
                        {formatCurrency(vendorAgingData.reduce((sum, v) => sum + v.overdue, 0))}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Purchase Tax */}
        <TabsContent value="tax" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Tax Paid Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={purchaseTaxData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="period" />
                      <YAxis />
                      <ChartTooltip />
                      <Bar dataKey="taxPaid" fill="#8884D8" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tax Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-center">
                      {formatCurrency(purchaseTaxData.reduce((sum, item) => sum + item.taxPaid, 0))}
                    </div>
                    <div className="text-sm text-muted-foreground text-center">Total Tax Paid (6 months)</div>
                  </div>
                  
                  <div className="space-y-3">
                    {purchaseTaxData.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-2 hover:bg-accent/50 rounded">
                        <span className="text-sm">{item.period}</span>
                        <div className="text-right">
                          <div className="font-medium">{formatCurrency(item.taxPaid)}</div>
                          <div className="text-xs text-muted-foreground">
                            on {formatCurrency(item.taxableAmount)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}