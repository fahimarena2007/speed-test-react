import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ArrowLeft, Edit, Download, Copy, Trash2, Send, CheckCircle, Package, Building, Mail, Phone, MapPin, FileText, DollarSign, Calendar, Truck, AlertCircle } from 'lucide-react';
import { toast } from 'sonner'

const PurchaseOrderDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock PO data - in real app this would come from API/props
  const purchaseOrders = [
    {
      id: 1,
      poNumber: 'PO-001',
      vendorId: 1,
      vendorName: 'TechSupply Solutions',
      vendorEmail: 'orders@techsupply.com',
      vendorPhone: '+1-555-0123',
      date: '2024-02-15',
      expectedDeliveryDate: '2024-02-22',
      actualDeliveryDate: '2024-02-20',
      status: 'received',
      priority: 'medium',
      currency: 'USD',
      subtotal: 15000,
      taxRate: 5,
      taxAmount: 750,
      shippingCost: 200,
      discount: 0,
      total: 15950,
      subject: 'Computer Hardware and Software Order',
      notes: 'Standard equipment order for new office setup. Please ensure all items are properly packaged.',
      terms: 'Payment terms: Net 30 days. Delivery within 7 business days.',
      
      vendorAddress: {
        street: '123 Supply Chain Blvd',
        city: 'Austin',
        state: 'TX',
        zip: '78701',
        country: 'USA'
      },
      
      shipToAddress: '456 Business Park Dr\nAustin, TX 78702\nUSA',
      shipToContact: 'John Smith',
      shipToPhone: '+1-555-0199',
      deliveryInstructions: 'Deliver to loading dock B. Contact security for access.',
      paymentTerms: '30',
      
      lineItems: [
        { 
          id: 1, 
          description: 'Dell Latitude Laptops (5 units) - High performance business laptops with warranty', 
          quantity: 5, 
          unitCost: 1200, 
          amount: 6000,
          expectedDelivery: '2024-02-22',
          receivedQuantity: 5,
          status: 'received'
        },
        { 
          id: 2, 
          description: 'Microsoft Office 365 Business Premium - Annual licenses for team', 
          quantity: 10, 
          unitCost: 150, 
          amount: 1500,
          expectedDelivery: '2024-02-20',
          receivedQuantity: 10,
          status: 'received'
        },
        { 
          id: 3, 
          description: 'Network Security Software - Enterprise firewall and monitoring tools', 
          quantity: 1, 
          unitCost: 7500, 
          amount: 7500,
          expectedDelivery: '2024-02-25',
          receivedQuantity: 1,
          status: 'received'
        }
      ],
      
      deliveryHistory: [
        {
          id: 1,
          date: '2024-02-20T10:30:00Z',
          status: 'delivered',
          description: 'All items delivered successfully. Signed by John Smith.',
          trackingNumber: 'TRK123456789',
          carrier: 'FedEx'
        },
        {
          id: 2,
          date: '2024-02-19T14:15:00Z',
          status: 'in_transit',
          description: 'Package out for delivery',
          trackingNumber: 'TRK123456789',
          carrier: 'FedEx'
        },
        {
          id: 3,
          date: '2024-02-18T09:00:00Z',
          status: 'shipped',
          description: 'Order shipped from vendor warehouse',
          trackingNumber: 'TRK123456789',
          carrier: 'FedEx'
        }
      ],
      
      activityHistory: [
        {
          id: 1,
          date: '2024-02-15T10:00:00Z',
          action: 'created',
          description: 'Purchase order created',
          user: 'John Admin'
        },
        {
          id: 2,
          date: '2024-02-15T11:30:00Z',
          action: 'sent',
          description: 'Purchase order sent to vendor',
          user: 'John Admin'
        },
        {
          id: 3,
          date: '2024-02-16T09:15:00Z',
          action: 'approved',
          description: 'Purchase order approved by vendor',
          user: 'TechSupply Solutions'
        },
        {
          id: 4,
          date: '2024-02-20T10:30:00Z',
          action: 'received',
          description: 'All items received and verified',
          user: 'Warehouse Team'
        }
      ],
      
      createdAt: '2024-02-15T10:00:00Z',
      updatedAt: '2024-02-20T10:30:00Z'
    },
    {
      id: 2,
      poNumber: 'PO-002',
      vendorId: 2,
      vendorName: 'Green Office Supplies',
      vendorEmail: 'orders@greenoffice.com',
      vendorPhone: '+1-555-0567',
      date: '2024-02-20',
      expectedDeliveryDate: '2024-02-27',
      actualDeliveryDate: '',
      status: 'approved',
      priority: 'low',
      currency: 'USD',
      subtotal: 2700,
      taxRate: 8.5,
      taxAmount: 229.5,
      shippingCost: 50,
      discount: 100,
      total: 2879.5,
      subject: 'Monthly Office Supplies Order',
      notes: 'Regular monthly office supplies delivery. Eco-friendly products preferred.',
      terms: 'Payment terms: Net 15 days. Free shipping on orders over $500.',
      
      vendorAddress: {
        street: '789 Green Way',
        city: 'Portland',
        state: 'OR',
        zip: '97201',
        country: 'USA'
      },
      
      shipToAddress: '456 Business Park Dr\nAustin, TX 78702\nUSA',
      shipToContact: 'Sarah Johnson',
      shipToPhone: '+1-555-0198',
      deliveryInstructions: 'Standard delivery to main reception.',
      paymentTerms: '15',
      
      lineItems: [
        { 
          id: 1, 
          description: 'Eco-friendly Paper - Recycled copy paper (20 reams)', 
          quantity: 20, 
          unitCost: 45, 
          amount: 900,
          expectedDelivery: '2024-02-27',
          receivedQuantity: 0,
          status: 'pending'
        },
        { 
          id: 2, 
          description: 'Office Stationery Kit - Pens, pencils, markers, staplers', 
          quantity: 5, 
          unitCost: 120, 
          amount: 600,
          expectedDelivery: '2024-02-27',
          receivedQuantity: 0,
          status: 'pending'
        },
        { 
          id: 3, 
          description: 'Printer Cartridges - HP compatible ink cartridges (various colors)', 
          quantity: 12, 
          unitCost: 100, 
          amount: 1200,
          expectedDelivery: '2024-02-27',
          receivedQuantity: 0,
          status: 'pending'
        }
      ],
      
      deliveryHistory: [],
      
      activityHistory: [
        {
          id: 1,
          date: '2024-02-20T14:00:00Z',
          action: 'created',
          description: 'Purchase order created',
          user: 'Sarah Manager'
        },
        {
          id: 2,
          date: '2024-02-20T15:30:00Z',
          action: 'sent',
          description: 'Purchase order sent to vendor',
          user: 'Sarah Manager'
        },
        {
          id: 3,
          date: '2024-02-21T10:45:00Z',
          action: 'approved',
          description: 'Purchase order approved by vendor',
          user: 'Green Office Supplies'
        }
      ],
      
      createdAt: '2024-02-20T14:00:00Z',
      updatedAt: '2024-02-21T10:45:00Z'
    }
  ];

  const po = purchaseOrders.find(p => p.id === parseInt(id || ''));

  if (!po) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <h1>Purchase Order Not Found</h1>
          <p className="text-muted-foreground mb-4">The purchase order you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/purchase-orders')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Purchase Orders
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

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      draft: { label: 'Draft', variant: 'secondary' as const, icon: FileText , className: ''},
      sent: { label: 'Sent', variant: 'default' as const, className: 'bg-blue-100 text-blue-800', icon: Send },
      approved: { label: 'Approved', variant: 'default' as const, className: 'bg-green-100 text-green-800', icon: CheckCircle },
      received: { label: 'Received', variant: 'default' as const, className: 'bg-emerald-100 text-emerald-800', icon: Package },
      partially_received: { label: 'Partially Received', variant: 'default' as const, className: 'bg-yellow-100 text-yellow-800', icon: Package },
      cancelled: { label: 'Cancelled', variant: 'destructive' as const, icon: AlertCircle , className: ''}
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;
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

  const getLineItemStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { label: 'Pending', variant: 'secondary' as const , className: ''},
      shipped: { label: 'Shipped', variant: 'default' as const, className: 'bg-blue-100 text-blue-800' },
      received: { label: 'Received', variant: 'default' as const, className: 'bg-green-100 text-green-800' },
      partial: { label: 'Partial', variant: 'default' as const, className: 'bg-yellow-100 text-yellow-800' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    return (
      <Badge variant={config.variant} className={config.className}>
        {config.label}
      </Badge>
    );
  };

  const isOverdue = new Date(po.expectedDeliveryDate) < new Date() && po.status !== 'received' && po.status !== 'cancelled';

  const handleDownloadPO = () => {
    toast.success('Generating purchase order document...');
    
    setTimeout(() => {
      const poContent = `
PURCHASE ORDER ${po.poNumber}
=====================================

VENDOR INFORMATION:
Company: ${po.vendorName}
Email: ${po.vendorEmail}
Phone: ${po.vendorPhone}

Address:
${po.vendorAddress.street}
${po.vendorAddress.city}, ${po.vendorAddress.state} ${po.vendorAddress.zip}
${po.vendorAddress.country}

PO DETAILS:
=====================================
PO Date: ${formatDate(po.date)}
Expected Delivery: ${formatDate(po.expectedDeliveryDate)}
${isOverdue ? 'STATUS: OVERDUE\n' : ''}Status: ${po.status.toUpperCase()}
Priority: ${po.priority.toUpperCase()}
Currency: ${po.currency}

Subject: ${po.subject}

SHIP TO:
=====================================
${po.shipToAddress}
Contact: ${po.shipToContact}
Phone: ${po.shipToPhone}

${po.deliveryInstructions ? `Delivery Instructions: ${po.deliveryInstructions}\n` : ''}

LINE ITEMS:
=====================================
${po.lineItems.map((item, index) => 
`${index + 1}. ${item.description}
   Quantity: ${item.quantity}
   Unit Cost: ${formatCurrency(item.unitCost, po.currency)}
   Amount: ${formatCurrency(item.amount, po.currency)}
   Expected Delivery: ${formatDate(item.expectedDelivery)}
   Status: ${item.status.toUpperCase()}
`).join('\n')}

SUMMARY:
=====================================
Subtotal: ${formatCurrency(po.subtotal, po.currency)}
Tax (${po.taxRate}%): ${formatCurrency(po.taxAmount, po.currency)}
Shipping: ${formatCurrency(po.shippingCost, po.currency)}
${po.discount > 0 ? `Discount: -${formatCurrency(po.discount, po.currency)}\n` : ''}TOTAL: ${formatCurrency(po.total, po.currency)}

Payment Terms: Net ${po.paymentTerms} Days

${po.deliveryHistory.length > 0 ? `DELIVERY HISTORY:
=====================================
${po.deliveryHistory.map(delivery => 
`${formatDateTime(delivery.date)} - ${delivery.status.toUpperCase()}: ${delivery.description}
${delivery.trackingNumber ? `Tracking: ${delivery.trackingNumber} (${delivery.carrier})` : ''}
`).join('\n')}` : ''}

${po.notes ? `NOTES:
=====================================
${po.notes}

` : ''}${po.terms ? `TERMS & CONDITIONS:
=====================================
${po.terms}

` : ''}ACTIVITY HISTORY:
=====================================
${po.activityHistory.map(activity => 
`${formatDateTime(activity.date)} - ${activity.action.toUpperCase()}: ${activity.description} (by ${activity.user})`
).join('\n')}

=====================================
Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
This is a computer-generated document.
      `.trim();

      const blob = new Blob([poContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${po.poNumber}_${po.vendorName.replace(/\s+/g, '_')}_purchase_order.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Purchase order document downloaded successfully');
    }, 1000);
  };

  const handleDuplicatePO = () => {
    navigate('/purchase-orders/new', { state: { duplicateFrom: po } });
  };

  const handleDeletePO = () => {
    toast.success('Purchase order deleted successfully');
    navigate('/purchase-orders');
  };

  const handleSendPO = () => {
    toast.success('Purchase order sent to vendor');
  };

  const handleReceiveItems = () => {
    navigate('/bills/new', { state: { fromPO: po } });
  };

  const calculateReceivedPercentage = () => {
    const totalQuantity = po.lineItems.reduce((sum, item) => sum + item.quantity, 0);
    const receivedQuantity = po.lineItems.reduce((sum, item) => sum + (item.receivedQuantity || 0), 0);
    return totalQuantity > 0 ? Math.round((receivedQuantity / totalQuantity) * 100) : 0;
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/purchase-orders')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Purchase Orders
        </Button>
        <div className="flex justify-between items-start">
          <div>
            <h1>{po.poNumber}</h1>
            <p className="text-muted-foreground">{po.subject}</p>
            {isOverdue && (
              <p className="text-red-600 text-sm mt-1">⚠️ This purchase order is overdue</p>
            )}
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" onClick={() => navigate(`/purchase-orders/edit/${po.id}`)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            {po.status === 'draft' && (
              <Button variant="outline" onClick={handleSendPO}>
                <Send className="w-4 h-4 mr-2" />
                Send to Vendor
              </Button>
            )}
            {(po.status === 'approved' || po.status === 'partially_received') && (
              <Button onClick={handleReceiveItems}>
                <Package className="w-4 h-4 mr-2" />
                Receive Items
              </Button>
            )}
            <Button variant="outline" onClick={handleDuplicatePO}>
              <Copy className="w-4 h-4 mr-2" />
              Duplicate
            </Button>
            <Button variant="outline" onClick={handleDownloadPO}>
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
            <Button variant="outline" onClick={handleDeletePO} className="text-destructive">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
            <div className="flex gap-2">
              {getStatusBadge(po.status)}
              {getPriorityBadge(po.priority)}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* PO Information */}
        <Card>
          <CardHeader>
            <CardTitle>Purchase Order Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">PO Date</p>
                <p className="font-medium">{formatDate(po.date)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Expected Delivery</p>
                <p className={`font-medium ${isOverdue ? 'text-red-600' : ''}`}>
                  {formatDate(po.expectedDeliveryDate)}
                </p>
              </div>
            </div>
            {po.actualDeliveryDate && (
              <div>
                <p className="text-sm text-muted-foreground">Actual Delivery Date</p>
                <p className="font-medium text-green-600">{formatDate(po.actualDeliveryDate)}</p>
              </div>
            )}
            <Separator />
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Currency</span>
                <span>{po.currency}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Payment Terms</span>
                <span>Net {po.paymentTerms} Days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Delivery Progress</span>
                <span>{calculateReceivedPercentage()}% received</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Created</span>
                <span>{formatDate(po.createdAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Last Updated</span>
                <span>{formatDate(po.updatedAt)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Vendor Information */}
        <Card>
          <CardHeader>
            <CardTitle>Vendor Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-medium text-lg">{po.vendorName}</p>
              <Button 
                variant="link" 
                className="p-0 h-auto text-sm"
                onClick={() => navigate(`/vendors/${po.vendorId}`)}
              >
                View Vendor Details
              </Button>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span>{po.vendorEmail}</span>
              </div>
              {po.vendorPhone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{po.vendorPhone}</span>
                </div>
              )}
            </div>
            <Separator />
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Vendor Address</span>
              </div>
              <div className="pl-6 space-y-1">
                <p>{po.vendorAddress.street}</p>
                <p>{po.vendorAddress.city}, {po.vendorAddress.state} {po.vendorAddress.zip}</p>
                <p>{po.vendorAddress.country}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Shipping Information */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Shipping Information</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Truck className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Ship To Address</span>
            </div>
            <div className="pl-6">
              <div className="whitespace-pre-line">{po.shipToAddress}</div>
              <div className="mt-2 space-y-1">
                <p><strong>Contact:</strong> {po.shipToContact}</p>
                <p><strong>Phone:</strong> {po.shipToPhone}</p>
              </div>
            </div>
          </div>
          {po.deliveryInstructions && (
            <div>
              <p className="text-sm text-muted-foreground mb-2">Delivery Instructions</p>
              <p className="text-sm border rounded p-3 bg-muted">{po.deliveryInstructions}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Line Items */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Items & Services</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40%]">Description</TableHead>
                  <TableHead className="text-center">Qty Ordered</TableHead>
                  <TableHead className="text-center">Qty Received</TableHead>
                  <TableHead className="text-right">Unit Cost</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-center">Expected</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {po.lineItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div className="font-medium">{item.description}</div>
                    </TableCell>
                    <TableCell className="text-center">{item.quantity}</TableCell>
                    <TableCell className="text-center">
                      <span className={item.receivedQuantity === item.quantity ? 'text-green-600' : 'text-orange-600'}>
                        {item.receivedQuantity || 0}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(item.unitCost, po.currency)}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(item.amount, po.currency)}
                    </TableCell>
                    <TableCell className="text-center text-sm">
                      {formatDate(item.expectedDelivery)}
                    </TableCell>
                    <TableCell className="text-center">
                      {getLineItemStatusBadge(item.status)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {/* PO Totals */}
          <div className="mt-6 space-y-2">
            <div className="flex justify-end">
              <div className="w-80 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{formatCurrency(po.subtotal, po.currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax ({po.taxRate}%):</span>
                  <span>{formatCurrency(po.taxAmount, po.currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span>{formatCurrency(po.shippingCost, po.currency)}</span>
                </div>
                {po.discount > 0 && (
                  <div className="flex justify-between">
                    <span>Discount:</span>
                    <span>-{formatCurrency(po.discount, po.currency)}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>{formatCurrency(po.total, po.currency)}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Delivery History */}
        <Card>
          <CardHeader>
            <CardTitle>Delivery History</CardTitle>
          </CardHeader>
          <CardContent>
            {po.deliveryHistory.length > 0 ? (
              <div className="space-y-4">
                {po.deliveryHistory.map((delivery) => (
                  <div key={delivery.id} className="p-3 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-medium capitalize">{delivery.status.replace('_', ' ')}</p>
                        <p className="text-sm text-muted-foreground">{delivery.description}</p>
                        {delivery.trackingNumber && (
                          <p className="text-xs text-blue-600">
                            {delivery.carrier}: {delivery.trackingNumber}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">
                          {formatDateTime(delivery.date)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No delivery updates yet
              </div>
            )}
          </CardContent>
        </Card>

        {/* Activity History */}
        <Card>
          <CardHeader>
            <CardTitle>Activity History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {po.activityHistory.map((activity) => (
                <div key={activity.id} className="flex justify-between items-start p-3 border rounded-lg">
                  <div>
                    <p className="font-medium capitalize">{activity.action.replace('_', ' ')}</p>
                    <p className="text-sm text-muted-foreground">{activity.description}</p>
                    <p className="text-xs text-muted-foreground">by {activity.user}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">
                      {formatDateTime(activity.date)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Information */}
      {(po.notes || po.terms) && (
        <Card>
          <CardHeader>
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {po.notes && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Notes</p>
                <p className="text-sm border rounded p-3 bg-muted">{po.notes}</p>
              </div>
            )}
            {po.terms && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Terms & Conditions</p>
                <p className="text-sm border rounded p-3 bg-muted">{po.terms}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default PurchaseOrderDetail;