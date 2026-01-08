import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Send, Download, Copy, FileText, CheckCircle, XCircle } from 'lucide-react';
import EstimateForm from './EstimateForm';
import { toast } from 'sonner'

const EstimateList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [estimates, setEstimates] = useState([
    {
      id: 1,
      estimateNumber: 'EST-001',
      customerId: 1,
      customerName: 'Acme Corporation',
      date: '2024-02-15',
      expiryDate: '2024-03-15',
      status: 'sent',
      currency: 'USD',
      subtotal: 5000,
      taxAmount: 500,
      total: 5500,
      subject: 'Strategic Consulting Services Proposal',
      lineItems: [
        { id: 1, description: 'Strategic Consulting', quantity: 40, rate: 125, amount: 5000 }
      ],
      createdAt: '2024-02-15T10:00:00Z',
      updatedAt: '2024-02-15T10:00:00Z'
    },
    {
      id: 2,
      estimateNumber: 'EST-002',
      customerId: 2,
      customerName: 'Tech Solutions Inc',
      date: '2024-02-10',
      expiryDate: '2024-03-10',
      status: 'accepted',
      currency: 'USD',
      subtotal: 12000,
      taxAmount: 1200,
      total: 13200,
      subject: 'Software Development Project Proposal',
      lineItems: [
        { id: 1, description: 'Frontend Development', quantity: 80, rate: 100, amount: 8000 },
        { id: 2, description: 'Backend Development', quantity: 40, rate: 100, amount: 4000 }
      ],
      createdAt: '2024-02-10T09:00:00Z',
      updatedAt: '2024-02-12T14:30:00Z'
    },
    {
      id: 3,
      estimateNumber: 'EST-003',
      customerId: 3,
      customerName: 'Global Enterprises',
      date: '2024-01-20',
      expiryDate: '2024-02-20',
      status: 'expired',
      currency: 'EUR',
      subtotal: 8000,
      taxAmount: 800,
      total: 8800,
      subject: 'Marketing Campaign Strategy',
      lineItems: [
        { id: 1, description: 'Marketing Strategy Development', quantity: 50, rate: 160, amount: 8000 }
      ],
      createdAt: '2024-01-20T08:00:00Z',
      updatedAt: '2024-01-20T08:00:00Z'
    },
    {
      id: 4,
      estimateNumber: 'EST-004',
      customerId: 1,
      customerName: 'Acme Corporation',
      date: '2024-02-05',
      expiryDate: '2024-03-05',
      status: 'declined',
      currency: 'USD',
      subtotal: 3500,
      taxAmount: 350,
      total: 3850,
      subject: 'Website Redesign Project',
      lineItems: [
        { id: 1, description: 'Website Redesign', quantity: 35, rate: 100, amount: 3500 }
      ],
      createdAt: '2024-02-05T14:00:00Z',
      updatedAt: '2024-02-08T16:20:00Z'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingEstimate, setEditingEstimate] = useState<any>(null);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/estimates/new') {
      setEditingEstimate(null);
      setShowForm(true);
    } else if (path.startsWith('/estimates/edit/') && id) {
      const estimateToEdit = estimates.find(e => e.id === parseInt(id));
      if (estimateToEdit) {
        setEditingEstimate(estimateToEdit);
        setShowForm(true);
      } else {
        toast.error('Estimate not found');
        navigate('/estimates');
      }
    } else {
      setShowForm(false);
      setEditingEstimate(null);
    }
  }, [location.pathname, id, estimates, navigate]);

  // Handle conversion from another module
  useEffect(() => {
    if (location.state?.duplicateFrom) {
      const duplicateData = location.state.duplicateFrom;
      setEditingEstimate(duplicateData);
      setShowForm(true);
      // Clear the state to prevent re-triggering
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const filteredEstimates = estimates.filter(estimate => {
    const matchesSearch = 
      estimate.estimateNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      estimate.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      estimate.subject.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || estimate.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleAddEstimate = () => {
    navigate('/estimates/new');
  };

  const handleViewEstimate = (estimateId: number) => {
    navigate(`/estimates/${estimateId}`);
  };

  const handleEditEstimate = (estimate: any) => {
    navigate(`/estimates/edit/${estimate.id}`);
  };

  const handleDeleteEstimate = (estimateId: number) => {
    setEstimates(prev => prev.filter(e => e.id !== estimateId));
    toast.success('Estimate deleted successfully');
  };

  const handleSaveEstimate = (estimateData: any) => {
    if (editingEstimate) {
      setEstimates(prev => prev.map(e => e.id === estimateData.id ? {
        ...estimateData,
        customerName: getCustomerName(estimateData.customerId)
      } : e));
    } else {
      setEstimates(prev => [...prev, {
        ...estimateData,
        customerName: getCustomerName(estimateData.customerId)
      }]);
    }
    navigate('/estimates');
  };

  const handleCancelForm = () => {
    navigate('/estimates');
  };

  const getCustomerName = (customerId: string) => {
    const customers = [
      { id: 1, name: 'Acme Corporation' },
      { id: 2, name: 'Tech Solutions Inc' },
      { id: 3, name: 'Global Enterprises' }
    ];
    return customers.find(c => c.id === parseInt(customerId))?.name || 'Unknown Customer';
  };

  const getStatusBadge = (status: string, expiryDate: string) => {
    const isExpired = new Date(expiryDate) < new Date() && status !== 'accepted' && status !== 'converted';
    const actualStatus = isExpired && status === 'sent' ? 'expired' : status;
    
    const statusConfig = {
      draft: { label: 'Draft', variant: 'secondary' as const, icon: null , className: ''},
      sent: { label: 'Sent', variant: 'default' as const, icon: Send , className: ''},
      accepted: { label: 'Accepted', variant: 'default' as const, className: 'bg-green-100 text-green-800', icon: CheckCircle },
      declined: { label: 'Declined', variant: 'destructive' as const, icon: XCircle , className: ''},
      expired: { label: 'Expired', variant: 'outline' as const, icon: null , className: ''},
      converted: { label: 'Converted', variant: 'default' as const, className: 'bg-blue-100 text-blue-800', icon: FileText }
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

  const handleSendEstimate = (estimate: any) => {
    setEstimates(prev => prev.map(e => 
      e.id === estimate.id ? { ...e, status: 'sent' } : e
    ));
    toast.success('Estimate sent successfully');
  };

  const handleAcceptEstimate = (estimate: any) => {
    setEstimates(prev => prev.map(e => 
      e.id === estimate.id ? { ...e, status: 'accepted' } : e
    ));
    toast.success('Estimate marked as accepted');
  };

  const handleDeclineEstimate = (estimate: any) => {
    setEstimates(prev => prev.map(e => 
      e.id === estimate.id ? { ...e, status: 'declined' } : e
    ));
    toast.success('Estimate marked as declined');
  };

  const handleConvertToInvoice = (estimate: any) => {
    setEstimates(prev => prev.map(e => 
      e.id === estimate.id ? { ...e, status: 'converted' } : e
    ));
    toast.success('Estimate converted to invoice successfully');
    navigate('/invoices/new', { state: { convertFrom: estimate } });
  };

  const handleDuplicateEstimate = (estimate: any) => {
    const duplicatedEstimate = {
      ...estimate,
      id: Date.now(),
      estimateNumber: `EST-${String(Date.now()).slice(-6)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setEstimates(prev => [...prev, duplicatedEstimate]);
    toast.success('Estimate duplicated successfully');
  };

  const handleDownloadPDF = (estimate: any) => {
    // Create a mock PDF download experience
    toast.success('Generating PDF...');
    
    // Simulate PDF generation delay
    setTimeout(() => {
      // Create a simple text content that represents the estimate
      const pdfContent = `
ESTIMATE ${estimate.estimateNumber}

Customer: ${estimate.customerName}
Date: ${formatDate(estimate.date)}
Expiry: ${formatDate(estimate.expiryDate)}
Status: ${estimate.status.toUpperCase()}

${estimate.subject}

LINE ITEMS:
${estimate.lineItems.map(item => 
  `${item.description} - Qty: ${item.quantity} x ${formatCurrency(item.rate, estimate.currency)} = ${formatCurrency(item.amount, estimate.currency)}`
).join('\n')}

TOTAL: ${formatCurrency(estimate.total, estimate.currency)}

Generated on ${new Date().toLocaleDateString()}
      `.trim();

      // Create and trigger download
      const blob = new Blob([pdfContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${estimate.estimateNumber}_estimate.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('PDF downloaded successfully');
    }, 1000);
  };

  if (showForm) {
    return (
      <EstimateForm
        estimate={editingEstimate}
        onSave={handleSaveEstimate}
        onCancel={handleCancelForm}
      />
    );
  }

  const totalEstimateAmount = estimates.reduce((sum, est) => sum + est.total, 0);
  const acceptedEstimates = estimates.filter(e => e.status === 'accepted');
  const acceptedAmount = acceptedEstimates.reduce((sum, est) => sum + est.total, 0);
  const pendingEstimates = estimates.filter(e => e.status === 'sent' && new Date(e.expiryDate) >= new Date());

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Estimates</h1>
          <p className="text-muted-foreground">Create and manage your estimates and proposals</p>
        </div>
        <Button onClick={handleAddEstimate}>
          <Plus className="w-4 h-4 mr-2" />
          Create Estimate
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
                  placeholder="Search estimates by number, customer, or subject..."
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
                  <SelectItem value="accepted">Accepted</SelectItem>
                  <SelectItem value="declined">Declined</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                  <SelectItem value="converted">Converted</SelectItem>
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Estimates</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{estimates.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Value</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">
              {formatCurrency(totalEstimateAmount, 'USD')}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Accepted ({acceptedEstimates.length})</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">
              {formatCurrency(acceptedAmount, 'USD')}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending ({pendingEstimates.length})</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-orange-600">
              {formatCurrency(pendingEstimates.reduce((sum, est) => sum + est.total, 0), 'USD')}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Estimates Table */}
      <Card>
        <CardHeader>
          <CardTitle>Estimate List ({filteredEstimates.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Estimate #</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Expiry Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEstimates.map((estimate) => {
                  const isExpired = new Date(estimate.expiryDate) < new Date() && estimate.status !== 'accepted' && estimate.status !== 'converted';
                  return (
                    <TableRow key={estimate.id}>
                      <TableCell>
                        <div className="font-medium">{estimate.estimateNumber}</div>
                        <div className="text-sm text-muted-foreground truncate max-w-[150px]">
                          {estimate.subject}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{estimate.customerName}</div>
                      </TableCell>
                      <TableCell>{formatDate(estimate.date)}</TableCell>
                      <TableCell>
                        <div className={isExpired ? 'text-red-600' : ''}>
                          {formatDate(estimate.expiryDate)}
                        </div>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(estimate.status, estimate.expiryDate)}
                      </TableCell>
                      <TableCell>
                        {formatCurrency(estimate.total, estimate.currency)}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleViewEstimate(estimate.id)}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEditEstimate(estimate)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            {estimate.status === 'draft' && (
                              <DropdownMenuItem onClick={() => handleSendEstimate(estimate)}>
                                <Send className="mr-2 h-4 w-4" />
                                Send
                              </DropdownMenuItem>
                            )}
                            {estimate.status === 'sent' && !isExpired && (
                              <>
                                <DropdownMenuItem onClick={() => handleAcceptEstimate(estimate)}>
                                  <CheckCircle className="mr-2 h-4 w-4" />
                                  Mark Accepted
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleDeclineEstimate(estimate)}>
                                  <XCircle className="mr-2 h-4 w-4" />
                                  Mark Declined
                                </DropdownMenuItem>
                              </>
                            )}
                            {estimate.status === 'accepted' && (
                              <DropdownMenuItem onClick={() => handleConvertToInvoice(estimate)}>
                                <FileText className="mr-2 h-4 w-4" />
                                Convert to Invoice
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem onClick={() => handleDuplicateEstimate(estimate)}>
                              <Copy className="mr-2 h-4 w-4" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDownloadPDF(estimate)}>
                              <Download className="mr-2 h-4 w-4" />
                              Download PDF
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleDeleteEstimate(estimate.id)}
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
          
          {filteredEstimates.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No estimates found matching your criteria.</p>
              {searchTerm || statusFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { setSearchTerm(''); setStatusFilter('all'); }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={handleAddEstimate} className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Estimate
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default EstimateList;