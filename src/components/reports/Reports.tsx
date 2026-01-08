import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { 
  FileBarChart, 
  TrendingUp, 
  Calculator, 
  DollarSign, 
  Download, 
  Calendar,
  Filter,
  BarChart3,
  PieChart,
  LineChart,
  ArrowRight,
  Eye,
  Settings
} from 'lucide-react';

// Import report components
import FinancialReports from './FinancialReports';
import SalesReports from './SalesReports';
import PurchaseReports from './PurchaseReports';
import TaxReports from './TaxReports';
import CustomReports from './CustomReports';

const reportCategories = [
  {
    id: 'financial',
    title: 'Financial Reports',
    description: 'Core financial statements and analysis',
    icon: DollarSign,
    color: 'bg-blue-500',
    count: 8,
    reports: [
      { name: 'Income Statement', description: 'Revenue and expenses overview', popular: true },
      { name: 'Balance Sheet', description: 'Assets, liabilities, and equity', popular: true },
      { name: 'Cash Flow Statement', description: 'Cash inflows and outflows', popular: true },
      { name: 'Trial Balance', description: 'Account balances verification' },
      { name: 'General Ledger', description: 'Complete transaction history' },
      { name: 'Chart of Accounts', description: 'Account structure overview' },
      { name: 'Budget vs Actual', description: 'Performance against budget' },
      { name: 'Financial Ratios', description: 'Key performance indicators' }
    ]
  },
  {
    id: 'sales',
    title: 'Sales Reports',
    description: 'Customer and revenue analysis',
    icon: TrendingUp,
    color: 'bg-green-500',
    count: 6,
    reports: [
      { name: 'Sales Summary', description: 'Overall sales performance', popular: true },
      { name: 'Customer Aging', description: 'Outstanding customer balances', popular: true },
      { name: 'Sales by Customer', description: 'Revenue breakdown by customer' },
      { name: 'Sales by Product', description: 'Product performance analysis' },
      { name: 'Payment Summary', description: 'Payment collection overview' },
      { name: 'Sales Tax Report', description: 'Tax collected on sales' }
    ]
  },
  {
    id: 'purchases',
    title: 'Purchase Reports',
    description: 'Vendor and expense analysis',
    icon: FileBarChart,
    color: 'bg-orange-500',
    count: 5,
    reports: [
      { name: 'Purchase Summary', description: 'Overall purchase analysis' },
      { name: 'Vendor Aging', description: 'Outstanding vendor balances', popular: true },
      { name: 'Expense Report', description: 'Detailed expense breakdown' },
      { name: 'Purchase by Vendor', description: 'Spending by vendor analysis' },
      { name: 'Purchase Tax Report', description: 'Tax paid on purchases' }
    ]
  },
  {
    id: 'tax',
    title: 'Tax Reports',
    description: 'Tax compliance and filing',
    icon: Calculator,
    color: 'bg-purple-500',
    count: 4,
    reports: [
      { name: 'VAT Return', description: 'Value Added Tax filing report' },
      { name: 'Tax Summary', description: 'Overall tax liability overview' },
      { name: 'Tax by Period', description: 'Tax analysis by time period' },
      { name: 'Tax Audit Report', description: 'Detailed tax audit trail' }
    ]
  },
  {
    id: 'custom',
    title: 'Custom Reports',
    description: 'Build your own reports',
    icon: Settings,
    color: 'bg-gray-500',
    count: 3,
    reports: [
      { name: 'Report Builder', description: 'Create custom reports', popular: true },
      { name: 'Saved Reports', description: 'Your saved custom reports' },
      { name: 'Scheduled Reports', description: 'Automated report delivery' }
    ]
  }
];

const quickStats = [
  { label: 'Total Reports', value: '26', icon: FileBarChart, color: 'text-blue-600' },
  { label: 'Generated Today', value: '12', icon: TrendingUp, color: 'text-green-600' },
  { label: 'Scheduled', value: '5', icon: Calendar, color: 'text-orange-600' },
  { label: 'Favorites', value: '8', icon: BarChart3, color: 'text-purple-600' }
];

export default function Reports() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setActiveTab(categoryId);
  };

  const handleReportView = (categoryId: string, reportName: string) => {
    setActiveTab(categoryId);
    // Additional logic for specific report handling can be added here
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Reports & Analytics</h1>
          <p className="text-muted-foreground">
            Generate comprehensive financial reports and business insights
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            Schedule Report
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export All
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {quickStats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="sales">Sales</TabsTrigger>
          <TabsTrigger value="purchases">Purchases</TabsTrigger>
          <TabsTrigger value="tax">Tax</TabsTrigger>
          <TabsTrigger value="custom">Custom</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Popular Reports */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Most Popular Reports
              </CardTitle>
              <CardDescription>
                Frequently accessed reports across all categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {reportCategories.flatMap(category => 
                  category.reports
                    .filter(report => report.popular)
                    .map(report => (
                      <div 
                        key={`${category.id}-${report.name}`}
                        className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => handleReportView(category.id, report.name)}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className={`w-8 h-8 rounded-lg ${category.color} flex items-center justify-center`}>
                            <category.icon className="w-4 h-4 text-white" />
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {category.title.split(' ')[0]}
                          </Badge>
                        </div>
                        <h4 className="font-medium mb-1">{report.name}</h4>
                        <p className="text-sm text-muted-foreground mb-3">{report.description}</p>
                        <Button variant="ghost" size="sm" className="w-full">
                          <Eye className="w-4 h-4 mr-2" />
                          View Report
                        </Button>
                      </div>
                    ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Report Categories */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reportCategories.map((category) => (
              <Card 
                key={category.id} 
                className="cursor-pointer hover:shadow-lg transition-shadow group"
                onClick={() => handleCategorySelect(category.id)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-lg ${category.color} flex items-center justify-center`}>
                        <category.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="group-hover:text-primary transition-colors">
                          {category.title}
                        </CardTitle>
                        <CardDescription>{category.description}</CardDescription>
                      </div>
                    </div>
                    <Badge variant="outline">{category.count}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {category.reports.slice(0, 4).map((report) => (
                      <div key={report.name} className="flex items-center justify-between py-1">
                        <span className="text-sm">{report.name}</span>
                        {report.popular && (
                          <Badge variant="secondary" className="text-xs">Popular</Badge>
                        )}
                      </div>
                    ))}
                    {category.reports.length > 4 && (
                      <div className="text-sm text-muted-foreground pt-2">
                        +{category.reports.length - 4} more reports
                      </div>
                    )}
                  </div>
                  <Button 
                    variant="ghost" 
                    className="w-full mt-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  >
                    View All Reports
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Individual Report Tabs */}
        <TabsContent value="financial">
          <FinancialReports />
        </TabsContent>

        <TabsContent value="sales">
          <SalesReports />
        </TabsContent>

        <TabsContent value="purchases">
          <PurchaseReports />
        </TabsContent>

        <TabsContent value="tax">
          <TaxReports />
        </TabsContent>

        <TabsContent value="custom">
          <CustomReports />
        </TabsContent>
      </Tabs>
    </div>
  );
}