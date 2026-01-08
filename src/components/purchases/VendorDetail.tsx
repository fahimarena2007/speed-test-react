import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ArrowLeft, Edit, Download, Copy, Trash2, Mail, Phone, MapPin, Globe, Building2, CreditCard, User, UserCheck, FileText, DollarSign } from 'lucide-react';
import { toast } from 'sonner'

const VendorDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock vendor data - in real app this would come from API/props
  const vendors = [
    {
      id: 1,
      companyName: 'TechSupply Solutions',
      vendorType: 'supplier',
      taxId: '12-3456789',
      registrationNumber: 'REG001234',
      website: 'https://techsupply.com',
      industry: 'Technology Hardware',
      status: 'active',
      
      primaryContact: {
        name: 'Sarah Johnson',
        title: 'Account Manager',
        email: 'sarah@techsupply.com',
        phone: '+1-555-0123'
      },
      
      secondaryContact: {
        name: 'Mike Chen',
        title: 'Sales Director',
        email: 'mike@techsupply.com',
        phone: '+1-555-0124'
      },
      
      billingAddress: {
        street: '123 Supply Chain Blvd',
        city: 'Austin',
        state: 'TX',
        zip: '78701',
        country: 'USA'
      },
      
      shippingAddress: {
        street: '456 Warehouse Dr',
        city: 'Austin',
        state: 'TX',
        zip: '78702',
        country: 'USA'
      },
      
      sameAsBilling: false,
      paymentTerms: '30',
      currency: 'USD',
      creditLimit: 50000,
      discountPercent: 5,
      taxExempt: false,
      send1099: true,
      preferredPaymentMethod: 'ach',
      
      banking: {
        bankName: 'First National Bank',
        accountNumber: '****1234',
        routingNumber: '111000025',
        swiftCode: 'FNBAUS33'
      },
      
      notes: 'Reliable supplier for computer hardware and accessories. Always delivers on time and provides excellent customer service.',
      internalNotes: 'Negotiated 5% discount on orders over $10,000. Contact Sarah for urgent orders.',
      
      purchaseHistory: [
        {
          id: 1,
          billNumber: 'BILL-001',
          poNumber: 'PO-001',
          date: '2024-02-15',
          dueDate: '2024-03-15',
          status: 'paid',
          amount: 15750,
          amountPaid: 15750,
          description: 'Computer hardware and accessories'
        },
        {
          id: 2,
          billNumber: 'BILL-002',
          poNumber: 'PO-002',
          date: '2024-01-20',
          dueDate: '2024-02-20',
          status: 'paid',
          amount: 8500,
          amountPaid: 8500,
          description: 'Network equipment'
        },
        {
          id: 3,
          billNumber: 'BILL-003',
          poNumber: 'PO-003',
          date: '2024-02-28',
          dueDate: '2024-03-30',
          status: 'pending',
          amount: 12300,
          amountPaid: 0,
          description: 'Software licenses and support'
        }
      ],
      
      activityHistory: [
        {
          id: 1,
          date: '2024-02-28T14:30:00Z',
          action: 'bill_received',
          description: 'New bill BILL-003 received for $12,300',
          user: 'System'
        },
        {
          id: 2,
          date: '2024-02-20T10:15:00Z',
          action: 'payment_made',
          description: 'Payment of $15,750 made for BILL-001',
          user: 'John Admin'
        },
        {
          id: 3,
          date: '2024-02-15T09:00:00Z',
          action: 'bill_received',
          description: 'New bill BILL-001 received for $15,750',
          user: 'System'
        }
      ],
      
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-02-28T14:30:00Z'
    },
    {
      id: 2,
      companyName: 'Green Office Supplies',
      vendorType: 'supplier',
      taxId: '98-7654321',
      registrationNumber: 'REG005678',
      website: 'https://greenoffice.com',
      industry: 'Office Supplies',
      status: 'active',
      
      primaryContact: {
        name: 'Lisa Martinez',
        title: 'Sales Representative',
        email: 'lisa@greenoffice.com',
        phone: '+1-555-0567'
      },
      
      secondaryContact: {
        name: '',
        title: '',
        email: '',
        phone: ''
      },
      
      billingAddress: {
        street: '789 Green Way',
        city: 'Portland',
        state: 'OR',
        zip: '97201',
        country: 'USA'
      },
      
      shippingAddress: {
        street: '789 Green Way',
        city: 'Portland',
        state: 'OR',
        zip: '97201',
        country: 'USA'
      },
      
      sameAsBilling: true,
      paymentTerms: '15',
      currency: 'USD',
      creditLimit: 10000,
      discountPercent: 2,
      taxExempt: false,
      send1099: true,
      preferredPaymentMethod: 'check',
      
      banking: {
        bankName: '',
        accountNumber: '',
        routingNumber: '',
        swiftCode: ''
      },
      
      notes: 'Eco-friendly office supplies vendor. Great for sustainable purchasing initiatives.',
      internalNotes: 'Small discount available for bulk orders. Payment terms are strict.',
      
      purchaseHistory: [
        {
          id: 1,
          billNumber: 'BILL-004',
          poNumber: 'PO-004',
          date: '2024-02-10',
          dueDate: '2024-02-25',
          status: 'paid',
          amount: 2850,
          amountPaid: 2850,
          description: 'Office supplies and stationery'
        }
      ],
      
      activityHistory: [
        {
          id: 1,
          date: '2024-02-25T11:45:00Z',
          action: 'payment_made',
          description: 'Payment of $2,850 made for BILL-004',
          user: 'Jane Admin'
        },
        {
          id: 2,
          date: '2024-02-10T15:20:00Z',
          action: 'bill_received',
          description: 'New bill BILL-004 received for $2,850',
          user: 'System'
        }
      ],
      
      createdAt: '2024-01-10T14:00:00Z',
      updatedAt: '2024-02-25T11:45:00Z'
    }
  ];

  const vendor = vendors.find(v => v.id === parseInt(id || ''));

  if (!vendor) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <h1>Vendor Not Found</h1>
          <p className="text-muted-foreground mb-4">The vendor you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/vendors')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Vendors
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
      active: { label: 'Active', variant: 'default' as const, className: 'bg-green-100 text-green-800' },
      inactive: { label: 'Inactive', variant: 'secondary' as const, className: '' },
      blocked: { label: 'Blocked', variant: 'destructive' as const, className: '' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.active;
    return (
      <Badge variant={config.variant} className={config.className}>
        {config.label}
      </Badge>
    );
  };

  const getBillStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { label: 'Pending', variant: 'default' as const, className: '' },
      paid: { label: 'Paid', variant: 'default' as const, className: 'bg-green-100 text-green-800' },
      overdue: { label: 'Overdue', variant: 'destructive' as const, className: '' },
      cancelled: { label: 'Cancelled', variant: 'outline' as const, className: '' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    return (
      <Badge variant={config.variant} className={config.className}>
        {config.label}
      </Badge>
    );
  };

  const getVendorTypeDisplay = (type: string) => {
    const types = {
      supplier: 'Supplier',
      contractor: 'Contractor',
      consultant: 'Consultant',
      service_provider: 'Service Provider',
      manufacturer: 'Manufacturer',
      distributor: 'Distributor',
      freelancer: 'Freelancer',
      other: 'Other'
    };
    return types[type as keyof typeof types] || 'Unknown';
  };

  const getPaymentMethodDisplay = (method: string) => {
    const methods = {
      check: 'Check',
      ach: 'ACH Transfer',
      wire: 'Wire Transfer',
      credit_card: 'Credit Card',
      cash: 'Cash'
    };
    return methods[method as keyof typeof methods] || 'Unknown';
  };

  const handleDownloadVendorInfo = () => {
    toast.success('Generating vendor information...');
    
    setTimeout(() => {
      const vendorInfo = `
VENDOR INFORMATION
=====================================
Company: ${vendor.companyName}
Type: ${getVendorTypeDisplay(vendor.vendorType)}
Tax ID: ${vendor.taxId}
Status: ${vendor.status.toUpperCase()}

PRIMARY CONTACT:
${vendor.primaryContact.name} - ${vendor.primaryContact.title}
Email: ${vendor.primaryContact.email}
Phone: ${vendor.primaryContact.phone}

${vendor.secondaryContact.name ? `SECONDARY CONTACT:
${vendor.secondaryContact.name} - ${vendor.secondaryContact.title}
Email: ${vendor.secondaryContact.email}
Phone: ${vendor.secondaryContact.phone}

` : ''}BILLING ADDRESS:
${vendor.billingAddress.street}
${vendor.billingAddress.city}, ${vendor.billingAddress.state} ${vendor.billingAddress.zip}
${vendor.billingAddress.country}

${!vendor.sameAsBilling ? `SHIPPING ADDRESS:
${vendor.shippingAddress.street}
${vendor.shippingAddress.city}, ${vendor.shippingAddress.state} ${vendor.shippingAddress.zip}
${vendor.shippingAddress.country}

` : ''}BUSINESS TERMS:
Payment Terms: Net ${vendor.paymentTerms} Days
Currency: ${vendor.currency}
Credit Limit: ${formatCurrency(vendor.creditLimit, vendor.currency)}
Discount: ${vendor.discountPercent}%
Preferred Payment: ${getPaymentMethodDisplay(vendor.preferredPaymentMethod)}

PURCHASE HISTORY:
${vendor.purchaseHistory.map(purchase => 
`${purchase.billNumber} - ${formatDate(purchase.date)} - ${formatCurrency(purchase.amount, vendor.currency)} - ${purchase.status.toUpperCase()}`
).join('\n')}

TOTAL PURCHASES: ${formatCurrency(vendor.purchaseHistory.reduce((sum, p) => sum + p.amount, 0), vendor.currency)}

${vendor.notes ? `NOTES:
${vendor.notes}

` : ''}${vendor.internalNotes ? `INTERNAL NOTES:
${vendor.internalNotes}

` : ''}Generated on ${new Date().toLocaleDateString()}
      `.trim();

      const blob = new Blob([vendorInfo], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${vendor.companyName.replace(/\s+/g, '_')}_vendor_info.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Vendor information downloaded successfully');
    }, 1000);
  };

  const handleDuplicateVendor = () => {
    navigate('/vendors/new', { state: { duplicateFrom: vendor } });
  };

  const handleDeleteVendor = () => {
    toast.success('Vendor deleted successfully');
    navigate('/vendors');
  };

  const totalPurchases = vendor.purchaseHistory.reduce((sum, purchase) => sum + purchase.amount, 0);
  const totalPaid = vendor.purchaseHistory.reduce((sum, purchase) => sum + purchase.amountPaid, 0);
  const totalOutstanding = totalPurchases - totalPaid;

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/vendors')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Vendors
        </Button>
        <div className="flex justify-between items-start">
          <div>
            <h1>{vendor.companyName}</h1>
            <p className="text-muted-foreground">{getVendorTypeDisplay(vendor.vendorType)}</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" onClick={() => navigate(`/vendors/edit/${vendor.id}`)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            <Button variant="outline" onClick={handleDuplicateVendor}>
              <Copy className="w-4 h-4 mr-2" />
              Duplicate
            </Button>
            <Button variant="outline" onClick={handleDownloadVendorInfo}>
              <Download className="w-4 h-4 mr-2" />
              Download Info
            </Button>
            <Button variant="outline" onClick={handleDeleteVendor} className="text-destructive">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
            {getStatusBadge(vendor.status)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Vendor Information */}
        <Card>
          <CardHeader>
            <CardTitle>Vendor Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Type</span>
                <span>{getVendorTypeDisplay(vendor.vendorType)}</span>
              </div>
              {vendor.taxId && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Tax ID</span>
                  <span>{vendor.taxId}</span>
                </div>
              )}
              {vendor.registrationNumber && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Registration #</span>
                  <span>{vendor.registrationNumber}</span>
                </div>
              )}
              {vendor.website && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Website</span>
                  <a href={vendor.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-1">
                    <Globe className="w-3 h-3" />
                    Visit Website
                  </a>
                </div>
              )}
              {vendor.industry && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Industry</span>
                  <span>{vendor.industry}</span>
                </div>
              )}
            </div>
            <Separator />
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Payment Terms</span>
                <span>Net {vendor.paymentTerms} Days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Currency</span>
                <span>{vendor.currency}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Credit Limit</span>
                <span>{formatCurrency(vendor.creditLimit, vendor.currency)}</span>
              </div>
              {vendor.discountPercent > 0 && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Discount</span>
                  <span>{vendor.discountPercent}%</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Preferred Payment</span>
                <span>{getPaymentMethodDisplay(vendor.preferredPaymentMethod)}</span>
              </div>
            </div>
            <Separator />
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Tax Exempt</span>
                <span>{vendor.taxExempt ? 'Yes' : 'No'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Send 1099</span>
                <span>{vendor.send1099 ? 'Yes' : 'No'}</span>
              </div>
            </div>
            <Separator />
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Created</span>
                <span>{formatDate(vendor.createdAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Last Updated</span>
                <span>{formatDate(vendor.updatedAt)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Primary Contact */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Primary Contact</span>
              </div>
              <div className="pl-6 space-y-2">
                <p className="font-medium">{vendor.primaryContact.name}</p>
                {vendor.primaryContact.title && <p className="text-sm text-muted-foreground">{vendor.primaryContact.title}</p>}
                <div className="flex items-center gap-2">
                  <Mail className="w-3 h-3 text-muted-foreground" />
                  <span className="text-sm">{vendor.primaryContact.email}</span>
                </div>
                {vendor.primaryContact.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-3 h-3 text-muted-foreground" />
                    <span className="text-sm">{vendor.primaryContact.phone}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Secondary Contact */}
            {vendor.secondaryContact.name && (
              <>
                <Separator />
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <UserCheck className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Secondary Contact</span>
                  </div>
                  <div className="pl-6 space-y-2">
                    <p className="font-medium">{vendor.secondaryContact.name}</p>
                    {vendor.secondaryContact.title && <p className="text-sm text-muted-foreground">{vendor.secondaryContact.title}</p>}
                    <div className="flex items-center gap-2">
                      <Mail className="w-3 h-3 text-muted-foreground" />
                      <span className="text-sm">{vendor.secondaryContact.email}</span>
                    </div>
                    {vendor.secondaryContact.phone && (
                      <div className="flex items-center gap-2">
                        <Phone className="w-3 h-3 text-muted-foreground" />
                        <span className="text-sm">{vendor.secondaryContact.phone}</span>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            <Separator />

            {/* Billing Address */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Billing Address</span>
              </div>
              <div className="pl-6 space-y-1">
                <p>{vendor.billingAddress.street}</p>
                <p>{vendor.billingAddress.city}, {vendor.billingAddress.state} {vendor.billingAddress.zip}</p>
                <p>{vendor.billingAddress.country}</p>
              </div>
            </div>

            {/* Shipping Address */}
            {!vendor.sameAsBilling && (
              <>
                <Separator />
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Shipping Address</span>
                  </div>
                  <div className="pl-6 space-y-1">
                    <p>{vendor.shippingAddress.street}</p>
                    <p>{vendor.shippingAddress.city}, {vendor.shippingAddress.state} {vendor.shippingAddress.zip}</p>
                    <p>{vendor.shippingAddress.country}</p>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Purchase Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Purchases</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{formatCurrency(totalPurchases, vendor.currency)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Amount Paid</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">{formatCurrency(totalPaid, vendor.currency)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Outstanding</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-orange-600">{formatCurrency(totalOutstanding, vendor.currency)}</div>
          </CardContent>
        </Card>
      </div>

      {/* Purchase History */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Purchase History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bill Number</TableHead>
                  <TableHead>PO Number</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-right">Amount Due</TableHead>
                  <TableHead className="text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vendor.purchaseHistory.map((purchase) => (
                  <TableRow key={purchase.id}>
                    <TableCell>
                      <Button 
                        variant="link" 
                        className="p-0 h-auto font-medium"
                        onClick={() => navigate(`/bills/${purchase.id}`)}
                      >
                        {purchase.billNumber}
                      </Button>
                    </TableCell>
                    <TableCell>
                      <Button 
                        variant="link" 
                        className="p-0 h-auto"
                        onClick={() => navigate(`/purchase-orders/${purchase.id}`)}
                      >
                        {purchase.poNumber}
                      </Button>
                    </TableCell>
                    <TableCell>{formatDate(purchase.date)}</TableCell>
                    <TableCell>
                      <div className={
                        new Date(purchase.dueDate) < new Date() && purchase.status !== 'paid' 
                          ? 'text-red-600' 
                          : ''
                      }>
                        {formatDate(purchase.dueDate)}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getBillStatusBadge(purchase.status)}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(purchase.amount, vendor.currency)}
                    </TableCell>
                    <TableCell className="text-right">
                      <span className={
                        purchase.amount - purchase.amountPaid > 0 
                          ? purchase.status === 'overdue' 
                            ? 'text-red-600' 
                            : 'text-orange-600'
                          : 'text-green-600'
                      }>
                        {formatCurrency(purchase.amount - purchase.amountPaid, vendor.currency)}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => navigate(`/bills/${purchase.id}`)}
                      >
                        View Bill
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {vendor.purchaseHistory.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No purchase history available
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Activity History */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {vendor.activityHistory.map((activity) => (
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

        {/* Notes */}
        <Card>
          <CardHeader>
            <CardTitle>Notes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {vendor.notes && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Public Notes</p>
                <p className="text-sm border rounded p-3 bg-muted">{vendor.notes}</p>
              </div>
            )}
            {vendor.internalNotes && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Internal Notes</p>
                <p className="text-sm border rounded p-3 bg-muted">{vendor.internalNotes}</p>
              </div>
            )}
            {!vendor.notes && !vendor.internalNotes && (
              <p className="text-sm text-muted-foreground">No notes added for this vendor</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VendorDetail;