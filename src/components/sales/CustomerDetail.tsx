import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ArrowLeft, Edit, Mail, Phone, Globe, MapPin, CreditCard, Calendar } from 'lucide-react';
import { toast } from 'sonner'

const CustomerDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock customer data - in real app this would come from API/props
  const customers = [
    {
      id: 1,
      companyName: 'Acme Corporation',
      firstName: 'John',
      lastName: 'Smith',
      email: 'john@acme.com',
      phone: '+1-555-0123',
      website: 'https://acme.com',
      taxNumber: 'TAX123456',
      status: 'active',
      currency: 'USD',
      paymentTerms: '30',
      creditLimit: 50000,
      totalSales: 25000,
      outstandingBalance: 5000,
      billingAddress: {
        street: '123 Business St',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        country: 'USA'
      },
      shippingAddress: {
        street: '123 Business St',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        country: 'USA'
      },
      notes: 'Preferred customer with excellent payment history. Always pays invoices on time and has been with us for over 3 years.',
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-20T15:30:00Z'
    },
    {
      id: 2,
      companyName: 'Tech Solutions Inc',
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah@techsolutions.com',
      phone: '+1-555-0456',
      website: 'https://techsolutions.com',
      taxNumber: 'TAX789012',
      status: 'active',
      currency: 'USD',
      paymentTerms: '15',
      creditLimit: 75000,
      totalSales: 45000,
      outstandingBalance: 0,
      billingAddress: {
        street: '456 Tech Ave',
        city: 'San Francisco',
        state: 'CA',
        zip: '94105',
        country: 'USA'
      },
      shippingAddress: {
        street: '456 Tech Ave',
        city: 'San Francisco',
        state: 'CA',
        zip: '94105',
        country: 'USA'
      },
      notes: 'Technology consulting firm. Requires detailed invoices with project breakdowns.',
      createdAt: '2024-02-01T09:15:00Z',
      updatedAt: '2024-02-10T11:45:00Z'
    },
    {
      id: 3,
      companyName: 'Global Enterprises',
      firstName: 'Michael',
      lastName: 'Brown',
      email: 'michael@global.com',
      phone: '+1-555-0789',
      website: 'https://global.com',
      taxNumber: 'TAX345678',
      status: 'inactive',
      currency: 'EUR',
      paymentTerms: '45',
      creditLimit: 30000,
      totalSales: 12000,
      outstandingBalance: 2500,
      billingAddress: {
        street: '789 Global Blvd',
        city: 'Chicago',
        state: 'IL',
        zip: '60601',
        country: 'USA'
      },
      shippingAddress: {
        street: '789 Global Blvd',
        city: 'Chicago',
        state: 'IL',
        zip: '60601',
        country: 'USA'
      },
      notes: 'Large enterprise client. Contact requires approval from procurement department for all purchases.',
      createdAt: '2024-01-30T14:20:00Z',
      updatedAt: '2024-02-05T16:10:00Z'
    }
  ];

  // Mock recent transactions
  const recentTransactions = [
    {
      id: 1,
      type: 'invoice',
      number: 'INV-001',
      date: '2024-02-15',
      amount: 5500,
      status: 'sent',
      description: 'Consulting Services - February 2024'
    },
    {
      id: 2,
      type: 'payment',
      number: 'PAY-001',
      date: '2024-02-10',
      amount: 13200,
      status: 'completed',
      description: 'Payment for INV-002'
    },
    {
      id: 3,
      type: 'invoice',
      number: 'INV-003',
      date: '2024-01-30',
      amount: 3300,
      status: 'overdue',
      description: 'Design Services - January 2024'
    }
  ];

  const customer = customers.find(c => c.id === parseInt(id || ''));

  if (!customer) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <h1>Customer Not Found</h1>
          <p className="text-muted-foreground mb-4">The customer you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/customers')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Customers
          </Button>
        </div>
      </div>
    );
  }

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { label: 'Active', variant: 'default' as const },
      inactive: { label: 'Inactive', variant: 'secondary' as const },
      suspended: { label: 'Suspended', variant: 'destructive' as const }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.active;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const getTransactionStatusBadge = (status: string) => {
    const statusConfig = {
      sent: { label: 'Sent', variant: 'default' as const , className: ''},
      paid: { label: 'Paid', variant: 'default' as const, className: 'bg-green-100 text-green-800' },
      completed: { label: 'Completed', variant: 'default' as const, className: 'bg-green-100 text-green-800' },
      overdue: { label: 'Overdue', variant: 'destructive' as const , className: ''},
      draft: { label: 'Draft', variant: 'secondary' as const , className: ''}
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;
    return (
      <Badge 
        variant={config.variant} 
        className={config.className}
      >
        {config.label}
      </Badge>
    );
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/customers')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Customers
        </Button>
        <div className="flex justify-between items-start">
          <div>
            <h1>{customer.companyName || `${customer.firstName} ${customer.lastName}`}</h1>
            <p className="text-muted-foreground">Customer Details</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate(`/customers/edit/${customer.id}`)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit Customer
            </Button>
            {getStatusBadge(customer.status)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {customer.companyName && (
                <div>
                  <p className="text-sm text-muted-foreground">Company</p>
                  <p className="font-medium">{customer.companyName}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-muted-foreground">Contact Person</p>
                <p className="font-medium">{customer.firstName} {customer.lastName}</p>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span>{customer.email}</span>
              </div>
              {customer.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{customer.phone}</span>
                </div>
              )}
              {customer.website && (
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-muted-foreground" />
                  <a href={customer.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    {customer.website}
                  </a>
                </div>
              )}
              {customer.taxNumber && (
                <div>
                  <p className="text-sm text-muted-foreground">Tax Number</p>
                  <p className="font-medium">{customer.taxNumber}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Financial Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Financial Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Total Sales</p>
                <p className="text-2xl font-bold text-green-600">
                  {formatCurrency(customer.totalSales, customer.currency)}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Outstanding Balance</p>
                <p className={`text-2xl font-bold ${customer.outstandingBalance > 0 ? 'text-orange-600' : 'text-green-600'}`}>
                  {formatCurrency(customer.outstandingBalance, customer.currency)}
                </p>
              </div>
            </div>
            <Separator />
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Currency</span>
                <span>{customer.currency}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Payment Terms</span>
                <span>{customer.paymentTerms === '0' ? 'Due on Receipt' : `Net ${customer.paymentTerms} days`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Credit Limit</span>
                <span>{formatCurrency(customer.creditLimit, customer.currency)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Billing Address */}
        <Card>
          <CardHeader>
            <CardTitle>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Billing Address
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p>{customer.billingAddress.street}</p>
              <p>{customer.billingAddress.city}, {customer.billingAddress.state} {customer.billingAddress.zip}</p>
              <p>{customer.billingAddress.country}</p>
            </div>
          </CardContent>
        </Card>

        {/* Shipping Address */}
        <Card>
          <CardHeader>
            <CardTitle>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Shipping Address
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p>{customer.shippingAddress.street}</p>
              <p>{customer.shippingAddress.city}, {customer.shippingAddress.state} {customer.shippingAddress.zip}</p>
              <p>{customer.shippingAddress.country}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Number</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTransactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {transaction.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">{transaction.number}</TableCell>
                    <TableCell>{formatDate(transaction.date)}</TableCell>
                    <TableCell>{transaction.description}</TableCell>
                    <TableCell>{formatCurrency(transaction.amount, customer.currency)}</TableCell>
                    <TableCell>
                      {getTransactionStatusBadge(transaction.status)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      {customer.notes && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{customer.notes}</p>
          </CardContent>
        </Card>
      )}

      {/* Account Information */}
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Account Information
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Customer Since</p>
              <p className="font-medium">{formatDate(customer.createdAt)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Last Updated</p>
              <p className="font-medium">{formatDate(customer.updatedAt)}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CustomerDetail;