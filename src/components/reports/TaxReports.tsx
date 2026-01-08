import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { 
  Calculator,
  FileText,
  AlertTriangle,
  CheckCircle,
  Download,
  Calendar,
  DollarSign,
  TrendingUp,
  Archive,
  Shield,
  Send,
  Clock,
  Settings,
  Globe,
  Eye,
  Printer,
  Filter,
  Search,
  BarChart3,
  PieChart,
  Target,
  Bell,
  MapPin,
  Building2,
  Users,
  Zap,
  BookOpen,
  ExternalLink,
  RefreshCw,
  Plus,
  Edit,
  Trash2
} from 'lucide-react';
import { ChartContainer, ChartTooltip } from '../ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, PieChart as PieChartComponent, Pie, Cell, AreaChart, Area } from 'recharts';
import { toast } from 'sonner';

// Enhanced Mock Data for Tax Reports
const taxSummaryData = {
  currentPeriod: {
    salesTax: 7800,
    purchaseTax: 4200,
    netTaxLiability: 3600,
    filingDue: '2024-02-15',
    complianceScore: 92
  },
  previousPeriod: {
    salesTax: 7200,
    purchaseTax: 3900,
    netTaxLiability: 3300,
    complianceScore: 89
  },
  yearToDate: {
    salesTax: 45600,
    purchaseTax: 24800,
    netTaxLiability: 20800,
    filings: 12,
    penalties: 50
  }
};

const vatReturnData = {
  period: 'January 2024',
  vatOnSales: 7800,
  vatOnPurchases: 4200,
  netVat: 3600,
  status: 'due',
  dueDate: '2024-02-15',
  jurisdiction: 'UK',
  currency: 'GBP',
  details: [
    { description: 'Standard Rate Sales (20%)', netAmount: 39000, vatAmount: 7800, rate: '20%' },
    { description: 'Standard Rate Purchases (20%)', netAmount: 21000, vatAmount: 4200, rate: '20%' },
    { description: 'Zero Rate Sales', netAmount: 5000, vatAmount: 0, rate: '0%' },
    { description: 'Exempt Sales', netAmount: 2000, vatAmount: 0, rate: 'Exempt' },
    { description: 'Reduced Rate Sales (5%)', netAmount: 3000, vatAmount: 150, rate: '5%' }
  ]
};

const multiJurisdictionData = [
  { jurisdiction: 'United Kingdom', currency: 'GBP', salesTax: 7800, purchaseTax: 4200, netTax: 3600, dueDate: '2024-02-15', status: 'due' },
  { jurisdiction: 'European Union', currency: 'EUR', salesTax: 6500, purchaseTax: 3200, netTax: 3300, dueDate: '2024-02-20', status: 'filed' },
  { jurisdiction: 'United States', currency: 'USD', salesTax: 8900, purchaseTax: 4800, netTax: 4100, dueDate: '2024-02-28', status: 'due' },
  { jurisdiction: 'Canada', currency: 'CAD', salesTax: 3200, purchaseTax: 1800, netTax: 1400, dueDate: '2024-03-01', status: 'pending' }
];

const monthlyTaxData = [
  { month: 'Jul', salesTax: 6800, purchaseTax: 3600, netTax: 3200, complianceScore: 88 },
  { month: 'Aug', salesTax: 7200, purchaseTax: 3900, netTax: 3300, complianceScore: 89 },
  { month: 'Sep', salesTax: 7800, purchaseTax: 4200, netTax: 3600, complianceScore: 91 },
  { month: 'Oct', salesTax: 8200, purchaseTax: 4500, netTax: 3700, complianceScore: 92 },
  { month: 'Nov', salesTax: 7900, purchaseTax: 4100, netTax: 3800, complianceScore: 90 },
  { month: 'Dec', salesTax: 8500, purchaseTax: 4800, netTax: 3700, complianceScore: 93 },
  { month: 'Jan', salesTax: 8900, purchaseTax: 5200, netTax: 3700, complianceScore: 92 }
];

