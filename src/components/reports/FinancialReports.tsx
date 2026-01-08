import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { 
  Calendar,
  Download,
  TrendingUp,
  TrendingDown,
  Printer,
  RefreshCw,
  Settings,
  FileText,
  Plus,
  Save,
  DollarSign
} from 'lucide-react';
import { ChartContainer, ChartTooltip } from '../ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line } from 'recharts';
import { 
  INCOME_STATEMENT_DATA, 
  BALANCE_SHEET_DATA, 
  CASH_FLOW_DATA, 
  TRIAL_BALANCE_DATA 
} from './mockData';
import { formatCurrency, getChangeColor, getChangeIcon } from './utils';
import { toast } from 'sonner';

export default function FinancialReports() {
  const [activeReport, setActiveReport] = useState('income-statement');
  const [dateRange, setDateRange] = useState('current-month');
  const [isBudgetDialogOpen, setIsBudgetDialogOpen] = useState(false);

  // Budget configuration state
  const [budgetCategories, setBudgetCategories] = useState([
    { id: '1', name: 'Revenue', budgetAmount: '', actualAmount: '125000', type: 'income' },
    { id: '2', name: 'Cost of Goods Sold', budgetAmount: '', actualAmount: '45000', type: 'expense' },
    { id: '3', name: 'Operating Expenses', budgetAmount: '', actualAmount: '35000', type: 'expense' },
    { id: '4', name: 'Marketing', budgetAmount: '', actualAmount: '8000', type: 'expense' },
    { id: '5', name: 'Administrative', budgetAmount: '', actualAmount: '12000', type: 'expense' }
  ]);

  const ratioData = [
    { name: 'Current Ratio', value: 3.6, benchmark: 2.0, status: 'good' },
    { name: 'Quick Ratio', value: 2.4, benchmark: 1.0, status: 'good' },
    { name: 'Debt to Equity', value: 0.45, benchmark: 0.6, status: 'good' },
    { name: 'ROE', value: 32.5, benchmark: 15.0, status: 'excellent' },
    { name: 'Gross Margin %', value: 61.9, benchmark: 40.0, status: 'excellent' },
    { name: 'Net Margin %', value: 32.0, benchmark: 10.0, status: 'excellent' }
  ];

  const handleBudgetAmountChange = (id: string, amount: string) => {
    setBudgetCategories(prev => 
      prev.map(category => 
        category.id === id ? { ...category, budgetAmount: amount } : category
      )
    );
  };

  const handleSaveBudget = async () => {
    const hasEmptyBudgets = budgetCategories.some(cat => !cat.budgetAmount);
    if (hasEmptyBudgets) {
      toast.error('Please enter budget amounts for all categories');
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('Budget Configuration Saved', {
        description: 'Your budget has been configured successfully. Budget vs Actual reports are now available.'
      });
      
      setIsBudgetDialogOpen(false);
    } catch (error) {
      toast.error('Failed to save budget configuration');
    }
  };

  const handleConfigureBudget = () => {
    setIsBudgetDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header with Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h2>Financial Reports</h2>
          <p className="text-muted-foreground">
            Core financial statements and business performance analysis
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
              <SelectItem value="last-year">Last Year</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Report Tabs */}
      <Tabs value={activeReport} onValueChange={setActiveReport} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="income-statement">Income Statement</TabsTrigger>
          <TabsTrigger value="balance-sheet">Balance Sheet</TabsTrigger>
          <TabsTrigger value="cash-flow">Cash Flow</TabsTrigger>
          <TabsTrigger value="trial-balance">Trial Balance</TabsTrigger>
          <TabsTrigger value="ratios">Financial Ratios</TabsTrigger>
          <TabsTrigger value="budget">Budget vs Actual</TabsTrigger>
        </TabsList>

        {/* Income Statement */}
        <TabsContent value="income-statement" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Key Metrics */}
            <div className="lg:col-span-1 space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Key Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Total Revenue</span>
                    <div className="text-right">
                      <div className="font-medium">{formatCurrency(INCOME_STATEMENT_DATA.revenue.totalRevenue)}</div>
                      <div className={`text-xs flex items-center gap-1 ${getChangeColor(INCOME_STATEMENT_DATA.revenue.change)}`}>
                        {getChangeIcon(INCOME_STATEMENT_DATA.revenue.change)}
                        {INCOME_STATEMENT_DATA.revenue.change}%
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Total Expenses</span>
                    <div className="text-right">
                      <div className="font-medium">{formatCurrency(INCOME_STATEMENT_DATA.expenses.totalExpenses)}</div>
                      <div className={`text-xs flex items-center gap-1 ${getChangeColor(-INCOME_STATEMENT_DATA.expenses.change)}`}>
                        {getChangeIcon(-INCOME_STATEMENT_DATA.expenses.change)}
                        {INCOME_STATEMENT_DATA.expenses.change}%
                      </div>
                    </div>
                  </div>
                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Net Income</span>
                      <div className="text-right">
                        <div className="font-bold text-lg">{formatCurrency(INCOME_STATEMENT_DATA.netIncome.amount)}</div>
                        <div className={`text-xs flex items-center gap-1 ${getChangeColor(INCOME_STATEMENT_DATA.netIncome.change)}`}>
                          {getChangeIcon(INCOME_STATEMENT_DATA.netIncome.change)}
                          {INCOME_STATEMENT_DATA.netIncome.change}%
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 text-xs text-muted-foreground">
                      Margin: {INCOME_STATEMENT_DATA.netIncome.margin}%
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Detailed Statement */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Income Statement - {INCOME_STATEMENT_DATA.period}</CardTitle>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Printer className="w-4 h-4 mr-2" />
                        Print
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        PDF
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Revenue Section */}
                    <div>
                      <h4 className="font-medium mb-3">Revenue</h4>
                      <div className="space-y-2 pl-4">
                        <div className="flex justify-between">
                          <span>Sales Revenue</span>
                          <span>{formatCurrency(INCOME_STATEMENT_DATA.revenue.salesRevenue)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Other Revenue</span>
                          <span>{formatCurrency(INCOME_STATEMENT_DATA.revenue.otherRevenue)}</span>
                        </div>
                        <div className="flex justify-between font-medium border-t pt-2">
                          <span>Total Revenue</span>
                          <span>{formatCurrency(INCOME_STATEMENT_DATA.revenue.totalRevenue)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Expenses Section */}
                    <div>
                      <h4 className="font-medium mb-3">Expenses</h4>
                      <div className="space-y-2 pl-4">
                        <div className="flex justify-between">
                          <span>Cost of Goods Sold</span>
                          <span>{formatCurrency(INCOME_STATEMENT_DATA.expenses.costOfGoodsSold)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Operating Expenses</span>
                          <span>{formatCurrency(INCOME_STATEMENT_DATA.expenses.operatingExpenses)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Other Expenses</span>
                          <span>{formatCurrency(INCOME_STATEMENT_DATA.expenses.otherExpenses)}</span>
                        </div>
                        <div className="flex justify-between font-medium border-t pt-2">
                          <span>Total Expenses</span>
                          <span>{formatCurrency(INCOME_STATEMENT_DATA.expenses.totalExpenses)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Net Income */}
                    <div className="border-t pt-4">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Net Income</span>
                        <span className="text-green-600">{formatCurrency(INCOME_STATEMENT_DATA.netIncome.amount)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Other tabs with simplified content */}
        <TabsContent value="balance-sheet">
          <Card>
            <CardHeader>
              <CardTitle>Balance Sheet</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Assets */}
                <div>
                  <h3 className="text-lg font-medium mb-4">Assets</h3>
                  <div className="space-y-4">
                    <div className="border-t pt-2">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total Assets</span>
                        <span>{formatCurrency(BALANCE_SHEET_DATA.assets.totalAssets)}</span>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Liabilities & Equity */}
                <div>
                  <h3 className="text-lg font-medium mb-4">Liabilities & Equity</h3>
                  <div className="space-y-4">
                    <div className="border-t pt-2">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total Liabilities & Equity</span>
                        <span>{formatCurrency(BALANCE_SHEET_DATA.liabilities.totalLiabilities + BALANCE_SHEET_DATA.equity.totalEquity)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Cash Flow */}
        <TabsContent value="cash-flow">
          <Card>
            <CardHeader>
              <CardTitle>Cash Flow Statement</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 mb-6">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={CASH_FLOW_DATA}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <ChartTooltip />
                    <Bar dataKey="operating" name="Operating" fill="#0088FE" />
                    <Bar dataKey="investing" name="Investing" fill="#00C49F" />
                    <Bar dataKey="financing" name="Financing" fill="#FFBB28" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Trial Balance */}
        <TabsContent value="trial-balance">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Trial Balance</CardTitle>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Account</th>
                      <th className="text-right py-2">Debit</th>
                      <th className="text-right py-2">Credit</th>
                      <th className="text-right py-2">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TRIAL_BALANCE_DATA.slice(0, 5).map((account, index) => (
                      <tr key={index} className="border-b">
                        <td className="py-2">{account.account}</td>
                        <td className="text-right py-2">
                          {account.debit > 0 ? formatCurrency(account.debit) : '-'}
                        </td>
                        <td className="text-right py-2">
                          {account.credit > 0 ? formatCurrency(account.credit) : '-'}
                        </td>
                        <td className={`text-right py-2 ${account.balance < 0 ? 'text-red-600' : ''}`}>
                          {formatCurrency(Math.abs(account.balance))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Financial Ratios */}
        <TabsContent value="ratios">
          <Card>
            <CardHeader>
              <CardTitle>Key Financial Ratios</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {ratioData.map((ratio, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <div className="font-medium">{ratio.name}</div>
                      <div className="text-sm text-muted-foreground">
                        Benchmark: {ratio.benchmark}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold">{ratio.value}</div>
                      <Badge 
                        variant={ratio.status === 'excellent' ? 'default' : ratio.status === 'good' ? 'secondary' : 'destructive'}
                        className="text-xs"
                      >
                        {ratio.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Budget vs Actual */}
        <TabsContent value="budget">
          <Card>
            <CardHeader>
              <CardTitle>Budget vs Actual Performance</CardTitle>
              <CardDescription>
                Compare your actual performance against budgeted amounts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Budget Analysis</h3>
                <p className="mb-4">Set up your budgets to enable budget vs actual reporting and track your financial performance.</p>
                
                <Dialog open={isBudgetDialogOpen} onOpenChange={setIsBudgetDialogOpen}>
                  <DialogTrigger asChild>
                    <Button onClick={handleConfigureBudget}>
                      <Settings className="w-4 h-4 mr-2" />
                      Configure Budgets
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Configure Budget</DialogTitle>
                      <DialogDescription>
                        Set budget amounts for different categories to enable budget vs actual analysis.
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-6">
                      <div className="space-y-4">
                        <h4 className="font-medium">Budget Categories</h4>
                        <div className="space-y-3">
                          {budgetCategories.map((category) => (
                            <div key={category.id} className="grid grid-cols-3 gap-4 items-center p-3 border rounded-lg">
                              <div>
                                <div className="font-medium">{category.name}</div>
                                <div className="text-sm text-muted-foreground">
                                  {category.type === 'income' ? 'Income' : 'Expense'}
                                </div>
                              </div>
                              <div className="space-y-1">
                                <Label className="text-xs">Budget Amount</Label>
                                <div className="relative">
                                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                  <Input
                                    type="number"
                                    value={category.budgetAmount}
                                    onChange={(e) => handleBudgetAmountChange(category.id, e.target.value)}
                                    placeholder="0"
                                    className="pl-8"
                                  />
                                </div>
                              </div>
                              <div className="space-y-1">
                                <Label className="text-xs">Actual Amount</Label>
                                <div className="text-sm font-medium">
                                  {formatCurrency(Number(category.actualAmount))}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex gap-3">
                        <Button variant="outline" onClick={() => setIsBudgetDialogOpen(false)} className="flex-1">
                          Cancel
                        </Button>
                        <Button onClick={handleSaveBudget} className="flex-1">
                          <Save className="w-4 h-4 mr-2" />
                          Save Budget
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}