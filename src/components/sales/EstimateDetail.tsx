import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ArrowLeft, Edit, Download, Send, Copy, FileText, CheckCircle, XCircle, Mail, Phone, MapPin } from 'lucide-react';
import { toast } from 'sonner'

const EstimateDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock estimate data - in real app this would come from API/props
  const estimates = [
    {
      id: 1,
      estimateNumber: 'EST-001',
      customerId: 1,
      customerName: 'Acme Corporation',
      customerEmail: 'john@acme.com',
      customerPhone: '+1-555-0123',
      date: '2024-02-15',
      expiryDate: '2024-03-15',
      status: 'sent',
      currency: 'USD',
      subtotal: 5000,
      taxRate: 10,
      taxAmount: 500,
      discount: 0,
      total: 5500,
      subject: 'Strategic Consulting Services Proposal',
      notes: 'This estimate includes strategic consulting services for business process optimization. The proposal is valid for 30 days from the date of issue.',
      terms: 'Payment terms: Net 30 days from invoice date. Work will commence upon acceptance of this estimate and receipt of signed agreement.',
      validityPeriod: '30',
      billingAddress: {
        street: '123 Business St',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        country: 'USA'
      },
      lineItems: [
        { 
          id: 1, 
          description: 'Strategic Consulting Services - Business process analysis, optimization recommendations, and implementation guidance', 
          quantity: 40, 
          rate: 125, 
          amount: 5000 
        }
      ],
      activityHistory: [
        {
          id: 1,
          date: '2024-02-15T10:00:00Z',
          action: 'created',
          description: 'Estimate created',
          user: 'John Admin'
        },
        {
          id: 2,
          date: '2024-02-15T11:30:00Z',
          action: 'sent',
          description: 'Estimate sent to customer',
          user: 'John Admin'
        }
      ],
      createdAt: '2024-02-15T10:00:00Z',
      updatedAt: '2024-02-15T11:30:00Z'
    },
    {
      id: 2,
      estimateNumber: 'EST-002',
      customerId: 2,
      customerName: 'Tech Solutions Inc',
      customerEmail: 'sarah@techsolutions.com',
      customerPhone: '+1-555-0456',
      date: '2024-02-10',
      expiryDate: '2024-03-10',
      status: 'accepted',
      currency: 'USD',
      subtotal: 12000,
      taxRate: 10,
      taxAmount: 1200,
      discount: 0,
      total: 13200,
      subject: 'Software Development Project Proposal',
      notes: 'Complete software development solution including frontend and backend development.',
      terms: 'Payment terms: 50% upfront, 50% upon completion. Estimated timeline: 8-10 weeks.',
      validityPeriod: '30',
      billingAddress: {
        street: '456 Tech Ave',
        city: 'San Francisco',
        state: 'CA',
        zip: '94105',
        country: 'USA'
      },
      lineItems: [
        { 
          id: 1, 
          description: 'Frontend Development - React application with responsive design and modern UI components', 
          quantity: 80, 
          rate: 100, 
          amount: 8000 
        },
        { 
          id: 2, 
          description: 'Backend Development - Node.js API with database integration and authentication', 
          quantity: 40, 
          rate: 100, 
          amount: 4000 
        }
      ],
      activityHistory: [
        {
          id: 1,
          date: '2024-02-10T09:00:00Z',
          action: 'created',
          description: 'Estimate created',
          user: 'John Admin'
        },
        {
          id: 2,
          date: '2024-02-10T10:15:00Z',
          action: 'sent',
          description: 'Estimate sent to customer',
          user: 'John Admin'
        },
        {
          id: 3,
          date: '2024-02-12T14:30:00Z',
          action: 'accepted',
          description: 'Estimate accepted by customer',
          user: 'System'
        }
      ],
      createdAt: '2024-02-10T09:00:00Z',
      updatedAt: '2024-02-12T14:30:00Z'
    }
  ];

  const estimate = estimates.find(e => e.id === parseInt(id || ''));

  if (!estimate) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <h1>Estimate Not Found</h1>
          <p className="text-muted-foreground mb-4">The estimate you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/estimates')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Estimates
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
      draft: { label: 'Draft', variant: 'secondary' as const, icon: null , className: ''},
      sent: { label: 'Sent', variant: 'default' as const, icon: Send , className: ''},
      accepted: { label: 'Accepted', variant: 'default' as const, className: 'bg-green-100 text-green-800', icon: CheckCircle },
      declined: { label: 'Declined', variant: 'destructive' as const, icon: XCircle , className: ''},
      expired: { label: 'Expired', variant: 'outline' as const, icon: null , className: ''},
      converted: { label: 'Converted', variant: 'default' as const, className: 'bg-blue-100 text-blue-800', icon: FileText }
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

  const isExpired = new Date(estimate.expiryDate) < new Date() && estimate.status !== 'accepted' && estimate.status !== 'converted';

  const handleSendEstimate = () => {
    toast.success('Estimate sent successfully');
  };

  const handleDownloadPDF = () => {
    // Create a mock PDF download experience with actual file download
    toast.success('Generating PDF...');
    
    // Simulate PDF generation delay
    setTimeout(() => {
      // Create a comprehensive text content that represents the estimate
      const pdfContent = `
ESTIMATE ${estimate.estimateNumber}
=====================================

CUSTOMER INFORMATION:
Company: ${estimate.customerName}
Email: ${estimate.customerEmail}
Phone: ${estimate.customerPhone}

Billing Address:
${estimate.billingAddress.street}
${estimate.billingAddress.city}, ${estimate.billingAddress.state} ${estimate.billingAddress.zip}
${estimate.billingAddress.country}

ESTIMATE DETAILS:
=====================================
Estimate Date: ${formatDate(estimate.date)}
Expiry Date: ${formatDate(estimate.expiryDate)}
Status: ${estimate.status.toUpperCase()}
Currency: ${estimate.currency}
Valid For: ${estimate.validityPeriod} days

Subject: ${estimate.subject}

LINE ITEMS:
=====================================
${estimate.lineItems.map((item, index) => 
`${index + 1}. ${item.description}
   Quantity: ${item.quantity}
   Rate: ${formatCurrency(item.rate, estimate.currency)}
   Amount: ${formatCurrency(item.amount, estimate.currency)}
`).join('\n')}

SUMMARY:
=====================================
Subtotal: ${formatCurrency(estimate.subtotal, estimate.currency)}
Tax (${estimate.taxRate}%): ${formatCurrency(estimate.taxAmount, estimate.currency)}
${estimate.discount > 0 ? `Discount: -${formatCurrency(estimate.discount, estimate.currency)}\n` : ''}
TOTAL: ${formatCurrency(estimate.total, estimate.currency)}

NOTES:
=====================================
${estimate.notes || 'No additional notes'}

TERMS & CONDITIONS:
=====================================
${estimate.terms || 'Standard terms and conditions apply'}

ACTIVITY HISTORY:
=====================================
${estimate.activityHistory.map(activity => 
`${formatDateTime(activity.date)} - ${activity.action.toUpperCase()}: ${activity.description} (by ${activity.user})`
).join('\n')}

=====================================
Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
This is a computer-generated document.
      `.trim();

      // Create and trigger download
      const blob = new Blob([pdfContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${estimate.estimateNumber}_${estimate.customerName.replace(/\s+/g, '_')}_estimate.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('PDF downloaded successfully');
    }, 1000);
  };

  const handleDuplicateEstimate = () => {
    navigate('/estimates/new', { state: { duplicateFrom: estimate } });
  };

  const handleConvertToInvoice = () => {
    toast.success('Converting estimate to invoice...');
    setTimeout(() => {
      navigate('/invoices/new', { state: { convertFrom: estimate } });
    }, 500);
  };

  const handleAcceptEstimate = () => {
    toast.success('Estimate marked as accepted');
  };

  const handleDeclineEstimate = () => {
    toast.success('Estimate marked as declined');
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/estimates')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Estimates
        </Button>
        <div className="flex justify-between items-start">
          <div>
            <h1>{estimate.estimateNumber}</h1>
            <p className="text-muted-foreground">{estimate.subject}</p>
            {isExpired && (
              <p className="text-red-600 text-sm mt-1">⚠️ This estimate has expired</p>
            )}
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" onClick={() => navigate(`/estimates/edit/${estimate.id}`)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            {estimate.status === 'draft' && (
              <Button variant="outline" onClick={handleSendEstimate}>
                <Send className="w-4 h-4 mr-2" />
                Send
              </Button>
            )}
            {estimate.status === 'accepted' && (
              <Button onClick={handleConvertToInvoice}>
                <FileText className="w-4 h-4 mr-2" />
                Convert to Invoice
              </Button>
            )}
            {estimate.status === 'sent' && !isExpired && (
              <>
                <Button variant="outline" onClick={handleAcceptEstimate}>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Mark Accepted
                </Button>
                <Button variant="outline" onClick={handleDeclineEstimate}>
                  <XCircle className="w-4 h-4 mr-2" />
                  Mark Declined
                </Button>
              </>
            )}
            <Button variant="outline" onClick={handleDuplicateEstimate}>
              <Copy className="w-4 h-4 mr-2" />
              Duplicate
            </Button>
            <Button variant="outline" onClick={handleDownloadPDF}>
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
            {getStatusBadge(estimate.status)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Estimate Information */}
        <Card>
          <CardHeader>
            <CardTitle>Estimate Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Estimate Date</p>
                <p className="font-medium">{formatDate(estimate.date)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Expiry Date</p>
                <p className={`font-medium ${isExpired ? 'text-red-600' : ''}`}>
                  {formatDate(estimate.expiryDate)}
                </p>
              </div>
            </div>
            <Separator />
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Valid For</span>
                <span>{estimate.validityPeriod} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Currency</span>
                <span>{estimate.currency}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Created</span>
                <span>{formatDate(estimate.createdAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Last Updated</span>
                <span>{formatDate(estimate.updatedAt)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Customer Information */}
        <Card>
          <CardHeader>
            <CardTitle>Customer Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-medium text-lg">{estimate.customerName}</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span>{estimate.customerEmail}</span>
              </div>
              {estimate.customerPhone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{estimate.customerPhone}</span>
                </div>
              )}
            </div>
            <Separator />
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Billing Address</span>
              </div>
              <div className="pl-6 space-y-1">
                <p>{estimate.billingAddress.street}</p>
                <p>{estimate.billingAddress.city}, {estimate.billingAddress.state} {estimate.billingAddress.zip}</p>
                <p>{estimate.billingAddress.country}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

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
                  <TableHead className="w-[50%]">Description</TableHead>
                  <TableHead className="text-center">Quantity</TableHead>
                  <TableHead className="text-right">Rate</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {estimate.lineItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div className="font-medium">{item.description}</div>
                    </TableCell>
                    <TableCell className="text-center">{item.quantity}</TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(item.rate, estimate.currency)}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(item.amount, estimate.currency)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {/* Estimate Totals */}
          <div className="mt-6 space-y-2">
            <div className="flex justify-end">
              <div className="w-80 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{formatCurrency(estimate.subtotal, estimate.currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax ({estimate.taxRate}%):</span>
                  <span>{formatCurrency(estimate.taxAmount, estimate.currency)}</span>
                </div>
                {estimate.discount > 0 && (
                  <div className="flex justify-between">
                    <span>Discount:</span>
                    <span>-{formatCurrency(estimate.discount, estimate.currency)}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>{formatCurrency(estimate.total, estimate.currency)}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Activity History */}
        <Card>
          <CardHeader>
            <CardTitle>Activity History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {estimate.activityHistory.map((activity) => (
                <div key={activity.id} className="flex justify-between items-start p-3 border rounded-lg">
                  <div>
                    <p className="font-medium capitalize">{activity.action}</p>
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

        {/* Additional Information */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {estimate.notes && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Notes</p>
                <p className="text-sm border rounded p-3 bg-muted">{estimate.notes}</p>
              </div>
            )}
            {estimate.terms && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Terms & Conditions</p>
                <p className="text-sm border rounded p-3 bg-muted">{estimate.terms}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EstimateDetail;