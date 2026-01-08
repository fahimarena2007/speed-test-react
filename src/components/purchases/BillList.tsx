import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Download, Copy, Receipt, FileText, DollarSign, Calendar, Building } from 'lucide-react';
import BillForm from './BillForm';
import { toast } from 'sonner'

const BillList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [bills, setBills] = useState([
    {
      id: 1,
      billNumber: 'BILL-001',
      vendorBillNumber: 'INV-TS-5678',
      vendorId: 1,
      vendorName: 'TechSupply Solutions',
      poNumber: 'PO-001',
      date: '2024-02-15',
      dueDate: '2024-03-15',
      status: 'paid',
      currency: 'USD',
      subtotal: 15000,
      taxAmount: 750,
      total: 15750,
      amountPaid: 15750,
      amountDue: 0,
      subject: 'Computer Hardware and Software Licenses',
      lineItems: [
        { id: 1, description: 'Dell Latitude Laptops', quantity: 5, unitCost: 1200, amount: 6000 },
        { id: 2, description: 'Microsoft Office 365 Licenses', quantity: 10, unitCost: 150, amount: 1500 },
        { id: 3, description: 'Network Security Software', quantity: 1, unitCost: 7500, amount: 7500 }
      ],
      createdAt: '2024-02-15T10:00:00Z',
      updatedAt: '2024-03-10T11:15:00Z'
    },
    {
      id: 2,
      billNumber: 'BILL-002',
      vendorBillNumber: 'GOS-2024-0123',
      vendorId: 2,
      vendorName: 'Green Office Supplies',
      poNumber: 'PO-003',
      date: '2024-02-20',
      dueDate: '2024-03-05',
      status: 'overdue',
      currency: 'USD',
      subtotal: 2700,
      taxAmount: 229.5,
      total: 2850,
      amountPaid: 0,
      amountDue: 2850,
      subject: 'Monthly Office Supplies Order',
      lineItems: [
        { id: 1, description: 'Eco-friendly Paper', quantity: 20, unitCost: 45, amount: 900 },
        { id: 2, description: 'Office Stationery Kit', quantity: 5, unitCost: 120, amount: 600 },
        { id: 3, description: 'Printer Cartridges', quantity: 12, unitCost: 100, amount: 1200 }
      ],
      createdAt: '2024-02-20T09:30:00Z',
      updatedAt: '2024-02-21T16:45:00Z'
    },
    {
      id: 3,
      billNumber: 'BILL-003',
      vendorBillNumber: 'PC-2024-789',
      vendorId: 3,
      vendorName: 'ProConsult LLC',
      poNumber: '',
      date: '2024-02-25',
      dueDate: '2024-03-25',
      status: 'approved',
      currency: 'USD',
      subtotal: 7500,
      taxAmount: 0,
      total: 7500,
      amountPaid: 0,
      amountDue: 7500,
      subject: 'Strategic Planning Consultation',
      lineItems: [
        { id: 1, description: 'Strategic Planning Session', quantity: 1, unitCost: 5000, amount: 5000 },
        { id: 2, description: 'Business Process Analysis', quantity: 1, unitCost: 2500, amount: 2500 }
      ],
      createdAt: '2024-02-25T14:00:00Z',
      updatedAt: '2024-02-26T10:30:00Z'
    },
    {
      id: 4,
      billNumber: 'BILL-004',
      vendorBillNumber: 'BC-INV-445',
      vendorId: 4,
      vendorName: 'BuildCorp Materials',
      poNumber: 'PO-005',
      date: '2024-02-28',
      dueDate: '2024-04-15',
      status: 'received',
      currency: 'USD',
      subtotal: 12500,
      taxAmount: 1000,
      total: 13500,
      amountPaid: 0,
      amountDue: 13500,
      subject: 'Construction Materials for Office Renovation',
      lineItems: [
        { id: 1, description: 'Flooring Materials', quantity: 500, unitCost: 15, amount: 7500 },
        { id: 2, description: 'Paint and Supplies', quantity: 1, unitCost: 2500, amount: 2500 },
        { id: 3, description: 'Electrical Components', quantity: 1, unitCost: 2500, amount: 2500 }
      ],
      createdAt: '2024-02-28T11:00:00Z',
      updatedAt: '2024-02-28T11:00:00Z'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [vendorFilter, setVendorFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingBill, setEditingBill] = useState<any>(null);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/bills/new') {
      setEditingBill(null);
      setShowForm(true);
    } else if (path.startsWith('/bills/edit/') && id) {
      const billToEdit = bills.find(b => b.id === parseInt(id));
      if (billToEdit) {
        setEditingBill(billToEdit);
        setShowForm(true);
      } else {
        toast.error('Bill not found');
        navigate('/bills');
      }
    } else {
      setShowForm(false);
      setEditingBill(null);
    }
  }, [location.pathname, id, bills, navigate]);

  // Handle duplication or conversion from another module
  useEffect(() => {
    if (location.state?.duplicateFrom) {
      const duplicateData = location.state.duplicateFrom;
      setEditingBill(duplicateData);
      setShowForm(true);
      // Clear the state to prevent re-triggering
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const filteredBills = bills.filter(bill => {
    const matchesSearch = 
      bill.billNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.vendorBillNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (bill.poNumber && bill.poNumber.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || bill.status === statusFilter;
    const matchesVendor = vendorFilter === 'all' || bill.vendorId.toString() === vendorFilter;
    
    return matchesSearch && matchesStatus && matchesVendor;
  });

  const handleAddBill = () => {
    navigate('/bills/new');
  };

  const handleViewBill = (billId: number) => {
    navigate(`/bills/${billId}`);
  };

  const handleEditBill = (bill: any) => {
    navigate(`/bills/edit/${bill.id}`);
  };

  const handleDeleteBill = (billId: number) => {
    setBills(prev => prev.filter(b => b.id !== billId));
    toast.success('Bill deleted successfully');
  };

  const handleSaveBill = (billData: any) => {
    if (editingBill) {
      setBills(prev => prev.map(b => b.id === billData.id ? {
        ...billData,
        vendorName: getVendorName(billData.vendorId)
      } : b));
    } else {
      setBills(prev => [...prev, {
        ...billData,
        vendorName: getVendorName(billData.vendorId)
      }]);
    }
    navigate('/bills');
  };

  const handleCancelForm = () => {
    navigate('/bills');
  };

  const getVendorName = (vendorId: string) => {
    const vendors = [
      { id: 1, name: 'TechSupply Solutions' },
      { id: 2, name: 'Green Office Supplies' },
      { id: 3, name: 'ProConsult LLC' },
      { id: 4, name: 'BuildCorp Materials' }
    ];
    return vendors.find(v => v.id === parseInt(vendorId))?.name || 'Unknown Vendor';
  };

  const getStatusBadge = (status: string, dueDate: string) => {
    const isOverdue = new Date(dueDate) < new Date() && status !== 'paid' && status !== 'cancelled';
    const actualStatus = isOverdue ? 'overdue' : status;
    
    const statusConfig = {
      draft: { label: 'Draft', variant: 'secondary' as const, icon: null , className: ''},
      received: { label: 'Received', variant: 'default' as const, icon: Receipt , className: ''},
      approved: { label: 'Approved', variant: 'default' as const, className: 'bg-blue-100 text-blue-800', icon: FileText },
      paid: { label: 'Paid', variant: 'default' as const, className: 'bg-green-100 text-green-800', icon: DollarSign },
      overdue: { label: 'Overdue', variant: 'destructive' as const, icon: Calendar , className: ''},
      cancelled: { label: 'Cancelled', variant: 'outline' as const, icon: null , className: ''}
    };
    
    const config = statusConfig[actualStatus as keyof typeof statusConfig] || statusConfig.draft;
    const IconComponent = config.icon;
    
    return (
      <Badge 
        variant={config.variant} 
        className={config.className}
      >
        {IconComponent && <IconComponent className="w-3 h-3 mr-1" />}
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

  const handleDuplicateBill = (bill: any) => {
    const duplicatedBill = {
      ...bill,
      id: Date.now(),
      billNumber: `BILL-${String(Date.now()).slice(-6)}`,
      vendorBillNumber: '',
      date: new Date().toISOString().split('T')[0],
      status: 'draft',
      amountPaid: 0,
      amountDue: bill.total,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setBills(prev => [...prev, duplicatedBill]);
    toast.success('Bill duplicated successfully');
  };

  const handleDownloadBill = (bill: any) => {
    toast.success('Generating bill document...');
    
    setTimeout(() => {
      const billContent = `
BILL ${bill.billNumber}
=====================================

VENDOR: ${bill.vendorName}
Vendor Bill #: ${bill.vendorBillNumber}
Bill Date: ${formatDate(bill.date)}
Due Date: ${formatDate(bill.dueDate)}
Status: ${bill.status.toUpperCase()}
${bill.poNumber ? `Purchase Order: ${bill.poNumber}` : ''}

Subject: ${bill.subject}

LINE ITEMS:
${bill.lineItems.map(item => 
`${item.description} - Qty: ${item.quantity} x ${formatCurrency(item.unitCost, bill.currency)} = ${formatCurrency(item.amount, bill.currency)}`
).join('\n')}

SUMMARY:
Subtotal: ${formatCurrency(bill.subtotal, bill.currency)}
Tax: ${formatCurrency(bill.taxAmount, bill.currency)}
TOTAL: ${formatCurrency(bill.total, bill.currency)}
Amount Paid: ${formatCurrency(bill.amountPaid, bill.currency)}
Amount Due: ${formatCurrency(bill.amountDue, bill.currency)}

Generated on ${new Date().toLocaleDateString()}
      `.trim();

      const blob = new Blob([billContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${bill.billNumber}_bill.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Bill document downloaded successfully');
    }, 1000);
  };

  const handleApproveBill = (bill: any) => {
    setBills(prev => prev.map(b => 
      b.id === bill.id ? { ...b, status: 'approved' } : b
    ));
    toast.success('Bill approved for payment');
  };

  const handleRecordPayment = (bill: any) => {
    navigate('/payments/new', { state: { billId: bill.id, vendorId: bill.vendorId } });
  };

  if (showForm) {
    return (
      <BillForm
        bill={editingBill}
        onSave={handleSaveBill}
        onCancel={handleCancelForm}
      />
    );
  }

  const totalBillAmount = bills.reduce((sum, bill) => sum + bill.total, 0);
  const totalPaidAmount = bills.reduce((sum, bill) => sum + bill.amountPaid, 0);
  const totalOutstandingAmount = bills.reduce((sum, bill) => sum + bill.amountDue, 0);
  const overdueBills = bills.filter(b => new Date(b.dueDate) < new Date() && b.status !== 'paid' && b.status !== 'cancelled');

  // Get unique vendors for filter
  const vendors = [...new Set(bills.map(b => ({ id: b.vendorId, name: b.vendorName })))];

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Bills</h1>
          <p className="text-muted-foreground">Manage vendor bills and accounts payable</p>
        </div>
        <Button onClick={handleAddBill}>
          <Plus className="w-4 h-4 mr-2" />
          Create Bill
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
                  placeholder="Search bills by number, vendor, subject, or PO..."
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
                  <SelectItem value="received">Received</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={vendorFilter} onValueChange={setVendorFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by vendor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Vendors</SelectItem>
                  {vendors.map(vendor => (
                    <SelectItem key={vendor.id} value={vendor.id.toString()}>
                      {vendor.name}
                    </SelectItem>
                  ))}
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Bills</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{bills.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Amount</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">
              {formatCurrency(totalBillAmount, 'USD')}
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Outstanding ({overdueBills.length} overdue)</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-orange-600">
              {formatCurrency(totalOutstandingAmount, 'USD')}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bills Table */}
      <Card>
        <CardHeader>
          <CardTitle>Bill List ({filteredBills.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bill #</TableHead>
                  <TableHead>Vendor</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Amount Due</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBills.map((bill) => {
                  const isOverdue = new Date(bill.dueDate) < new Date() && bill.status !== 'paid' && bill.status !== 'cancelled';
                  return (
                    <TableRow key={bill.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{bill.billNumber}</div>
                          <div className="text-sm text-muted-foreground">
                            {bill.vendorBillNumber}
                          </div>
                          {bill.poNumber && (
                            <div className="text-xs text-blue-600">PO: {bill.poNumber}</div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <div className="font-medium">{bill.vendorName}</div>
                            <div className="text-sm text-muted-foreground truncate max-w-[150px]">
                              {bill.subject}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{formatDate(bill.date)}</TableCell>
                      <TableCell>
                        <div className={isOverdue ? 'text-red-600' : ''}>
                          {formatDate(bill.dueDate)}
                        </div>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(bill.status, bill.dueDate)}
                      </TableCell>
                      <TableCell>
                        {formatCurrency(bill.total, bill.currency)}
                      </TableCell>
                      <TableCell>
                        <span className={
                          bill.amountDue > 0 
                            ? isOverdue 
                              ? 'text-red-600' 
                              : 'text-orange-600'
                            : 'text-green-600'
                        }>
                          {formatCurrency(bill.amountDue, bill.currency)}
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
                            <DropdownMenuItem onClick={() => handleViewBill(bill.id)}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEditBill(bill)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            {bill.status === 'received' && (
                              <DropdownMenuItem onClick={() => handleApproveBill(bill)}>
                                <FileText className="mr-2 h-4 w-4" />
                                Approve
                              </DropdownMenuItem>
                            )}
                            {(bill.status === 'approved' || bill.status === 'overdue') && bill.amountDue > 0 && (
                              <DropdownMenuItem onClick={() => handleRecordPayment(bill)}>
                                <DollarSign className="mr-2 h-4 w-4" />
                                Record Payment
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem onClick={() => handleDuplicateBill(bill)}>
                              <Copy className="mr-2 h-4 w-4" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDownloadBill(bill)}>
                              <Download className="mr-2 h-4 w-4" />
                              Download
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleDeleteBill(bill.id)}
                              className="text-destructive"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          
          {filteredBills.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No bills found matching your criteria.</p>
              {searchTerm || statusFilter !== 'all' || vendorFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { 
                    setSearchTerm(''); 
                    setStatusFilter('all'); 
                    setVendorFilter('all'); 
                  }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={handleAddBill} className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Bill
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default BillList;