const taxByItemData = [
  { item: 'Software Licenses', salesTax: 9000, purchaseTax: 0, netTax: 9000, rate: '20%', transactions: 45 },
  { item: 'Consulting Services', salesTax: 6400, purchaseTax: 0, netTax: 6400, rate: '20%', transactions: 32 },
  { item: 'Office Supplies', salesTax: 0, purchaseTax: 2100, netTax: -2100, rate: '20%', transactions: 78 },
  { item: 'Equipment', salesTax: 0, purchaseTax: 1800, netTax: -1800, rate: '20%', transactions: 12 },
  { item: 'Professional Services', salesTax: 0, purchaseTax: 300, netTax: -300, rate: '20%', transactions: 8 },
  { item: 'Digital Products', salesTax: 4500, purchaseTax: 0, netTax: 4500, rate: '20%', transactions: 156 },
  { item: 'Training Materials', salesTax: 1200, purchaseTax: 0, netTax: 1200, rate: '5%', transactions: 24 }
];

const taxAuditData = [
  { date: '2024-01-15', transaction: 'INV-001', type: 'Sales', customer: 'Acme Corp', amount: 1200, taxAmount: 240, rate: '20%', status: 'verified', jurisdiction: 'UK' },
  { date: '2024-01-14', transaction: 'BILL-045', type: 'Purchase', vendor: 'Office Supply Co', amount: 800, taxAmount: 160, rate: '20%', status: 'verified', jurisdiction: 'UK' },
  { date: '2024-01-13', transaction: 'INV-002', type: 'Sales', customer: 'Global Industries', amount: 1500, taxAmount: 300, rate: '20%', status: 'verified', jurisdiction: 'UK' },
  { date: '2024-01-12', transaction: 'BILL-046', type: 'Purchase', vendor: 'Tech Equipment Ltd', amount: 600, taxAmount: 120, rate: '20%', status: 'pending', jurisdiction: 'UK' },
  { date: '2024-01-11', transaction: 'INV-003', type: 'Sales', customer: 'Tech Solutions', amount: 2000, taxAmount: 100, rate: '5%', status: 'verified', jurisdiction: 'UK' },
  { date: '2024-01-10', transaction: 'BILL-047', type: 'Purchase', vendor: 'Professional Services', amount: 450, taxAmount: 90, rate: '20%', status: 'verified', jurisdiction: 'UK' }
];

const taxFilingHistory = [
  { period: 'December 2023', jurisdiction: 'UK', dueDate: '2024-01-15', filedDate: '2024-01-12', amount: 3200, status: 'filed', penalty: 0, confirmationNumber: 'VAT-UK-202312-001' },
  { period: 'November 2023', jurisdiction: 'UK', dueDate: '2023-12-15', filedDate: '2023-12-14', amount: 2900, status: 'filed', penalty: 0, confirmationNumber: 'VAT-UK-202311-001' },
  { period: 'October 2023', jurisdiction: 'UK', dueDate: '2023-11-15', filedDate: '2023-11-18', amount: 3100, status: 'filed', penalty: 50, confirmationNumber: 'VAT-UK-202310-001' },
  { period: 'December 2023', jurisdiction: 'EU', dueDate: '2024-01-20', filedDate: '2024-01-18', amount: 2800, status: 'filed', penalty: 0, confirmationNumber: 'VAT-EU-202312-001' },
  { period: 'December 2023', jurisdiction: 'US', dueDate: '2024-01-31', filedDate: '2024-01-28', amount: 3400, status: 'filed', penalty: 0, confirmationNumber: 'ST-US-202312-001' }
];

const complianceItems = [
  { item: 'VAT Registration Numbers', status: 'complete', description: 'All required VAT numbers are valid and up to date' },
  { item: 'Tax Rate Configuration', status: 'complete', description: 'Tax rates are properly configured for all jurisdictions' },
  { item: 'Reverse Charge Rules', status: 'warning', description: 'Some reverse charge rules need review' },
  { item: 'Digital Services Tax', status: 'complete', description: 'DST rules properly implemented' },
  { item: 'Cross-Border Reporting', status: 'error', description: 'EU cross-border reporting setup incomplete' },
  { item: 'Tax Exemption Certificates', status: 'complete', description: 'All exemption certificates are current' }
];

