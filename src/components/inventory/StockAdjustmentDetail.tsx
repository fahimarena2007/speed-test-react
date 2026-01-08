import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Separator } from '../ui/separator';
import { ArrowLeft, Edit, Download, Copy, Package, CheckCircle, AlertTriangle, Clock, TrendingUp, TrendingDown, RefreshCw, User, Calendar, MapPin } from 'lucide-react';
import { toast } from 'sonner'
import { formatCurrency, formatDate, formatDateTime } from './utils';

const StockAdjustmentDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [adjustment, setAdjustment] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch adjustment details
    const fetchAdjustment = () => {
      const mockAdjustments = [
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
        }
      ];
      
      const found = mockAdjustments.find(adj => adj.id === parseInt(id || '0'));
      setAdjustment(found);
      setLoading(false);
    };

    fetchAdjustment();
  }, [id]);

  const handleEdit = () => {
    navigate(`/stock-adjustments/edit/${id}`);
  };

  const handleDuplicate = () => {
    if (adjustment) {
      toast.success('Stock adjustment duplicated successfully');
      navigate('/stock-adjustments/new');
    }
  };

  const handleExport = () => {
    if (!adjustment) return;
    
    toast.success('Exporting adjustment details...');
    
    setTimeout(() => {
      const adjustmentData = `
STOCK ADJUSTMENT DETAILS
========================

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
${adjustment.approvedBy ? `Approved By: ${adjustment.approvedBy}\n` : ''}${adjustment.approvedAt ? `Approved At: ${formatDateTime(adjustment.approvedAt)}\n` : ''}Last Updated: ${formatDateTime(adjustment.updatedAt)}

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
      link.download = `Stock_Adjustment_Details_${adjustment.adjustmentNumber}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Adjustment details exported successfully');
    }, 1000);
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      completed: { label: 'Completed', variant: 'default' as const, className: 'bg-green-100 text-green-800', icon: CheckCircle },
      pending: { label: 'Pending', variant: 'secondary' as const, className: 'bg-gray-100 text-gray-800', icon: Clock },
      draft: { label: 'Draft', variant: 'outline' as const, className: 'bg-blue-100 text-blue-800', icon: RefreshCw },
      cancelled: { label: 'Cancelled', variant: 'destructive' as const, className: 'bg-red-100 text-red-800', icon: AlertTriangle }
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
      count_adjustment: { label: 'Count Adjustment', className: 'bg-blue-100 text-blue-800' },
      damage_adjustment: { label: 'Damage', className: 'bg-red-100 text-red-800' },
      recount_adjustment: { label: 'Recount', className: 'bg-purple-100 text-purple-800' },
      correction_adjustment: { label: 'Correction', className: 'bg-yellow-100 text-yellow-800' },
      shrinkage_adjustment: { label: 'Shrinkage', className: 'bg-orange-100 text-orange-800' },
      found_adjustment: { label: 'Found Items', className: 'bg-green-100 text-green-800' }
    };
    
    const config = typeConfig[type as keyof typeof typeConfig] || typeConfig.count_adjustment;
    
    return (
      <Badge variant="default" className={config.className}>
        {config.label}
      </Badge>
    );
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4" />
            <p>Loading adjustment details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!adjustment) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Stock Adjustment Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The stock adjustment you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate('/stock-adjustments')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Stock Adjustments
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/stock-adjustments')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Stock Adjustments
        </Button>
        
        <div className="flex justify-between items-start">
          <div>
            <h1>Stock Adjustment Details</h1>
            <p className="text-muted-foreground">
              {adjustment.adjustmentNumber} - {adjustment.reason}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleDuplicate}>
              <Copy className="w-4 h-4 mr-2" />
              Duplicate
            </Button>
            <Button variant="outline" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            {(adjustment.status === 'draft' || adjustment.status === 'pending') && (
              <Button onClick={handleEdit}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Adjustment
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Status Overview */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Adjustment Overview</CardTitle>
            <div className="flex gap-2">
              {getStatusBadge(adjustment.status)}
              {getTypeBadge(adjustment.type)}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Package className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Adjustment Number</div>
                  <div className="text-sm text-muted-foreground font-mono">{adjustment.adjustmentNumber}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Date</div>
                  <div className="text-sm text-muted-foreground">{formatDate(adjustment.date)}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Location</div>
                  <div className="text-sm text-muted-foreground">{adjustment.location}</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Created By</div>
                  <div className="text-sm text-muted-foreground">{adjustment.createdBy}</div>
                </div>
              </div>

              {adjustment.approvedBy && (
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <div className="font-medium">Approved By</div>
                    <div className="text-sm text-muted-foreground">
                      {adjustment.approvedBy}
                      {adjustment.approvedAt && ` on ${formatDate(adjustment.approvedAt)}`}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3">
                <RefreshCw className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Last Updated</div>
                  <div className="text-sm text-muted-foreground">{formatDateTime(adjustment.updatedAt)}</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Adjustment Summary */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Adjustment Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-sm text-muted-foreground">Total Items</div>
              <div className="text-2xl font-bold">{adjustment.totalItems}</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-sm text-muted-foreground">Quantity Change</div>
              <div className={`text-2xl font-bold flex items-center justify-center gap-2 ${adjustment.totalQuantityChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {adjustment.totalQuantityChange > 0 ? <TrendingUp className="w-5 h-5" /> : adjustment.totalQuantityChange < 0 ? <TrendingDown className="w-5 h-5" /> : null}
                {adjustment.totalQuantityChange > 0 ? '+' : ''}{adjustment.totalQuantityChange}
              </div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-sm text-muted-foreground">Value Change</div>
              <div className={`text-2xl font-bold ${adjustment.totalValueChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {adjustment.totalValueChange >= 0 ? '+' : ''}{formatCurrency(adjustment.totalValueChange)}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Adjustment Items */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Adjusted Items ({adjustment.items?.length || 0})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead className="text-right">Current Qty</TableHead>
                  <TableHead className="text-right">New Qty</TableHead>
                  <TableHead className="text-right">Change</TableHead>
                  <TableHead className="text-right">Unit Cost</TableHead>
                  <TableHead className="text-right">Value Change</TableHead>
                  <TableHead>Reason</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {adjustment.items?.map((item: any) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Package className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <div className="font-medium">{item.productName}</div>
                          <div className="text-sm text-muted-foreground">{item.productSku}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">{item.currentQuantity}</TableCell>
                    <TableCell className="text-right font-medium">{item.newQuantity}</TableCell>
                    <TableCell className="text-right">
                      <span className={item.quantityChange >= 0 ? 'text-green-600' : 'text-red-600'}>
                        {item.quantityChange > 0 ? '+' : ''}{item.quantityChange}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">{formatCurrency(item.unitCost)}</TableCell>
                    <TableCell className="text-right">
                      <span className={item.valueChange >= 0 ? 'text-green-600' : 'text-red-600'}>
                        {item.valueChange >= 0 ? '+' : ''}{formatCurrency(item.valueChange)}
                      </span>
                    </TableCell>
                    <TableCell>{item.reason}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {(!adjustment.items || adjustment.items.length === 0) && (
            <div className="text-center py-8 text-muted-foreground">
              No items found in this adjustment.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Notes */}
      {adjustment.notes && (
        <Card>
          <CardHeader>
            <CardTitle>Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{adjustment.notes}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default StockAdjustmentDetail;