import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Send, Download, Copy } from 'lucide-react';
import InvoiceForm from './InvoiceForm';
import { toast } from 'sonner'

const InvoiceList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [invoices, setInvoices] = useState([
    {
      id: 1,
      invoiceNumber: 'INV-001',
      customerId: 1,
      customerName: 'Acme Corporation',
      date: '2024-02-15',
      dueDate: '2024-03-15',
      status: 'sent',
      currency: 'USD',
      subtotal: 5000,
      taxAmount: 500,
      total: 5500,
      amountPaid: 0,
      amountDue: 5500,
      subject: 'Consulting Services - February 2024',
      lineItems: [
        { id: 1, description: 'Strategic Consulting', quantity: 40, rate: 125, amount: 5000 }
      ],
      createdAt: '2024-02-15T10:00:00Z',
      updatedAt: '2024-02-15T10:00:00Z'
    },
    {
      id: 2,
      invoiceNumber: 'INV-002',
      customerId: 2,
      customerName: 'Tech Solutions Inc',
      date: '2024-02-10',
      dueDate: '2024-02-25',
      status: 'paid',
      currency: 'USD',
      subtotal: 12000,
      taxAmount: 1200,
      total: 13200,
      amountPaid: 13200,
      amountDue: 0,
      subject: 'Software Development Services',
      lineItems: [
        { id: 1, description: 'Frontend Development', quantity: 80, rate: 100, amount: 8000 },
        { id: 2, description: 'Backend Development', quantity: 40, rate: 100, amount: 4000 }
      ],
      createdAt: '2024-02-10T09:00:00Z',
      updatedAt: '2024-02-20T14:30:00Z'
    },
    {
      id: 3,
      invoiceNumber: 'INV-003',
      customerId: 1,
      customerName: 'Acme Corporation',
      date: '2024-01-30',
      dueDate: '2024-02-29',
      status: 'overdue',
      currency: 'USD',
      subtotal: 3000,
      taxAmount: 300,
      total: 3300,
      amountPaid: 0,
      amountDue: 3300,
      subject: 'Design Services - January 2024',
      lineItems: [
        { id: 1, description: 'UI/UX Design', quantity: 30, rate: 100, amount: 3000 }
      ],
      createdAt: '2024-01-30T11:00:00Z',
      updatedAt: '2024-01-30T11:00:00Z'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState<any>(null);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/invoices/new') {
      setEditingInvoice(null);
      setShowForm(true);
    } else if (path.startsWith('/invoices/edit/') && id) {
      const invoiceToEdit = invoices.find(i => i.id === parseInt(id));
      if (invoiceToEdit) {
        setEditingInvoice(invoiceToEdit);
        setShowForm(true);
      } else {
        toast.error('Invoice not found');
        navigate('/invoices');
      }
    } else {
      setShowForm(false);
      setEditingInvoice(null);
    }
  }, [location.pathname, id, invoices, navigate]);

  // Handle conversion from estimate or duplication
  useEffect(() => {
    if (location.state?.convertFrom) {
      const estimateData = location.state.convertFrom;
      // Convert estimate to invoice format
      const invoiceFromEstimate = {
        ...estimateData,
        id: undefined, // Will be set when saving
        invoiceNumber: `INV-${String(Date.now()).slice(-6)}`,
        date: new Date().toISOString().split('T')[0],
        status: 'draft',
        amountPaid: 0,
        amountDue: estimateData.total,
        subject: estimateData.subject.replace('Proposal', 'Invoice')
      };
      setEditingInvoice(invoiceFromEstimate);
      setShowForm(true);
      // Clear the state to prevent re-triggering
      window.history.replaceState({}, document.title);
      toast.success('Estimate converted to invoice. Please review and save.');
    } else if (location.state?.duplicateFrom) {
      const duplicateData = location.state.duplicateFrom;
      setEditingInvoice(duplicateData);
      setShowForm(true);
      // Clear the state to prevent re-triggering
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = 
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.subject.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleAddInvoice = () => {
    navigate('/invoices/new');
  };

  const handleViewInvoice = (invoiceId: number) => {
    navigate(`/invoices/${invoiceId}`);
  };

  const handleEditInvoice = (invoice: any) => {
    navigate(`/invoices/edit/${invoice.id}`);
  };

  const handleDeleteInvoice = (invoiceId: number) => {
    setInvoices(prev => prev.filter(i => i.id !== invoiceId));
    toast.success('Invoice deleted successfully');
  };

  const handleSaveInvoice = (invoiceData: any) => {
    if (editingInvoice && editingInvoice.id) {
      setInvoices(prev => prev.map(i => i.id === invoiceData.id ? {
        ...invoiceData,
        customerName: getCustomerName(invoiceData.customerId),
        amountDue: invoiceData.total - (invoiceData.amountPaid || 0)
      } : i));
    } else {
      setInvoices(prev => [...prev, {
        ...invoiceData,
        customerName: getCustomerName(invoiceData.customerId),
        amountPaid: 0,
        amountDue: invoiceData.total
      }]);
    }
    navigate('/invoices');
  };

  const handleCancelForm = () => {
    navigate('/invoices');
  };

  const getCustomerName = (customerId: string) => {
    const customers = [
      { id: 1, name: 'Acme Corporation' },
      { id: 2, name: 'Tech Solutions Inc' },
      { id: 3, name: 'Global Enterprises' }
    ];
    return customers.find(c => c.id === parseInt(customerId))?.name || 'Unknown Customer';
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      draft: { label: 'Draft', variant: 'secondary' as const , className: ''},
      sent: { label: 'Sent', variant: 'default' as const , className: ''},
      paid: { label: 'Paid', variant: 'default' as const, className: 'bg-green-100 text-green-800' },
      overdue: { label: 'Overdue', variant: 'destructive' as const , className: ''},
      cancelled: { label: 'Cancelled', variant: 'outline' as const , className: ''}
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

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleSendInvoice = (invoice: any) => {
    setInvoices(prev => prev.map(i => 
      i.id === invoice.id ? { ...i, status: 'sent' } : i
    ));
    toast.success('Invoice sent successfully');
  };

  const handleDuplicateInvoice = (invoice: any) => {
    const duplicatedInvoice = {
      ...invoice,
      id: Date.now(),
      invoiceNumber: `INV-${String(Date.now()).slice(-6)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'draft',
      amountPaid: 0,
      amountDue: invoice.total,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setInvoices(prev => [...prev, duplicatedInvoice]);
    toast.success('Invoice duplicated successfully');
  };

  const handleDownloadPDF = (invoice: any) => {
    // Create a mock PDF download experience
    toast.success('Generating PDF...');
    
    // Simulate PDF generation delay
    setTimeout(() => {
      // Create a comprehensive text content that represents the invoice
      const pdfContent = `
INVOICE ${invoice.invoiceNumber}
=====================================

CUSTOMER INFORMATION:
Company: ${invoice.customerName}

INVOICE DETAILS:
=====================================
Invoice Date: ${formatDate(invoice.date)}
Due Date: ${formatDate(invoice.dueDate)}
Status: ${invoice.status.toUpperCase()}
Currency: ${invoice.currency}

Subject: ${invoice.subject}

LINE ITEMS:
=====================================
${invoice.lineItems.map((item, index) => 
`${index + 1}. ${item.description}
   Quantity: ${item.quantity}
   Rate: ${formatCurrency(item.rate, invoice.currency)}
   Amount: ${formatCurrency(item.amount, invoice.currency)}
`).join('\n')}

SUMMARY:
=====================================
Subtotal: ${formatCurrency(invoice.subtotal, invoice.currency)}
Tax: ${formatCurrency(invoice.taxAmount, invoice.currency)}
TOTAL: ${formatCurrency(invoice.total, invoice.currency)}
Amount Paid: ${formatCurrency(invoice.amountPaid, invoice.currency)}
Amount Due: ${formatCurrency(invoice.amountDue, invoice.currency)}

=====================================
Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
This is a computer-generated document.
      `.trim();

      // Create and trigger download
      const blob = new Blob([pdfContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${invoice.invoiceNumber}_${invoice.customerName.replace(/\s+/g, '_')}_invoice.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('PDF downloaded successfully');
    }, 1000);
  };

  if (showForm) {
    return (
      <InvoiceForm
        invoice={editingInvoice}
        onSave={handleSaveInvoice}
        onCancel={handleCancelForm}
      />
    );
  }

  const totalInvoiceAmount = invoices.reduce((sum, inv) => sum + inv.total, 0);
  const totalPaidAmount = invoices.reduce((sum, inv) => sum + inv.amountPaid, 0);
  const totalOutstandingAmount = invoices.reduce((sum, inv) => sum + inv.amountDue, 0);

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Invoices</h1>
          <p className="text-muted-foreground">Create and manage your invoices</p>
        </div>
        <Button onClick={handleAddInvoice}>
          <Plus className="w-4 h-4 mr-2" />
          Create Invoice
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search invoices by number, customer, or subject..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="sent">Sent</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Invoices</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{invoices.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Amount</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">
              {formatCurrency(totalInvoiceAmount, 'USD')}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Amount Paid</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">
              {formatCurrency(totalPaidAmount, 'USD')}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Outstanding</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-orange-600">
              {formatCurrency(totalOutstandingAmount, 'USD')}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle>Invoice List ({filteredInvoices.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice #</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Amount Due</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell>
                      <div className="font-medium">{invoice.invoiceNumber}</div>
                      <div className="text-sm text-muted-foreground truncate max-w-[150px]">
                        {invoice.subject}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{invoice.customerName}</div>
                    </TableCell>
                    <TableCell>{formatDate(invoice.date)}</TableCell>
                    <TableCell>
                      <div className={
                        new Date(invoice.dueDate) < new Date() && invoice.status !== 'paid' 
                          ? 'text-red-600' 
                          : ''
                      }>
                        {formatDate(invoice.dueDate)}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(invoice.status)}
                    </TableCell>
                    <TableCell>
                      {formatCurrency(invoice.total, invoice.currency)}
                    </TableCell>
                    <TableCell>
                      <span className={
                        invoice.amountDue > 0 
                          ? invoice.status === 'overdue' 
                            ? 'text-red-600' 
                            : 'text-orange-600'
                          : 'text-green-600'
                      }>
                        {formatCurrency(invoice.amountDue, invoice.currency)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewInvoice(invoice.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditInvoice(invoice)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          {invoice.status === 'draft' && (
                            <DropdownMenuItem onClick={() => handleSendInvoice(invoice)}>
                              <Send className="mr-2 h-4 w-4" />
                              Send
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleDuplicateInvoice(invoice)}>
                            <Copy className="mr-2 h-4 w-4" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDownloadPDF(invoice)}>
                            <Download className="mr-2 h-4 w-4" />
                            Download PDF
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDeleteInvoice(invoice.id)}
                            className="text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {filteredInvoices.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No invoices found matching your criteria.</p>
              {searchTerm || statusFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { setSearchTerm(''); setStatusFilter('all'); }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={handleAddInvoice} className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Invoice
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default InvoiceList;