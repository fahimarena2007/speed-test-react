import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Download, Copy, Mail, Phone, Globe, Building2 } from 'lucide-react';
import VendorForm from './VendorForm';
import { toast } from 'sonner'
import { useGetVendorsQuery, Vendor } from '../../app/api/VendorsApi';

const VendorList: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { data: fetchedVendors, error, isLoading, refetch } = useGetVendorsQuery();

  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingVendor, setEditingVendor] = useState<any>(null);

  useEffect(() => {
    if (fetchedVendors) {
      setVendors(fetchedVendors);
    }
  }, [fetchedVendors]);

  useEffect(() => {
    refetch();
  }, [location.pathname, refetch]);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/vendors/new') {
      setEditingVendor(null);
      setShowForm(true);
    } else if (path.startsWith('/vendors/edit/') && editingVendor?.id) {
      const vendorToEdit = vendors.find(v => v.id === editingVendor.id);
      if (vendorToEdit) {
        // Transform the simplified vendor data to full vendor format for editing
        const fullVendorData = {
          ...vendorToEdit,
          primaryContactName: vendorToEdit.primaryContact?.name || '',
          primaryContactEmail: vendorToEdit.primaryContact?.email || '',
          primaryContactPhone: vendorToEdit.primaryContact?.phone || '',
          billingCity: vendorToEdit.billingAddress?.city || '',
          billingState: vendorToEdit.billingAddress?.state || '',
          billingCountry: vendorToEdit.billingAddress?.country || ''
        };
        setEditingVendor(fullVendorData);
        setShowForm(true);
      } else {
        toast.error('Vendor not found');
        navigate('/vendors');
      }
    } else {
      setShowForm(false);
      setEditingVendor(null);
    }
  }, [location.pathname, editingVendor, vendors, navigate]);

  // Handle duplication from another module
  useEffect(() => {
    if (location.state?.duplicateFrom) {
      const duplicateData = location.state.duplicateFrom;
      setEditingVendor(duplicateData);
      setShowForm(true);
      // Clear the state to prevent re-triggering
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = 
      vendor.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vendor.primaryContact?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vendor.primaryContact?.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vendor.billingAddress?.city.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || vendor.status === statusFilter;
    const matchesType = typeFilter === 'all' || vendor.vendorType === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleAddVendor = () => {
    navigate('/vendors/new');
  };

  const handleViewVendor = (vendorId: number) => {
    navigate(`/vendors/${vendorId}`);
  };

  const handleEditVendor = (vendor: any) => {
    navigate(`/vendors/edit/${vendor.id}`);
  };

  const handleDeleteVendor = (vendorId: number) => {
    setVendors(prev => prev.filter(v => v.id !== vendorId));
    toast.success('Vendor deleted successfully');
  };

  const handleSaveVendor = (vendorData: any) => {
    // Transform full vendor data back to simplified format for list
    const simplifiedVendor = {
      id: vendorData.id,
      companyName: vendorData.companyName,
      vendorType: vendorData.vendorType,
      primaryContact: {
        name: vendorData.primaryContact?.name || '',
        email: vendorData.primaryContact?.email || '',
        phone: vendorData.primaryContact?.phone || ''
      },
      billingAddress: {
        city: vendorData.billingAddress?.city || '',
        state: vendorData.billingAddress?.state || '',
        country: vendorData.billingAddress?.country || ''
      },
      status: vendorData.status,
      paymentTerms: vendorData.paymentTerms,
      currency: vendorData.currency,
      creditLimit: vendorData.creditLimit,
      website: vendorData.website || '',
      totalPurchases: editingVendor?.totalPurchases || 0,
      totalOutstanding: editingVendor?.totalOutstanding || 0,
      createdAt: vendorData.createdAt
    };

    if (editingVendor) {
      setVendors(prev => prev.map(v => v.id === vendorData.id ? simplifiedVendor : v));
    } else {
      setVendors(prev => [...prev, simplifiedVendor]);
    }
    navigate('/vendors');
  };

  const handleCancelForm = () => {
    navigate('/vendors');
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { label: 'Active', variant: 'default' as const, className: 'bg-green-100 text-green-800' },
      inactive: { label: 'Inactive', variant: 'secondary' as const , className: ''},
      blocked: { label: 'Blocked', variant: 'destructive' as const , className: ''}
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.active;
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

  const handleDuplicateVendor = (vendor: any) => {
    const duplicatedVendor = {
      ...vendor,
      id: Date.now(),
      companyName: `${vendor.companyName} (Copy)`,
      status: 'inactive',
      totalPurchases: 0,
      totalOutstanding: 0,
      createdAt: new Date().toISOString()
    };
    setVendors(prev => [...prev, duplicatedVendor]);
    toast.success('Vendor duplicated successfully');
  };

  const handleDownloadVendorList = () => {
    toast.success('Generating vendor list...');
    
    setTimeout(() => {
      const vendorListContent = `
VENDOR LIST
=====================================
Generated on ${new Date().toLocaleDateString()}

${filteredVendors.map((vendor, index) => 
`${index + 1}. ${vendor.companyName || 'N/A'}
   Type: ${getVendorTypeDisplay(vendor.vendorType || 'other')}
   Contact: ${vendor.primaryContact?.name || 'N/A'} (${vendor.primaryContact?.email || 'N/A'})
   Location: ${vendor.billingAddress?.city || 'N/A'}, ${vendor.billingAddress?.state || 'N/A'}
   Status: ${(vendor.status || 'N/A').toUpperCase()}
   Total Purchases: ${formatCurrency(vendor.totalPurchases || 0, vendor.currency || 'USD')}
   Outstanding: ${formatCurrency(vendor.totalOutstanding || 0, vendor.currency || 'USD')}
   Payment Terms: Net ${vendor.paymentTerms || '0'} Days
   ${vendor.website ? `Website: ${vendor.website}` : ''}
   Created: ${formatDate(vendor.createdAt || new Date().toISOString())}
`).join('\n')}

SUMMARY:
Total Vendors: ${filteredVendors.length}
Active Vendors: ${filteredVendors.filter(v => v.status === 'active').length}
Total Purchase Value: ${formatCurrency(filteredVendors.reduce((sum, v) => sum + (v.totalPurchases || 0), 0), 'USD')}
Total Outstanding: ${formatCurrency(filteredVendors.reduce((sum, v) => sum + (v.totalOutstanding || 0), 0), 'USD')}
      `.trim();

      const blob = new Blob([vendorListContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `vendor_list_${new Date().toISOString().split('T')[0]}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Vendor list downloaded successfully');
    }, 1000);
  };

  if (isLoading) {
    return <div className="container mx-auto p-6 text-center">Loading vendors...</div>;
  }

  if (error) {
    let errorMessage = 'An unknown error occurred';
    if ('status' in error) {
      errorMessage = JSON.stringify(error.data);
    } else if ('message' in error) {
      errorMessage = error.message || errorMessage;
    }
    return <div className="container mx-auto p-6 text-center text-red-500">Error loading vendors: {errorMessage}</div>;
  }

  if (showForm) {
    return (
      <VendorForm
        vendor={editingVendor}
        onSave={handleSaveVendor}
        onCancel={handleCancelForm}
      />
    );
  }

  const totalVendorSpend = vendors.reduce((sum, vendor) => sum + (vendor.totalPurchases || 0), 0);
  const activeVendors = vendors.filter(v => v.status === 'active');
  const totalOutstanding = vendors.reduce((sum, vendor) => sum + (vendor.totalOutstanding || 0), 0);

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Vendors</h1>
          <p className="text-muted-foreground">Manage your suppliers and service providers</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleDownloadVendorList}>
            <Download className="w-4 h-4 mr-2" />
            Export List
          </Button>
          <Button onClick={handleAddVendor}>
            <Plus className="w-4 h-4 mr-2" />
            Add Vendor
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search vendors by name, contact, email, or location..."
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
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="blocked">Blocked</SelectItem>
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
                  <SelectItem value="supplier">Supplier</SelectItem>
                  <SelectItem value="contractor">Contractor</SelectItem>
                  <SelectItem value="consultant">Consultant</SelectItem>
                  <SelectItem value="service_provider">Service Provider</SelectItem>
                  <SelectItem value="manufacturer">Manufacturer</SelectItem>
                  <SelectItem value="distributor">Distributor</SelectItem>
                  <SelectItem value="freelancer">Freelancer</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Vendors</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{vendors.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Vendors</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">{activeVendors.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Spend</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">
              {formatCurrency(totalVendorSpend, 'USD')}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Outstanding</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-orange-600">
              {formatCurrency(totalOutstanding, 'USD')}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Vendors Table */}
      <Card>
        <CardHeader>
          <CardTitle>Vendor List ({filteredVendors.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Payment Terms</TableHead>
                  <TableHead>Total Purchases</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVendors.map((vendor) => (
                  <TableRow key={vendor.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{vendor.companyName}</div>
                        {vendor.website && (
                          <a 
                            href={vendor.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-xs text-blue-600 hover:underline flex items-center gap-1 mt-1"
                          >
                            <Globe className="w-3 h-3" />
                            Website
                          </a>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {getVendorTypeDisplay(vendor.vendorType)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{vendor.primaryContact?.name}</div>
                        <div className="text-sm text-muted-foreground flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {vendor.primaryContact?.email}
                        </div>
                        {vendor.primaryContact?.phone && (
                          <div className="text-sm text-muted-foreground flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            {vendor.primaryContact.phone}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Building2 className="w-3 h-3 text-muted-foreground" />
                        <span className="text-sm">{vendor.billingAddress?.city}, {vendor.billingAddress?.state}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(vendor.status)}
                    </TableCell>
                    <TableCell>
                      Net {vendor.paymentTerms} Days
                    </TableCell>
                    <TableCell>
                      <div className="text-right">
                        <div className="font-medium">
                          {formatCurrency(vendor.totalPurchases, vendor.currency)}
                        </div>
                        {vendor.totalOutstanding > 0 && (
                          <div className="text-xs text-orange-600">
                            {formatCurrency(vendor.totalOutstanding, vendor.currency)} due
                          </div>
                        )}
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
                          <DropdownMenuItem onClick={() => handleViewVendor(vendor.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditVendor(vendor)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDuplicateVendor(vendor)}>
                            <Copy className="mr-2 h-4 w-4" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDeleteVendor(vendor.id)}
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
          
          {filteredVendors.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No vendors found matching your criteria.</p>
              {searchTerm || statusFilter !== 'all' || typeFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { 
                    setSearchTerm(''); 
                    setStatusFilter('all'); 
                    setTypeFilter('all'); 
                  }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={handleAddVendor} className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Vendor
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorList;