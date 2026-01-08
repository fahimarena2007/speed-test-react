import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Download, Copy, Send, CheckCircle, Package, Building, FileText, DollarSign, Calendar, AlertCircle } from 'lucide-react';
import PurchaseOrderForm from './PurchaseOrderForm';
import { toast } from 'sonner'

const PurchaseOrderList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [purchaseOrders, setPurchaseOrders] = useState([
    {
      id: 1,
      poNumber: 'PO-001',
      vendorId: 1,
      vendorName: 'TechSupply Solutions',
      date: '2024-02-15',
      expectedDeliveryDate: '2024-02-22',
      actualDeliveryDate: '2024-02-20',
      status: 'received',
      priority: 'medium',
      currency: 'USD',
      subtotal: 15000,
      taxAmount: 750,
      shippingCost: 200,
      total: 15950,
      subject: 'Computer Hardware and Software Order',
      lineItems: [
        { id: 1, description: 'Dell Latitude Laptops', quantity: 5, unitCost: 1200, amount: 6000 },
        { id: 2, description: 'Microsoft Office 365 Licenses', quantity: 10, unitCost: 150, amount: 1500 },
        { id: 3, description: 'Network Security Software', quantity: 1, unitCost: 7500, amount: 7500 }
      ],
      createdAt: '2024-02-15T10:00:00Z',
      updatedAt: '2024-02-20T10:30:00Z'
    },
    {
      id: 2,
      poNumber: 'PO-002',
      vendorId: 2,
      vendorName: 'Green Office Supplies',
      date: '2024-02-20',
      expectedDeliveryDate: '2024-02-27',
      actualDeliveryDate: '',
      status: 'approved',
      priority: 'low',
      currency: 'USD',
      subtotal: 2700,
      taxAmount: 229.5,
      shippingCost: 50,
      total: 2879.5,
      subject: 'Monthly Office Supplies Order',
      lineItems: [
        { id: 1, description: 'Eco-friendly Paper', quantity: 20, unitCost: 45, amount: 900 },
        { id: 2, description: 'Office Stationery Kit', quantity: 5, unitCost: 120, amount: 600 },
        { id: 3, description: 'Printer Cartridges', quantity: 12, unitCost: 100, amount: 1200 }
      ],
      createdAt: '2024-02-20T14:00:00Z',
      updatedAt: '2024-02-21T10:45:00Z'
    },
    {
      id: 3,
      poNumber: 'PO-003',
      vendorId: 3,
      vendorName: 'ProConsult LLC',
      date: '2024-02-25',
      expectedDeliveryDate: '2024-03-05',
      actualDeliveryDate: '',
      status: 'sent',
      priority: 'high',
      currency: 'USD',
      subtotal: 12000,
      taxAmount: 0,
      shippingCost: 0,
      total: 12000,
      subject: 'Q2 Strategic Planning Services',
      lineItems: [
        { id: 1, description: 'Strategic Planning Session', quantity: 1, unitCost: 8000, amount: 8000 },
        { id: 2, description: 'Business Process Analysis', quantity: 1, unitCost: 4000, amount: 4000 }
      ],
      createdAt: '2024-02-25T09:00:00Z',
      updatedAt: '2024-02-25T11:30:00Z'
    },
    {
      id: 4,
      poNumber: 'PO-004',
      vendorId: 4,
      vendorName: 'BuildCorp Materials',
      date: '2024-02-28',
      expectedDeliveryDate: '2024-03-15',
      actualDeliveryDate: '',
      status: 'draft',
      priority: 'medium',
      currency: 'USD',
      subtotal: 25000,
      taxAmount: 2000,
      shippingCost: 500,
      total: 27500,
      subject: 'Office Renovation Materials',
      lineItems: [
        { id: 1, description: 'Flooring Materials', quantity: 500, unitCost: 35, amount: 17500 },
        { id: 2, description: 'Paint and Supplies', quantity: 1, unitCost: 7500, amount: 7500 }
      ],
      createdAt: '2024-02-28T16:00:00Z',
      updatedAt: '2024-02-28T16:00:00Z'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [vendorFilter, setVendorFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingPO, setEditingPO] = useState<any>(null);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/purchase-orders/new') {
      setEditingPO(null);
      setShowForm(true);
    } else if (path.startsWith('/purchase-orders/edit/') && id) {
      const poToEdit = purchaseOrders.find(po => po.id === parseInt(id));
      if (poToEdit) {
        setEditingPO(poToEdit);
        setShowForm(true);
      } else {
        toast.error('Purchase order not found');
        navigate('/purchase-orders');
      }
    } else {
      setShowForm(false);
      setEditingPO(null);
    }
  }, [location.pathname, id, purchaseOrders, navigate]);

  // Handle duplication or conversion from another module
  useEffect(() => {
    if (location.state?.duplicateFrom) {
      const duplicateData = location.state.duplicateFrom;
      setEditingPO(duplicateData);
      setShowForm(true);
      // Clear the state to prevent re-triggering
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const filteredPOs = purchaseOrders.filter(po => {
    const matchesSearch = 
      po.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      po.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      po.subject.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || po.status === statusFilter;
    const matchesVendor = vendorFilter === 'all' || po.vendorId.toString() === vendorFilter;
    const matchesPriority = priorityFilter === 'all' || po.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesVendor && matchesPriority;
  });

  const handleAddPO = () => {
    navigate('/purchase-orders/new');
  };

  const handleViewPO = (poId: number) => {
    navigate(`/purchase-orders/${poId}`);
  };

  const handleEditPO = (po: any) => {
    navigate(`/purchase-orders/edit/${po.id}`);
  };

  const handleDeletePO = (poId: number) => {
    setPurchaseOrders(prev => prev.filter(po => po.id !== poId));
    toast.success('Purchase order deleted successfully');
  };

  const handleSavePO = (poData: any) => {
    if (editingPO) {
      setPurchaseOrders(prev => prev.map(po => po.id === poData.id ? {
        ...poData,
        vendorName: getVendorName(poData.vendorId)
      } : po));
    } else {
      setPurchaseOrders(prev => [...prev, {
        ...poData,
        vendorName: getVendorName(poData.vendorId)
      }]);
    }
    navigate('/purchase-orders');
  };

  const handleCancelForm = () => {
    navigate('/purchase-orders');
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

  const getStatusBadge = (status: string, expectedDeliveryDate: string) => {
    const isOverdue = new Date(expectedDeliveryDate) < new Date() && status !== 'received' && status !== 'cancelled';
    const actualStatus = isOverdue ? 'overdue' : status;
    
    const statusConfig = {
      draft: { label: 'Draft', variant: 'secondary' as const, icon: FileText , className: ''},
      sent: { label: 'Sent', variant: 'default' as const, className: 'bg-blue-100 text-blue-800', icon: Send },
      approved: { label: 'Approved', variant: 'default' as const, className: 'bg-green-100 text-green-800', icon: CheckCircle },
      received: { label: 'Received', variant: 'default' as const, className: 'bg-emerald-100 text-emerald-800', icon: Package },
      partially_received: { label: 'Partially Received', variant: 'default' as const, className: 'bg-yellow-100 text-yellow-800', icon: Package },
      overdue: { label: 'Overdue', variant: 'destructive' as const, icon: Calendar , className: ''},
      cancelled: { label: 'Cancelled', variant: 'outline' as const, icon: AlertCircle , className: ''}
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

  const getPriorityBadge = (priority: string) => {
    const priorityConfig = {
      low: { label: 'Low', variant: 'secondary' as const , className: ''},
      medium: { label: 'Medium', variant: 'default' as const , className: ''},
      high: { label: 'High', variant: 'default' as const, className: 'bg-orange-100 text-orange-800' },
      urgent: { label: 'Urgent', variant: 'destructive' as const , className: ''}
    };
    
    const config = priorityConfig[priority as keyof typeof priorityConfig] || priorityConfig.medium;
    
    return (
      <Badge variant={config.variant} className={config.className}>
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

  const handleDuplicatePO = (po: any) => {
    const duplicatedPO = {
      ...po,
      id: Date.now(),
      poNumber: `PO-${String(Date.now()).slice(-6)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setPurchaseOrders(prev => [...prev, duplicatedPO]);
    toast.success('Purchase order duplicated successfully');
  };

  const handleDownloadPO = (po: any) => {
    toast.success('Generating purchase order document...');
    
    setTimeout(() => {
      const poContent = `
PURCHASE ORDER ${po.poNumber}
=====================================

VENDOR: ${po.vendorName}
PO Date: ${formatDate(po.date)}
Expected Delivery: ${formatDate(po.expectedDeliveryDate)}
Status: ${po.status.toUpperCase()}
Priority: ${po.priority.toUpperCase()}

Subject: ${po.subject}

LINE ITEMS:
${po.lineItems.map(item => 
`${item.description} - Qty: ${item.quantity} x ${formatCurrency(item.unitCost, po.currency)} = ${formatCurrency(item.amount, po.currency)}`
).join('\n')}

SUMMARY:
Subtotal: ${formatCurrency(po.subtotal, po.currency)}
Tax: ${formatCurrency(po.taxAmount, po.currency)}
Shipping: ${formatCurrency(po.shippingCost, po.currency)}
TOTAL: ${formatCurrency(po.total, po.currency)}

Generated on ${new Date().toLocaleDateString()}
      `.trim();

      const blob = new Blob([poContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${po.poNumber}_purchase_order.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Purchase order document downloaded successfully');
    }, 1000);
  };

  const handleSendPO = (po: any) => {
    setPurchaseOrders(prev => prev.map(p => 
      p.id === po.id ? { ...p, status: 'sent' } : p
    ));
    toast.success('Purchase order sent to vendor');
  };

  const handleReceiveItems = (po: any) => {
    navigate('/bills/new', { state: { fromPO: po } });
  };

  if (showForm) {
    return (
      <PurchaseOrderForm
        purchaseOrder={editingPO}
        onSave={handleSavePO}
        onCancel={handleCancelForm}
      />
    );
  }

  const totalPOAmount = purchaseOrders.reduce((sum, po) => sum + po.total, 0);
  const pendingPOs = purchaseOrders.filter(po => po.status === 'sent' || po.status === 'approved');
  const overduePOs = purchaseOrders.filter(po => new Date(po.expectedDeliveryDate) < new Date() && po.status !== 'received' && po.status !== 'cancelled');

  // Get unique vendors for filter
  const vendors = purchaseOrders.reduce((unique: any[], po) => {
    if (!unique.find(v => v.id === po.vendorId)) {
      unique.push({ id: po.vendorId, name: po.vendorName });
    }
    return unique;
  }, []);

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Purchase Orders</h1>
          <p className="text-muted-foreground">Create and track purchase orders to vendors</p>
        </div>
        <Button onClick={handleAddPO}>
          <Plus className="w-4 h-4 mr-2" />
          Create Purchase Order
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
                  placeholder="Search POs by number, vendor, or subject..."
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
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="received">Received</SelectItem>
                  <SelectItem value="partially_received">Partially Received</SelectItem>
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
            <div className="w-full md:w-48">
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Total POs</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{purchaseOrders.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Value</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">
              {formatCurrency(totalPOAmount, 'USD')}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-blue-600">{pendingPOs.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Overdue ({overduePOs.length})</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-red-600">{overduePOs.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* POs Table */}
      <Card>
        <CardHeader>
          <CardTitle>Purchase Order List ({filteredPOs.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>PO #</TableHead>
                  <TableHead>Vendor</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Expected Delivery</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPOs.map((po) => {
                  const isOverdue = new Date(po.expectedDeliveryDate) < new Date() && po.status !== 'received' && po.status !== 'cancelled';
                  return (
                    <TableRow key={po.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{po.poNumber}</div>
                          <div className="text-sm text-muted-foreground truncate max-w-[120px]">
                            {po.subject}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium">{po.vendorName}</span>
                        </div>
                      </TableCell>
                      <TableCell>{formatDate(po.date)}</TableCell>
                      <TableCell>
                        <div className={isOverdue ? 'text-red-600' : ''}>
                          {formatDate(po.expectedDeliveryDate)}
                        </div>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(po.status, po.expectedDeliveryDate)}
                      </TableCell>
                      <TableCell>
                        {getPriorityBadge(po.priority)}
                      </TableCell>
                      <TableCell>
                        {formatCurrency(po.total, po.currency)}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleViewPO(po.id)}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEditPO(po)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            {po.status === 'draft' && (
                              <DropdownMenuItem onClick={() => handleSendPO(po)}>
                                <Send className="mr-2 h-4 w-4" />
                                Send to Vendor
                              </DropdownMenuItem>
                            )}
                            {(po.status === 'approved' || po.status === 'partially_received') && (
                              <DropdownMenuItem onClick={() => handleReceiveItems(po)}>
                                <Package className="mr-2 h-4 w-4" />
                                Receive Items
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem onClick={() => handleDuplicatePO(po)}>
                              <Copy className="mr-2 h-4 w-4" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDownloadPO(po)}>
                              <Download className="mr-2 h-4 w-4" />
                              Download
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleDeletePO(po.id)}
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
          
          {filteredPOs.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No purchase orders found matching your criteria.</p>
              {searchTerm || statusFilter !== 'all' || vendorFilter !== 'all' || priorityFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { 
                    setSearchTerm(''); 
                    setStatusFilter('all'); 
                    setVendorFilter('all');
                    setPriorityFilter('all');
                  }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={handleAddPO} className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Purchase Order
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PurchaseOrderList;