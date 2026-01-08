import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { Switch } from '../ui/switch';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner'

interface VendorFormProps {
  vendor?: any;
  onSave: (vendor: any) => void;
  onCancel: () => void;
}

const VendorForm: React.FC<VendorFormProps> = ({ vendor, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    // Basic Information
    companyName: vendor?.companyName || '',
    vendorType: vendor?.vendorType || 'supplier',
    taxId: vendor?.taxId || '',
    registrationNumber: vendor?.registrationNumber || '',
    website: vendor?.website || '',
    industry: vendor?.industry || '',
    
    // Contact Information
    primaryContactName: vendor?.primaryContactName || '',
    primaryContactTitle: vendor?.primaryContactTitle || '',
    primaryContactEmail: vendor?.primaryContactEmail || '',
    primaryContactPhone: vendor?.primaryContactPhone || '',
    
    // Secondary Contact
    secondaryContactName: vendor?.secondaryContactName || '',
    secondaryContactTitle: vendor?.secondaryContactTitle || '',
    secondaryContactEmail: vendor?.secondaryContactEmail || '',
    secondaryContactPhone: vendor?.secondaryContactPhone || '',
    
    // Address Information
    billingStreet: vendor?.billingAddress?.street || '',
    billingCity: vendor?.billingAddress?.city || '',
    billingState: vendor?.billingAddress?.state || '',
    billingZip: vendor?.billingAddress?.zip || '',
    billingCountry: vendor?.billingAddress?.country || 'USA',
    
    shippingStreet: vendor?.shippingAddress?.street || '',
    shippingCity: vendor?.shippingAddress?.city || '',
    shippingState: vendor?.shippingAddress?.state || '',
    shippingZip: vendor?.shippingAddress?.zip || '',
    shippingCountry: vendor?.shippingAddress?.country || 'USA',
    sameAsBilling: vendor?.sameAsBilling || true,
    
    // Business Terms
    paymentTerms: vendor?.paymentTerms || '30',
    currency: vendor?.currency || 'USD',
    creditLimit: vendor?.creditLimit || '',
    discountPercent: vendor?.discountPercent || '',
    
    // Banking Information
    bankName: vendor?.bankName || '',
    accountNumber: vendor?.accountNumber || '',
    routingNumber: vendor?.routingNumber || '',
    swiftCode: vendor?.swiftCode || '',
    
    // Settings
    status: vendor?.status || 'active',
    taxExempt: vendor?.taxExempt || false,
    send1099: vendor?.send1099 || false,
    preferredPaymentMethod: vendor?.preferredPaymentMethod || 'check',
    
    // Additional Information
    notes: vendor?.notes || '',
    internalNotes: vendor?.internalNotes || ''
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSameAsBillingChange = (checked: boolean) => {
    setFormData(prev => {
      if (checked) {
        return {
          ...prev,
          sameAsBilling: true,
          shippingStreet: prev.billingStreet,
          shippingCity: prev.billingCity,
          shippingState: prev.billingState,
          shippingZip: prev.billingZip,
          shippingCountry: prev.billingCountry
        };
      } else {
        return { ...prev, sameAsBilling: false };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.companyName.trim()) {
      toast.error('Company name is required');
      return;
    }

    if (!formData.primaryContactEmail.trim()) {
      toast.error('Primary contact email is required');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.primaryContactEmail)) {
      toast.error('Please enter a valid primary contact email');
      return;
    }

    if (formData.secondaryContactEmail && !emailRegex.test(formData.secondaryContactEmail)) {
      toast.error('Please enter a valid secondary contact email');
      return;
    }

    const vendorData = {
      id: vendor?.id || Date.now(),
      companyName: formData.companyName,
      vendorType: formData.vendorType,
      taxId: formData.taxId,
      registrationNumber: formData.registrationNumber,
      website: formData.website,
      industry: formData.industry,
      
      primaryContact: {
        name: formData.primaryContactName,
        title: formData.primaryContactTitle,
        email: formData.primaryContactEmail,
        phone: formData.primaryContactPhone
      },
      
      secondaryContact: {
        name: formData.secondaryContactName,
        title: formData.secondaryContactTitle,
        email: formData.secondaryContactEmail,
        phone: formData.secondaryContactPhone
      },
      
      billingAddress: {
        street: formData.billingStreet,
        city: formData.billingCity,
        state: formData.billingState,
        zip: formData.billingZip,
        country: formData.billingCountry
      },
      
      shippingAddress: {
        street: formData.shippingStreet,
        city: formData.shippingCity,
        state: formData.shippingState,
        zip: formData.shippingZip,
        country: formData.shippingCountry
      },
      
      sameAsBilling: formData.sameAsBilling,
      paymentTerms: formData.paymentTerms,
      currency: formData.currency,
      creditLimit: parseFloat(formData.creditLimit) || 0,
      discountPercent: parseFloat(formData.discountPercent) || 0,
      
      banking: {
        bankName: formData.bankName,
        accountNumber: formData.accountNumber,
        routingNumber: formData.routingNumber,
        swiftCode: formData.swiftCode
      },
      
      status: formData.status,
      taxExempt: formData.taxExempt,
      send1099: formData.send1099,
      preferredPaymentMethod: formData.preferredPaymentMethod,
      notes: formData.notes,
      internalNotes: formData.internalNotes,
      
      createdAt: vendor?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSave(vendorData);
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Vendors
        </Button>
        <h1>{vendor ? 'Edit Vendor' : 'Add New Vendor'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="companyName">Company Name *</Label>
                <Input
                  id="companyName"
                  value={formData.companyName}
                  onChange={(e) => handleInputChange('companyName', e.target.value)}
                  placeholder="Enter company name"
                  required
                />
              </div>
              <div>
                <Label htmlFor="vendorType">Vendor Type</Label>
                <Select value={formData.vendorType} onValueChange={(value) => handleInputChange('vendorType', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select vendor type" />
                  </SelectTrigger>
                  <SelectContent>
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="taxId">Tax ID / EIN</Label>
                <Input
                  id="taxId"
                  value={formData.taxId}
                  onChange={(e) => handleInputChange('taxId', e.target.value)}
                  placeholder="Enter tax ID or EIN"
                />
              </div>
              <div>
                <Label htmlFor="registrationNumber">Registration Number</Label>
                <Input
                  id="registrationNumber"
                  value={formData.registrationNumber}
                  onChange={(e) => handleInputChange('registrationNumber', e.target.value)}
                  placeholder="Enter registration number"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  type="url"
                  value={formData.website}
                  onChange={(e) => handleInputChange('website', e.target.value)}
                  placeholder="https://example.com"
                />
              </div>
              <div>
                <Label htmlFor="industry">Industry</Label>
                <Input
                  id="industry"
                  value={formData.industry}
                  onChange={(e) => handleInputChange('industry', e.target.value)}
                  placeholder="Enter industry"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Primary Contact */}
            <div>
              <h3 className="text-lg font-medium mb-4">Primary Contact</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="primaryContactName">Contact Name</Label>
                  <Input
                    id="primaryContactName"
                    value={formData.primaryContactName}
                    onChange={(e) => handleInputChange('primaryContactName', e.target.value)}
                    placeholder="Enter contact name"
                  />
                </div>
                <div>
                  <Label htmlFor="primaryContactTitle">Title</Label>
                  <Input
                    id="primaryContactTitle"
                    value={formData.primaryContactTitle}
                    onChange={(e) => handleInputChange('primaryContactTitle', e.target.value)}
                    placeholder="Enter title"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <Label htmlFor="primaryContactEmail">Email *</Label>
                  <Input
                    id="primaryContactEmail"
                    type="email"
                    value={formData.primaryContactEmail}
                    onChange={(e) => handleInputChange('primaryContactEmail', e.target.value)}
                    placeholder="Enter email address"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="primaryContactPhone">Phone</Label>
                  <Input
                    id="primaryContactPhone"
                    type="tel"
                    value={formData.primaryContactPhone}
                    onChange={(e) => handleInputChange('primaryContactPhone', e.target.value)}
                    placeholder="Enter phone number"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* Secondary Contact */}
            <div>
              <h3 className="text-lg font-medium mb-4">Secondary Contact (Optional)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="secondaryContactName">Contact Name</Label>
                  <Input
                    id="secondaryContactName"
                    value={formData.secondaryContactName}
                    onChange={(e) => handleInputChange('secondaryContactName', e.target.value)}
                    placeholder="Enter contact name"
                  />
                </div>
                <div>
                  <Label htmlFor="secondaryContactTitle">Title</Label>
                  <Input
                    id="secondaryContactTitle"
                    value={formData.secondaryContactTitle}
                    onChange={(e) => handleInputChange('secondaryContactTitle', e.target.value)}
                    placeholder="Enter title"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <Label htmlFor="secondaryContactEmail">Email</Label>
                  <Input
                    id="secondaryContactEmail"
                    type="email"
                    value={formData.secondaryContactEmail}
                    onChange={(e) => handleInputChange('secondaryContactEmail', e.target.value)}
                    placeholder="Enter email address"
                  />
                </div>
                <div>
                  <Label htmlFor="secondaryContactPhone">Phone</Label>
                  <Input
                    id="secondaryContactPhone"
                    type="tel"
                    value={formData.secondaryContactPhone}
                    onChange={(e) => handleInputChange('secondaryContactPhone', e.target.value)}
                    placeholder="Enter phone number"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Address Information */}
        <Card>
          <CardHeader>
            <CardTitle>Address Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Billing Address */}
            <div>
              <h3 className="text-lg font-medium mb-4">Billing Address</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="billingStreet">Street Address</Label>
                  <Input
                    id="billingStreet"
                    value={formData.billingStreet}
                    onChange={(e) => handleInputChange('billingStreet', e.target.value)}
                    placeholder="Enter street address"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="billingCity">City</Label>
                    <Input
                      id="billingCity"
                      value={formData.billingCity}
                      onChange={(e) => handleInputChange('billingCity', e.target.value)}
                      placeholder="Enter city"
                    />
                  </div>
                  <div>
                    <Label htmlFor="billingState">State/Province</Label>
                    <Input
                      id="billingState"
                      value={formData.billingState}
                      onChange={(e) => handleInputChange('billingState', e.target.value)}
                      placeholder="Enter state"
                    />
                  </div>
                  <div>
                    <Label htmlFor="billingZip">ZIP/Postal Code</Label>
                    <Input
                      id="billingZip"
                      value={formData.billingZip}
                      onChange={(e) => handleInputChange('billingZip', e.target.value)}
                      placeholder="Enter ZIP code"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="billingCountry">Country</Label>
                  <Select value={formData.billingCountry} onValueChange={(value) => handleInputChange('billingCountry', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USA">United States</SelectItem>
                      <SelectItem value="CAN">Canada</SelectItem>
                      <SelectItem value="GBR">United Kingdom</SelectItem>
                      <SelectItem value="DEU">Germany</SelectItem>
                      <SelectItem value="FRA">France</SelectItem>
                      <SelectItem value="AUS">Australia</SelectItem>
                      <SelectItem value="OTHER">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <Separator />

            {/* Shipping Address */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium">Shipping Address</h3>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="sameAsBilling"
                    checked={formData.sameAsBilling}
                    onCheckedChange={handleSameAsBillingChange}
                  />
                  <Label htmlFor="sameAsBilling">Same as billing address</Label>
                </div>
              </div>
              {!formData.sameAsBilling && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="shippingStreet">Street Address</Label>
                    <Input
                      id="shippingStreet"
                      value={formData.shippingStreet}
                      onChange={(e) => handleInputChange('shippingStreet', e.target.value)}
                      placeholder="Enter street address"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="shippingCity">City</Label>
                      <Input
                        id="shippingCity"
                        value={formData.shippingCity}
                        onChange={(e) => handleInputChange('shippingCity', e.target.value)}
                        placeholder="Enter city"
                      />
                    </div>
                    <div>
                      <Label htmlFor="shippingState">State/Province</Label>
                      <Input
                        id="shippingState"
                        value={formData.shippingState}
                        onChange={(e) => handleInputChange('shippingState', e.target.value)}
                        placeholder="Enter state"
                      />
                    </div>
                    <div>
                      <Label htmlFor="shippingZip">ZIP/Postal Code</Label>
                      <Input
                        id="shippingZip"
                        value={formData.shippingZip}
                        onChange={(e) => handleInputChange('shippingZip', e.target.value)}
                        placeholder="Enter ZIP code"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="shippingCountry">Country</Label>
                    <Select value={formData.shippingCountry} onValueChange={(value) => handleInputChange('shippingCountry', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select country" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USA">United States</SelectItem>
                        <SelectItem value="CAN">Canada</SelectItem>
                        <SelectItem value="GBR">United Kingdom</SelectItem>
                        <SelectItem value="DEU">Germany</SelectItem>
                        <SelectItem value="FRA">France</SelectItem>
                        <SelectItem value="AUS">Australia</SelectItem>
                        <SelectItem value="OTHER">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Business Terms */}
        <Card>
          <CardHeader>
            <CardTitle>Business Terms</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="paymentTerms">Payment Terms</Label>
                <Select value={formData.paymentTerms} onValueChange={(value) => handleInputChange('paymentTerms', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment terms" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="immediate">Due Immediately</SelectItem>
                    <SelectItem value="15">Net 15 Days</SelectItem>
                    <SelectItem value="30">Net 30 Days</SelectItem>
                    <SelectItem value="45">Net 45 Days</SelectItem>
                    <SelectItem value="60">Net 60 Days</SelectItem>
                    <SelectItem value="90">Net 90 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={formData.currency} onValueChange={(value) => handleInputChange('currency', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD - US Dollar</SelectItem>
                    <SelectItem value="EUR">EUR - Euro</SelectItem>
                    <SelectItem value="GBP">GBP - British Pound</SelectItem>
                    <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                    <SelectItem value="AUD">AUD - Australian Dollar</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="creditLimit">Credit Limit</Label>
                <Input
                  id="creditLimit"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.creditLimit}
                  onChange={(e) => handleInputChange('creditLimit', e.target.value)}
                  placeholder="0.00"
                />
              </div>
              <div>
                <Label htmlFor="discountPercent">Discount Percentage</Label>
                <Input
                  id="discountPercent"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={formData.discountPercent}
                  onChange={(e) => handleInputChange('discountPercent', e.target.value)}
                  placeholder="0.00"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Banking Information */}
        <Card>
          <CardHeader>
            <CardTitle>Banking Information (Optional)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="bankName">Bank Name</Label>
                <Input
                  id="bankName"
                  value={formData.bankName}
                  onChange={(e) => handleInputChange('bankName', e.target.value)}
                  placeholder="Enter bank name"
                />
              </div>
              <div>
                <Label htmlFor="accountNumber">Account Number</Label>
                <Input
                  id="accountNumber"
                  value={formData.accountNumber}
                  onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                  placeholder="Enter account number"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="routingNumber">Routing Number</Label>
                <Input
                  id="routingNumber"
                  value={formData.routingNumber}
                  onChange={(e) => handleInputChange('routingNumber', e.target.value)}
                  placeholder="Enter routing number"
                />
              </div>
              <div>
                <Label htmlFor="swiftCode">SWIFT Code</Label>
                <Input
                  id="swiftCode"
                  value={formData.swiftCode}
                  onChange={(e) => handleInputChange('swiftCode', e.target.value)}
                  placeholder="Enter SWIFT code"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="status">Status</Label>
                <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="blocked">Blocked</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="preferredPaymentMethod">Preferred Payment Method</Label>
                <Select value={formData.preferredPaymentMethod} onValueChange={(value) => handleInputChange('preferredPaymentMethod', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="check">Check</SelectItem>
                    <SelectItem value="ach">ACH Transfer</SelectItem>
                    <SelectItem value="wire">Wire Transfer</SelectItem>
                    <SelectItem value="credit_card">Credit Card</SelectItem>
                    <SelectItem value="cash">Cash</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="taxExempt"
                  checked={formData.taxExempt}
                  onCheckedChange={(checked) => handleInputChange('taxExempt', checked)}
                />
                <Label htmlFor="taxExempt">Tax Exempt</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="send1099"
                  checked={formData.send1099}
                  onCheckedChange={(checked) => handleInputChange('send1099', checked)}
                />
                <Label htmlFor="send1099">Send 1099 Forms</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional Information */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="notes">Public Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                placeholder="Enter any public notes about this vendor"
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="internalNotes">Internal Notes</Label>
              <Textarea
                id="internalNotes"
                value={formData.internalNotes}
                onChange={(e) => handleInputChange('internalNotes', e.target.value)}
                placeholder="Enter internal notes (not visible to vendor)"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">
            {vendor ? 'Update Vendor' : 'Create Vendor'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default VendorForm;