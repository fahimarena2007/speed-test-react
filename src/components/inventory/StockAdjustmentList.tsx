import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Download, TrendingUp, TrendingDown, RefreshCw, Package, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import StockAdjustmentForm from './StockAdjustmentForm';
import { toast } from 'sonner'

const StockAdjustmentList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [adjustments, setAdjustments] = useState([
    {
      id: 1,
      adjustmentNumber: 'ADJ-2024-001',
      date: '2024-03-01',
      type: 'count_adjustment',
      reason: 'Physical count discrepancy',
      status: 'completed',
      totalItems: 5,
      totalQuantityChange: -8,
      totalValueChange: -1200,
      location: 'Warehouse A',
      approvedBy: 'John Admin',
      approvedAt: '2024-03-01T14:30:00Z',
      createdBy: 'Inventory Manager',
      createdAt: '2024-03-01T10:00:00Z',
      updatedAt: '2024-03-01T14:30:00Z',
      notes: 'Physical count revealed discrepancies in electronic items',
      items: [
        {
          id: 1,
          productId: 1,
          productSku: 'LAP-001',
          productName: 'Business Laptop Pro',
          currentQuantity: 25,
          newQuantity: 22,
          quantityChange: -3,
          unitCost: 800,
          valueChange: -2400,
          reason: 'Physical count adjustment'
        },
        {
          id: 2,
          productId: 5,
          productSku: 'MON-005',
          productName: '27" 4K Monitor',
          currentQuantity: 8,
          newQuantity: 3,
          quantityChange: -5,
          unitCost: 400,
          valueChange: -2000,
          reason: 'Damaged items found'
        }
      ]
    },
    {
      id: 2,
      adjustmentNumber: 'ADJ-2024-002',
      date: '2024-02-28',
      type: 'damage_adjustment',
      reason: 'Damaged goods write-off',
      status: 'completed',
      totalItems: 2,
      totalQuantityChange: -5,
      totalValueChange: -750,
      location: 'Warehouse B',
      approvedBy: 'Sarah Manager',
      approvedAt: '2024-02-28T16:45:00Z',
      createdBy: 'Warehouse Staff',
      createdAt: '2024-02-28T09:00:00Z',
      updatedAt: '2024-02-28T16:45:00Z',
      notes: 'Water damage from roof leak - insurance claim filed',
      items: [
        {
          id: 3,
          productId: 2,
          productSku: 'OFF-002',
          productName: 'Ergonomic Office Chair',
          currentQuantity: 20,
          newQuantity: 15,
          quantityChange: -5,
          unitCost: 150,
          valueChange: -750,
          reason: 'Water damage'
        }
      ]
    },
    {
      id: 3,
      adjustmentNumber: 'ADJ-2024-003',
      date: '2024-03-02',
      type: 'recount_adjustment',
      reason: 'Quarterly recount adjustment',
      status: 'pending',
      totalItems: 3,
      totalQuantityChange: 12,
      totalValueChange: 1850,
      location: 'All Locations',
      approvedBy: null,
      approvedAt: null,
      createdBy: 'Inventory Manager',
      createdAt: '2024-03-02T11:00:00Z',
      updatedAt: '2024-03-02T11:00:00Z',
      notes: 'Quarterly recount found additional items',
      items: [
        {
          id: 4,
          productId: 3,
          productSku: 'STA-003',
          productName: 'Premium Notebook Set',
          currentQuantity: 45,
          newQuantity: 52,
          quantityChange: 7,
          unitCost: 25,
          valueChange: 175,
          reason: 'Items found in secondary storage'
        },
        {
          id: 5,
          productId: 1,
          productSku: 'LAP-001',
          productName: 'Business Laptop Pro',
          currentQuantity: 22,
          newQuantity: 27,
          quantityChange: 5,
          unitCost: 800,
          valueChange: 4000,
          reason: 'Items returned from display'
        }
      ]
    },
    {
      id: 4,
      adjustmentNumber: 'ADJ-2024-004',
      date: '2024-02-25',
      type: 'correction_adjustment',
      reason: 'System error correction',
      status: 'completed',
      totalItems: 1,
      totalQuantityChange: 2,
      totalValueChange: 300,
      location: 'Warehouse A',
      approvedBy: 'System Admin',
      approvedAt: '2024-02-25T15:20:00Z',
      createdBy: 'IT Department',
      createdAt: '2024-02-25T14:00:00Z',
      updatedAt: '2024-02-25T15:20:00Z',
      notes: 'Correcting system glitch that double-counted sales',
      items: [
        {
          id: 6,
          productId: 2,
          productSku: 'OFF-002',
          productName: 'Ergonomic Office Chair',
          currentQuantity: 13,
          newQuantity: 15,
          quantityChange: 2,
          unitCost: 150,
          valueChange: 300,
          reason: 'Sales transaction error correction'
        }
      ]
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingAdjustment, setEditingAdjustment] = useState<any>(null);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/stock-adjustments/new') {
      setEditingAdjustment(null);
      setShowForm(true);
    } else if (path.startsWith('/stock-adjustments/edit/') && id) {
      const adjustmentToEdit = adjustments.find(adj => adj.id === parseInt(id));
      if (adjustmentToEdit) {
        setEditingAdjustment(adjustmentToEdit);
        setShowForm(true);
      } else {
        toast.error('Stock adjustment not found');
        navigate('/stock-adjustments');
      }
    } else {
      setShowForm(false);
      setEditingAdjustment(null);
    }
  }, [location.pathname, id, adjustments, navigate]);

  const filteredAdjustments = adjustments.filter(adjustment => {
    const matchesSearch = 
      adjustment.adjustmentNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      adjustment.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
      adjustment.createdBy.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || adjustment.status === statusFilter;
    const matchesType = typeFilter === 'all' || adjustment.type === typeFilter;
    const matchesLocation = locationFilter === 'all' || adjustment.location === locationFilter;
    
    return matchesSearch && matchesStatus && matchesType && matchesLocation;
  });

  const handleAddAdjustment = () => {
    navigate('/stock-adjustments/new');
  };

  const handleViewAdjustment = (adjustmentId: number) => {
    navigate(`/stock-adjustments/${adjustmentId}`);
  };

  const handleEditAdjustment = (adjustment: any) => {
    navigate(`/stock-adjustments/edit/${adjustment.id}`);
  };

  const handleDeleteAdjustment = (adjustmentId: number) => {
    setAdjustments(prev => prev.filter(adj => adj.id !== adjustmentId));
    toast.success('Stock adjustment deleted successfully');
  };

  const handleSaveAdjustment = (adjustmentData: any) => {
    if (editingAdjustment) {
      setAdjustments(prev => prev.map(adj => adj.id === adjustmentData.id ? adjustmentData : adj));
    } else {
      setAdjustments(prev => [...prev, adjustmentData]);
    }
    navigate('/stock-adjustments');
  };

  const handleCancelForm = () => {
    navigate('/stock-adjustments');
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      completed: { label: 'Completed', variant: 'default' as const, className: 'bg-green-100 text-green-800', icon: CheckCircle },
      pending: { label: 'Pending', variant: 'secondary' as const, icon: Clock , className: ''},
      draft: { label: 'Draft', variant: 'outline' as const, icon: RefreshCw , className: ''},
      cancelled: { label: 'Cancelled', variant: 'destructive' as const, icon: AlertTriangle , className: ''}
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    const IconComponent = config.icon;
    
    return (
      <Badge variant={config.variant} className={config.className}>
        {IconComponent && <IconComponent className="w-3 h-3 mr-1" />}
        {config.label}
      </Badge>
    );
  };

  const getTypeBadge = (type: string) => {
    const typeConfig = {
      count_adjustment: { label: 'Count Adjustment', variant: 'default' as const, className: 'bg-blue-100 text-blue-800' },
      damage_adjustment: { label: 'Damage', variant: 'default' as const, className: 'bg-red-100 text-red-800' },
      recount_adjustment: { label: 'Recount', variant: 'default' as const, className: 'bg-purple-100 text-purple-800' },
      correction_adjustment: { label: 'Correction', variant: 'default' as const, className: 'bg-yellow-100 text-yellow-800' },
      shrinkage_adjustment: { label: 'Shrinkage', variant: 'default' as const, className: 'bg-orange-100 text-orange-800' },
      found_adjustment: { label: 'Found Items', variant: 'default' as const, className: 'bg-green-100 text-green-800' }
    };
    
    const config = typeConfig[type as keyof typeof typeConfig] || typeConfig.count_adjustment;
    
    return (
      <Badge variant={config.variant} className={config.className}>
        {config.label}
      </Badge>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateString: string | null) => {
    if (!dateString) return 'Not yet';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleApproveAdjustment = (adjustment: any) => {
    setAdjustments(prev => prev.map(adj => 
      adj.id === adjustment.id ? { 
        ...adj, 
        status: 'completed',
        approvedBy: 'Current User',
        approvedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      } : adj
    ));
    toast.success('Stock adjustment approved successfully');
  };

  const handleExportAdjustment = (adjustment: any) => {
    toast.success('Exporting adjustment data...');
    
    setTimeout(() => {
      const adjustmentData = `
STOCK ADJUSTMENT REPORT
=======================

Adjustment Information:
Adjustment Number: ${adjustment.adjustmentNumber}
Date: ${formatDate(adjustment.date)}
Type: ${adjustment.type.replace('_', ' ').toUpperCase()}
Reason: ${adjustment.reason}
Status: ${adjustment.status.toUpperCase()}
Location: ${adjustment.location}

Summary:
Total Items Adjusted: ${adjustment.totalItems}
Total Quantity Change: ${adjustment.totalQuantityChange}
Total Value Change: ${formatCurrency(adjustment.totalValueChange)}

Created By: ${adjustment.createdBy}
Created At: ${formatDateTime(adjustment.createdAt)}
${adjustment.approvedBy ? `Approved By: ${adjustment.approvedBy}\n` : ''}${adjustment.approvedAt ? `Approved At: ${formatDateTime(adjustment.approvedAt)}\n` : ''}
Last Updated: ${formatDateTime(adjustment.updatedAt)}

${adjustment.notes ? `Notes:
${adjustment.notes}

` : ''}Adjustment Details:
${adjustment.items.map((item: any) => `
Product: ${item.productName} (${item.productSku})
Current Quantity: ${item.currentQuantity}
New Quantity: ${item.newQuantity}
Quantity Change: ${item.quantityChange}
Unit Cost: ${formatCurrency(item.unitCost)}
Value Change: ${formatCurrency(item.valueChange)}
Reason: ${item.reason}
`).join('\n')}

Export Date: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
      `.trim();

      const blob = new Blob([adjustmentData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Stock_Adjustment_${adjustment.adjustmentNumber}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Adjustment data exported successfully');
    }, 1000);
  };

  if (showForm) {
    return (
      <StockAdjustmentForm
        adjustment={editingAdjustment}
        onSave={handleSaveAdjustment}
        onCancel={handleCancelForm}
      />
    );
  }

  // Get unique locations and types for filters
  const uniqueLocations = [...new Set(adjustments.map(adj => adj.location))];
  const uniqueTypes = [...new Set(adjustments.map(adj => adj.type))];
  
  // Calculate statistics
  const totalAdjustments = adjustments.length;
  const completedAdjustments = adjustments.filter(adj => adj.status === 'completed').length;
  const pendingAdjustments = adjustments.filter(adj => adj.status === 'pending').length;
  const totalValueChange = adjustments.filter(adj => adj.status === 'completed').reduce((sum, adj) => sum + adj.totalValueChange, 0);

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Stock Adjustments</h1>
          <p className="text-muted-foreground">Manage inventory adjustments and corrections</p>
        </div>
        <Button onClick={handleAddAdjustment}>
          <Plus className="w-4 h-4 mr-2" />
          New Adjustment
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
                  placeholder="Search adjustments by number, reason, or created by..."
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
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {uniqueTypes.map(type => (
                    <SelectItem key={type} value={type}>
                      {type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  {uniqueLocations.map(location => (
                    <SelectItem key={location} value={location}>
                      {location}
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Adjustments</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{totalAdjustments}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">{completedAdjustments}</div>
            <p className="text-xs text-muted-foreground">
              {totalAdjustments > 0 ? Math.round((completedAdjustments / totalAdjustments) * 100) : 0}% of total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Approval</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-yellow-600">{pendingAdjustments}</div>
            <p className="text-xs text-muted-foreground">
              require approval
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Net Value Impact</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className={`text-2xl font-bold ${totalValueChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(totalValueChange)}
            </div>
            <p className="text-xs text-muted-foreground">
              completed adjustments
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Adjustments Table */}
      <Card>
        <CardHeader>
          <CardTitle>Adjustment List ({filteredAdjustments.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Adjustment #</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead className="text-right">Items</TableHead>
                  <TableHead className="text-right">Qty Change</TableHead>
                  <TableHead className="text-right">Value Change</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created By</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAdjustments.map((adjustment) => (
                  <TableRow key={adjustment.id}>
                    <TableCell>
                      <div className="font-medium font-mono">{adjustment.adjustmentNumber}</div>
                      <div className="text-sm text-muted-foreground truncate max-w-[150px]">
                        {adjustment.reason}
                      </div>
                    </TableCell>
                    <TableCell>{formatDate(adjustment.date)}</TableCell>
                    <TableCell>
                      {getTypeBadge(adjustment.type)}
                    </TableCell>
                    <TableCell>{adjustment.location}</TableCell>
                    <TableCell className="text-right">{adjustment.totalItems}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        {adjustment.totalQuantityChange > 0 ? (
                          <TrendingUp className="w-4 h-4 text-green-600" />
                        ) : adjustment.totalQuantityChange < 0 ? (
                          <TrendingDown className="w-4 h-4 text-red-600" />
                        ) : (
                          <div className="w-4 h-4" />
                        )}
                        <span className={adjustment.totalQuantityChange >= 0 ? 'text-green-600' : 'text-red-600'}>
                          {adjustment.totalQuantityChange > 0 ? '+' : ''}{adjustment.totalQuantityChange}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className={adjustment.totalValueChange >= 0 ? 'text-green-600' : 'text-red-600'}>
                        {adjustment.totalValueChange >= 0 ? '+' : ''}{formatCurrency(adjustment.totalValueChange)}
                      </span>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(adjustment.status)}
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{adjustment.createdBy}</div>
                        <div className="text-sm text-muted-foreground">
                          {formatDate(adjustment.createdAt)}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewAdjustment(adjustment.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          {adjustment.status === 'pending' && (
                            <DropdownMenuItem onClick={() => handleApproveAdjustment(adjustment)}>
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Approve
                            </DropdownMenuItem>
                          )}
                          {(adjustment.status === 'draft' || adjustment.status === 'pending') && (
                            <DropdownMenuItem onClick={() => handleEditAdjustment(adjustment)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleExportAdjustment(adjustment)}>
                            <Download className="mr-2 h-4 w-4" />
                            Export
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDeleteAdjustment(adjustment.id)}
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
          
          {filteredAdjustments.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No stock adjustments found matching your criteria.</p>
              {searchTerm || statusFilter !== 'all' || typeFilter !== 'all' || locationFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { 
                    setSearchTerm(''); 
                    setStatusFilter('all'); 
                    setTypeFilter('all');
                    setLocationFilter('all');
                  }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={handleAddAdjustment} className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Adjustment
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default StockAdjustmentList;