const taxRatesByJurisdiction = [
  { jurisdiction: 'UK', standardRate: 20, reducedRate: 5, zeroRate: 0, exemptCategories: ['Financial Services', 'Insurance'] },
  { jurisdiction: 'EU (Germany)', standardRate: 19, reducedRate: 7, zeroRate: 0, exemptCategories: ['Medical Services', 'Education'] },
  { jurisdiction: 'US (California)', standardRate: 8.25, reducedRate: 0, zeroRate: 0, exemptCategories: ['Food', 'Prescription Drugs'] },
  { jurisdiction: 'Canada (Ontario)', standardRate: 13, reducedRate: 0, zeroRate: 0, exemptCategories: ['Basic Groceries', 'Medical Devices'] }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82ca9d'];

export default function TaxReports() {
  const [activeReport, setActiveReport] = useState('overview');
  const [taxPeriod, setTaxPeriod] = useState('current-month');
  const [selectedJurisdiction, setSelectedJurisdiction] = useState('all');
  const [isFilingDialogOpen, setIsFilingDialogOpen] = useState(false);
  const [isSettingsDialogOpen, setIsSettingsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const formatCurrency = (amount: number, currency: string = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'filed': 
      case 'complete': return 'text-green-600';
      case 'due': 
      case 'pending': return 'text-orange-600';
      case 'overdue': 
      case 'error': return 'text-red-600';
      case 'verified': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'filed':
      case 'verified':
      case 'complete': return 'default';
      case 'due':
      case 'pending':
      case 'warning': return 'secondary';
      case 'overdue':
      case 'error': return 'destructive';
      default: return 'outline';
    }
  };

  const handleFileVATReturn = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsFilingDialogOpen(false);
    
    toast.success('VAT Return Filed Successfully', {
      description: `VAT Return for ${vatReturnData.period} has been filed. Amount: ${formatCurrency(vatReturnData.netVat, vatReturnData.currency)}`
    });
  };

  const handleExportReport = (reportType: string) => {
    toast.success('Report Exported', {
      description: `${reportType} report has been exported successfully.`
    });
  };

  const filteredAuditData = taxAuditData.filter(item => 
    item.transaction.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.customer?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.vendor?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2>Tax Reports</h2>
          <p className="text-muted-foreground">
            Comprehensive tax compliance, filing, and analytics across all jurisdictions
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={selectedJurisdiction} onValueChange={setSelectedJurisdiction}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select jurisdiction" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Jurisdictions</SelectItem>
              <SelectItem value="uk">United Kingdom</SelectItem>
              <SelectItem value="eu">European Union</SelectItem>
              <SelectItem value="us">United States</SelectItem>
              <SelectItem value="ca">Canada</SelectItem>
            </SelectContent>
          </Select>
          <Select value={taxPeriod} onValueChange={setTaxPeriod}>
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
          <Button variant="outline" size="sm" onClick={() => setIsSettingsDialogOpen(true)}>
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleExportReport('Tax Summary')}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Sales Tax Collected</p>
                <p className="text-2xl font-bold">{formatCurrency(taxSummaryData.currentPeriod.salesTax)}</p>
                <div className="text-xs text-green-600 mt-1">
                  +{((taxSummaryData.currentPeriod.salesTax - taxSummaryData.previousPeriod.salesTax) / taxSummaryData.previousPeriod.salesTax * 100).toFixed(1)}%
                </div>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Purchase Tax Paid</p>
                <p className="text-2xl font-bold">{formatCurrency(taxSummaryData.currentPeriod.purchaseTax)}</p>
                <div className="text-xs text-blue-600 mt-1">
                  +{((taxSummaryData.currentPeriod.purchaseTax - taxSummaryData.previousPeriod.purchaseTax) / taxSummaryData.previousPeriod.purchaseTax * 100).toFixed(1)}%
                </div>
              </div>
              <DollarSign className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Net Tax Liability</p>
                <p className="text-2xl font-bold">{formatCurrency(taxSummaryData.currentPeriod.netTaxLiability)}</p>
                <div className="text-xs text-orange-600 mt-1">
                  Due: {formatDate(taxSummaryData.currentPeriod.filingDue)}
                </div>
              </div>
              <Calculator className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Compliance Score</p>
                <p className="text-2xl font-bold">{taxSummaryData.currentPeriod.complianceScore}%</p>
                <div className="mt-2">
                  <Progress value={taxSummaryData.currentPeriod.complianceScore} className="h-2" />
                </div>
              </div>
              <Shield className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Jurisdictions</p>
                <p className="text-2xl font-bold">{multiJurisdictionData.length}</p>
                <div className="text-xs text-muted-foreground mt-1">
                  {multiJurisdictionData.filter(j => j.status === 'due').length} pending filings
                </div>
              </div>
              <Globe className="w-8 h-8 text-indigo-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Report Tabs */}
      <Tabs value={activeReport} onValueChange={setActiveReport} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="vat-return">VAT Returns</TabsTrigger>
          <TabsTrigger value="multi-jurisdiction">Multi-Jurisdiction</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="audit-trail">Audit Trail</TabsTrigger>
        </TabsList>

        {/* Overview */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Tax Trend</CardTitle>
                <CardDescription>Tax collection and payment trends over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyTaxData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip />
                      <Area dataKey="salesTax" stackId="1" name="Sales Tax" fill="#0088FE" />
                      <Area dataKey="purchaseTax" stackId="1" name="Purchase Tax" fill="#00C49F" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tax by Category</CardTitle>
                <CardDescription>Distribution of tax across different categories</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChartComponent>
                      <Pie
                        data={taxByItemData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={120}
                        dataKey="netTax"
                        nameKey="item"
                      >
                        {taxByItemData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <ChartTooltip />
                    </PieChartComponent>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Filings */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Tax Filings</CardTitle>
              <CardDescription>Important filing deadlines across all jurisdictions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {multiJurisdictionData.filter(j => j.status === 'due').map((filing, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                      <div>
                        <div className="font-medium">{filing.jurisdiction} VAT Return</div>
                        <div className="text-sm text-muted-foreground">
                          Due: {formatDate(filing.dueDate)}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{formatCurrency(filing.netTax, filing.currency)}</div>
                      <Badge variant="secondary" className="text-xs">
                        {Math.ceil((new Date(filing.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* VAT Returns */}
        <TabsContent value="vat-return" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>VAT Return - {vatReturnData.period}</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {vatReturnData.jurisdiction}
                      </Badge>
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        Due {formatDate(vatReturnData.dueDate)}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Generate
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* VAT Details Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-2">Description</th>
                            <th className="text-right py-2">Net Amount</th>
                            <th className="text-right py-2">VAT Amount</th>
                            <th className="text-center py-2">Rate</th>
                          </tr>
                        </thead>
                        <tbody>
                          {vatReturnData.details.map((item, index) => (
                            <tr key={index} className="border-b hover:bg-accent/50">
                              <td className="py-2">{item.description}</td>
                              <td className="text-right py-2">{formatCurrency(item.netAmount, vatReturnData.currency)}</td>
                              <td className="text-right py-2">{formatCurrency(item.vatAmount, vatReturnData.currency)}</td>
                              <td className="text-center py-2">
                                <Badge variant="outline" className="text-xs">
                                  {item.rate}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* VAT Calculation Summary */}
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>VAT on Sales</span>
                          <span className="font-medium">{formatCurrency(vatReturnData.vatOnSales, vatReturnData.currency)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>VAT on Purchases</span>
                          <span className="font-medium">({formatCurrency(vatReturnData.vatOnPurchases, vatReturnData.currency)})</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between text-lg font-bold">
                          <span>Net VAT Payable</span>
                          <span>{formatCurrency(vatReturnData.netVat, vatReturnData.currency)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              {/* Filing Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Filing Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-orange-500" />
                      <span className="font-medium">Awaiting Filing</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Due Date: {formatDate(vatReturnData.dueDate)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Amount Due: {formatCurrency(vatReturnData.netVat, vatReturnData.currency)}
                    </div>
                    
                    <Dialog open={isFilingDialogOpen} onOpenChange={setIsFilingDialogOpen}>
                      <DialogTrigger asChild>
                        <Button className="w-full">
                          <FileText className="w-4 h-4 mr-2" />
                          File VAT Return
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>File VAT Return</DialogTitle>
                          <DialogDescription>
                            You are about to file your VAT return for {vatReturnData.period} in {vatReturnData.jurisdiction}. Please review the details below.
                          </DialogDescription>
                        </DialogHeader>
                        
                        <div className="space-y-4">
                          <div className="bg-muted/50 p-4 rounded-lg">
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span>Period:</span>
                                <span className="font-medium">{vatReturnData.period}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Jurisdiction:</span>
                                <span className="font-medium">{vatReturnData.jurisdiction}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>VAT on Sales:</span>
                                <span className="font-medium">{formatCurrency(vatReturnData.vatOnSales, vatReturnData.currency)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>VAT on Purchases:</span>
                                <span className="font-medium">{formatCurrency(vatReturnData.vatOnPurchases, vatReturnData.currency)}</span>
                              </div>
                              <Separator />
                              <div className="flex justify-between text-lg font-bold">
                                <span>Net VAT Payable:</span>
                                <span>{formatCurrency(vatReturnData.netVat, vatReturnData.currency)}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2 text-sm text-amber-600 bg-amber-50 p-3 rounded-lg">
                            <AlertTriangle className="w-4 h-4" />
                            <span>This action will submit your VAT return to the tax authorities and cannot be undone.</span>
                          </div>
                          
                          <div className="flex gap-3">
                            <Button variant="outline" onClick={() => setIsFilingDialogOpen(false)} className="flex-1">
                              Cancel
                            </Button>
                            <Button onClick={handleFileVATReturn} disabled={isSubmitting} className="flex-1">
                              {isSubmitting ? (
                                <>
                                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                                  Filing...
                                </>
                              ) : (
                                <>
                                  <Send className="w-4 h-4 mr-2" />
                                  File Return
                                </>
                              )}
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Filings */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Filings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {taxFilingHistory.slice(0, 3).map((filing, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                        <div>
                          <div className="text-sm font-medium">{filing.period}</div>
                          <div className="text-xs text-muted-foreground">
                            {filing.jurisdiction} • Filed: {formatDate(filing.filedDate)}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">{formatCurrency(filing.amount)}</div>
                          <Badge variant={getStatusBadgeVariant(filing.status)} className="text-xs">
                            {filing.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Multi-Jurisdiction */}
        <TabsContent value="multi-jurisdiction" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Multi-Jurisdiction Tax Overview</CardTitle>
              <CardDescription>
                Tax obligations and filing status across all jurisdictions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {multiJurisdictionData.map((jurisdiction, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-medium">{jurisdiction.jurisdiction}</h4>
                            <p className="text-sm text-muted-foreground">
                              Due: {formatDate(jurisdiction.dueDate)}
                            </p>
                          </div>
                        </div>
                        <Badge variant={getStatusBadgeVariant(jurisdiction.status)} className="text-xs">
                          {jurisdiction.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Sales Tax:</span>
                          <div className="font-medium">{formatCurrency(jurisdiction.salesTax, jurisdiction.currency)}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Purchase Tax:</span>
                          <div className="font-medium">{formatCurrency(jurisdiction.purchaseTax, jurisdiction.currency)}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Net Tax:</span>
                          <div className="font-medium">{formatCurrency(jurisdiction.netTax, jurisdiction.currency)}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 mt-4">
                        <Button variant="outline" size="sm">
                          <Eye className="w-3 h-3 mr-1" />
                          View Details
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="w-3 h-3 mr-1" />
                          Export
                        </Button>
                        {jurisdiction.status === 'due' && (
                          <Button size="sm">
                            <FileText className="w-3 h-3 mr-1" />
                            File Return
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tax Rates by Jurisdiction */}
          <Card>
            <CardHeader>
              <CardTitle>Tax Rates by Jurisdiction</CardTitle>
              <CardDescription>
                Current tax rates and configurations for all active jurisdictions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Jurisdiction</th>
                      <th className="text-center py-2">Standard Rate</th>
                      <th className="text-center py-2">Reduced Rate</th>
                      <th className="text-center py-2">Zero Rate</th>
                      <th className="text-left py-2">Exempt Categories</th>
                    </tr>
                  </thead>
                  <tbody>
                    {taxRatesByJurisdiction.map((rate, index) => (
                      <tr key={index} className="border-b hover:bg-accent/50">
                        <td className="py-3 font-medium">{rate.jurisdiction}</td>
                        <td className="text-center py-3">
                          <Badge variant="outline" className="text-xs">
                            {rate.standardRate}%
                          </Badge>
                        </td>
                        <td className="text-center py-3">
                          <Badge variant="outline" className="text-xs">
                            {rate.reducedRate}%
                          </Badge>
                        </td>
                        <td className="text-center py-3">
                          <Badge variant="outline" className="text-xs">
                            {rate.zeroRate}%
                          </Badge>
                        </td>
                        <td className="py-3 text-sm text-muted-foreground">
                          {rate.exemptCategories.join(', ')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Tax Analysis by Item Category</CardTitle>
                <CardDescription>
                  Breakdown of tax collected and paid by item categories
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2">Category</th>
                        <th className="text-right py-2">Sales Tax</th>
                        <th className="text-right py-2">Purchase Tax</th>
                        <th className="text-right py-2">Net Tax</th>
                        <th className="text-center py-2">Transactions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {taxByItemData.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-accent/50">
                          <td className="py-2 font-medium">{item.item}</td>
                          <td className="text-right py-2">
                            {item.salesTax > 0 ? formatCurrency(item.salesTax) : '-'}
                          </td>
                          <td className="text-right py-2">
                            {item.purchaseTax > 0 ? formatCurrency(item.purchaseTax) : '-'}
                          </td>
                          <td className={`text-right py-2 font-medium ${item.netTax < 0 ? 'text-red-600' : 'text-green-600'}`}>
                            {formatCurrency(Math.abs(item.netTax))}
                          </td>
                          <td className="text-center py-2">{item.transactions}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Compliance Score Trend</CardTitle>
                <CardDescription>
                  Tax compliance score over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyTaxData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis domain={[80, 100]} />
                      <ChartTooltip />
                      <Line type="monotone" dataKey="complianceScore" stroke="#8884d8" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filing History */}
          <Card>
            <CardHeader>
              <CardTitle>Filing History & Performance</CardTitle>
              <CardDescription>
                Complete history of tax filings across all jurisdictions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Period</th>
                      <th className="text-left py-2">Jurisdiction</th>
                      <th className="text-right py-2">Due Date</th>
                      <th className="text-right py-2">Filed Date</th>
                      <th className="text-right py-2">Amount</th>
                      <th className="text-right py-2">Penalty</th>
                      <th className="text-center py-2">Status</th>
                      <th className="text-left py-2">Confirmation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {taxFilingHistory.map((filing, index) => (
                      <tr key={index} className="border-b hover:bg-accent/50">
                        <td className="py-3 font-medium">{filing.period}</td>
                        <td className="py-3">{filing.jurisdiction}</td>
                        <td className="text-right py-3">{formatDate(filing.dueDate)}</td>
                        <td className="text-right py-3">{formatDate(filing.filedDate)}</td>
                        <td className="text-right py-3 font-medium">{formatCurrency(filing.amount)}</td>
                        <td className={`text-right py-3 ${filing.penalty > 0 ? 'text-red-600 font-medium' : ''}`}>
                          {filing.penalty > 0 ? formatCurrency(filing.penalty) : '-'}
                        </td>
                        <td className="text-center py-3">
                          <Badge variant={getStatusBadgeVariant(filing.status)} className="text-xs">
                            {filing.status}
                          </Badge>
                        </td>
                        <td className="py-3 text-xs text-muted-foreground">{filing.confirmationNumber}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Compliance */}
        <TabsContent value="compliance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Tax Compliance Dashboard</CardTitle>
              <CardDescription>
                Monitor your tax compliance status across all requirements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {complianceItems.map((item, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                    <div className="mt-1">
                      {item.status === 'complete' && <CheckCircle className="w-5 h-5 text-green-600" />}
                      {item.status === 'warning' && <AlertTriangle className="w-5 h-5 text-yellow-600" />}
                      {item.status === 'error' && <AlertTriangle className="w-5 h-5 text-red-600" />}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{item.item}</div>
                      <div className="text-sm text-muted-foreground">{item.description}</div>
                    </div>
                    <Badge variant={getStatusBadgeVariant(item.status)} className="text-xs">
                      {item.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Compliance Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recommended Actions</CardTitle>
                <CardDescription>
                  Steps to improve your tax compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 p-2 bg-red-50 rounded text-sm">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <span>Complete EU cross-border reporting setup</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-yellow-50 rounded text-sm">
                    <AlertTriangle className="w-4 h-4 text-yellow-600" />
                    <span>Review reverse charge rules for services</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-blue-50 rounded text-sm">
                    <BookOpen className="w-4 h-4 text-blue-600" />
                    <span>Update tax exemption certificates</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
                <CardDescription>
                  Useful resources and external links
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    HMRC VAT Portal
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    EU VAT Information System
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    IRS Business Tax Portal
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Audit Trail */}
        <TabsContent value="audit-trail" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle>Tax Audit Trail</CardTitle>
                  <Shield className="w-5 h-5 text-blue-500" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search transactions..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9 w-64"
                    />
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </div>
              <CardDescription>
                Detailed transaction-level tax audit and verification trail
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Date</th>
                      <th className="text-left py-2">Transaction</th>
                      <th className="text-center py-2">Type</th>
                      <th className="text-left py-2">Party</th>
                      <th className="text-right py-2">Amount</th>
                      <th className="text-right py-2">Tax Amount</th>
                      <th className="text-center py-2">Rate</th>
                      <th className="text-center py-2">Status</th>
                      <th className="text-center py-2">Jurisdiction</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAuditData.map((audit, index) => (
                      <tr key={index} className="border-b hover:bg-accent/50">
                        <td className="py-3 text-sm">{formatDate(audit.date)}</td>
                        <td className="py-3">
                          <div className="font-medium">{audit.transaction}</div>
                        </td>
                        <td className="text-center py-3">
                          <Badge variant={audit.type === 'Sales' ? 'default' : 'secondary'} className="text-xs">
                            {audit.type}
                          </Badge>
                        </td>
                        <td className="py-3 text-sm">
                          {audit.customer || audit.vendor}
                        </td>
                        <td className="text-right py-3 font-medium">{formatCurrency(audit.amount)}</td>
                        <td className="text-right py-3">{formatCurrency(audit.taxAmount)}</td>
                        <td className="text-center py-3 text-sm">
                          <Badge variant="outline" className="text-xs">
                            {audit.rate}
                          </Badge>
                        </td>
                        <td className="text-center py-3">
                          <Badge variant={getStatusBadgeVariant(audit.status)} className="text-xs">
                            {audit.status === 'verified' ? (
                              <div className="flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" />
                                Verified
                              </div>
                            ) : (
                              audit.status
                            )}
                          </Badge>
                        </td>
                        <td className="text-center py-3 text-sm">{audit.jurisdiction}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Tax Settings Dialog */}
      <Dialog open={isSettingsDialogOpen} onOpenChange={setIsSettingsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Tax Settings</DialogTitle>
            <DialogDescription>
              Configure tax settings, rates, and jurisdictions
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            <div className="space-y-4">
              <h4 className="font-medium">Default Settings</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Default Currency</Label>
                  <Select defaultValue="USD">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD - US Dollar</SelectItem>
                      <SelectItem value="GBP">GBP - British Pound</SelectItem>
                      <SelectItem value="EUR">EUR - Euro</SelectItem>
                      <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tax Year</Label>
                  <Select defaultValue="2024">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2023">2023</SelectItem>
                      <SelectItem value="2022">2022</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h4 className="font-medium">Active Jurisdictions</h4>
              <div className="space-y-2">
                {multiJurisdictionData.map((jurisdiction, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="font-medium">{jurisdiction.jurisdiction}</span>
                      <Badge variant="outline" className="text-xs">
                        {jurisdiction.currency}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Add Jurisdiction
              </Button>
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="outline" onClick={() => setIsSettingsDialogOpen(false)} className="flex-1">
                Cancel
              </Button>
              <Button className="flex-1">
                Save Settings
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}