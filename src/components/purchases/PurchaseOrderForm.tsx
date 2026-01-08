import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ArrowLeft, Plus, Trash2, Calendar } from 'lucide-react';
import { toast } from 'sonner'

interface PurchaseOrderFormProps {
  purchaseOrder?: any;
  onSave: (purchaseOrder: any) => void;
  onCancel: () => void;
}

const PurchaseOrderForm: React.FC<PurchaseOrderFormProps> = ({ purchaseOrder, onSave, onCancel }) => {
  // Mock vendors data - in real app this would come from props or API
  const vendors = [
    { id: 1, name: 'TechSupply Solutions', paymentTerms: '30', currency: 'USD' },
    { id: 2, name: 'Green Office Supplies', paymentTerms: '15', currency: 'USD' },
    { id: 3, name: 'ProConsult LLC', paymentTerms: '30', currency: 'USD' },
    { id: 4, name: 'BuildCorp Materials', paymentTerms: '45', currency: 'USD' }
  ];

  const [formData, setFormData] = useState({
    vendorId: purchaseOrder?.vendorId ? purchaseOrder.vendorId.toString() : '',
    poNumber: purchaseOrder?.poNumber || `PO-${String(Date.now()).slice(-6)}`,
    date: purchaseOrder?.date || new Date().toISOString().split('T')[0],
    expectedDeliveryDate: purchaseOrder?.expectedDeliveryDate || '',
    currency: purchaseOrder?.currency || 'USD',
    status: purchaseOrder?.status || 'draft',
    priority: purchaseOrder?.priority || 'medium',
    subject: purchaseOrder?.subject || '',
    notes: purchaseOrder?.notes || '',
    terms: purchaseOrder?.terms || '',
    subtotal: purchaseOrder?.subtotal || 0,
    taxRate: purchaseOrder?.taxRate || 0,
    taxAmount: purchaseOrder?.taxAmount || 0,
    shippingCost: purchaseOrder?.shippingCost || 0,
    discount: purchaseOrder?.discount || 0,
    total: purchaseOrder?.total || 0,
    // Shipping Information
    shipToAddress: purchaseOrder?.shipToAddress || '',
    shipToContact: purchaseOrder?.shipToContact || '',
    shipToPhone: purchaseOrder?.shipToPhone || '',
    // Payment Terms
    paymentTerms: purchaseOrder?.paymentTerms || '30',
    // Delivery Instructions
    deliveryInstructions: purchaseOrder?.deliveryInstructions || ''
  });

  const [lineItems, setLineItems] = useState(purchaseOrder?.lineItems || [
    { id: 1, description: '', quantity: 1, unitCost: 0, amount: 0, expectedDelivery: '' }
  ]);

  const calculateExpectedDelivery = (poDate: string, days: number = 7) => {
    const date = new Date(poDate);
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
  };

  const handleVendorChange = (vendorId: string) => {
    const vendor = vendors.find(v => v.id === parseInt(vendorId));
    if (vendor) {
      const expectedDelivery = calculateExpectedDelivery(formData.date, 7);
      setFormData(prev => ({
        ...prev,
        vendorId,
        currency: vendor.currency,
        paymentTerms: vendor.paymentTerms,
        expectedDeliveryDate: expectedDelivery
      }));
    }
  };

  const handleLineItemChange = (index: number, field: string, value: any) => {
    const newLineItems = [...lineItems];
    newLineItems[index] = { ...newLineItems[index], [field]: value };
    
    if (field === 'quantity' || field === 'unitCost') {
      newLineItems[index].amount = newLineItems[index].quantity * newLineItems[index].unitCost;
    }
    
    setLineItems(newLineItems);
  };

  const addLineItem = () => {
    setLineItems([...lineItems, { 
      id: Date.now(), 
      description: '', 
      quantity: 1, 
      unitCost: 0, 
      amount: 0,
      expectedDelivery: formData.expectedDeliveryDate
    }]);
  };

  const removeLineItem = (index: number) => {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter((_, i) => i !== index));
    }
  };

  useEffect(() => {
    const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
    const taxAmount = (subtotal * formData.taxRate) / 100;
    const total = subtotal + taxAmount + formData.shippingCost - formData.discount;
    
    setFormData(prev => ({
      ...prev,
      subtotal,
      taxAmount,
      total
    }));
  }, [lineItems, formData.taxRate, formData.shippingCost, formData.discount]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.vendorId) {
      toast.error('Please select a vendor');
      return;
    }

    if (!formData.poNumber) {
      toast.error('Please enter a PO number');
      return;
    }

    if (lineItems.some(item => !item.description || item.quantity <= 0 || item.unitCost <= 0)) {
      toast.error('Please fill in all line item details');
      return;
    }

    const poData = {
      id: purchaseOrder?.id || Date.now(),
      ...formData,
      lineItems,
      createdAt: purchaseOrder?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSave(poData);
    toast.success(purchaseOrder ? 'Purchase Order updated successfully' : 'Purchase Order created successfully');
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: formData.currency || 'USD'
    }).format(amount);
  };

  return (
    <div className="container mx-auto p-6 max-w-5xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Purchase Orders
        </Button>
        <h1>{purchaseOrder ? 'Edit Purchase Order' : 'Create New Purchase Order'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* PO Header */}
        <Card>
          <CardHeader>
            <CardTitle>Purchase Order Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="vendor">Vendor *</Label>
                <Select value={formData.vendorId} onValueChange={handleVendorChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a vendor" />
                  </SelectTrigger>
                  <SelectContent>
                    {vendors.map(vendor => (
                      <SelectItem key={vendor.id} value={vendor.id.toString()}>
                        {vendor.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="poNumber">PO Number *</Label>
                <Input
                  id="poNumber"
                  value={formData.poNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, poNumber: e.target.value }))}
                  placeholder="Enter PO number"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="date">PO Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => {
                    const newDate = e.target.value;
                    const expectedDelivery = calculateExpectedDelivery(newDate, 7);
                    setFormData(prev => ({ ...prev, date: newDate, expectedDeliveryDate: expectedDelivery }));
                  }}
                />
              </div>
              <div>
                <Label htmlFor="expectedDeliveryDate">Expected Delivery</Label>
                <Input
                  id="expectedDeliveryDate"
                  type="date"
                  value={formData.expectedDeliveryDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, expectedDeliveryDate: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="priority">Priority</Label>
                <Select value={formData.priority} onValueChange={(value) => setFormData(prev => ({ ...prev, priority: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData(prev => ({ ...prev, status: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="sent">Sent</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="received">Received</SelectItem>
                    <SelectItem value="partially_received">Partially Received</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                value={formData.subject}
                onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                placeholder="Enter PO subject"
              />
            </div>
          </CardContent>
        </Card>

        {/* Shipping Information */}
        <Card>
          <CardHeader>
            <CardTitle>Shipping Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="shipToAddress">Ship To Address</Label>
              <Textarea
                id="shipToAddress"
                value={formData.shipToAddress}
                onChange={(e) => setFormData(prev => ({ ...prev, shipToAddress: e.target.value }))}
                placeholder="Enter shipping address"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="shipToContact">Ship To Contact</Label>
                <Input
                  id="shipToContact"
                  value={formData.shipToContact}
                  onChange={(e) => setFormData(prev => ({ ...prev, shipToContact: e.target.value }))}
                  placeholder="Enter contact name"
                />
              </div>
              <div>
                <Label htmlFor="shipToPhone">Contact Phone</Label>
                <Input
                  id="shipToPhone"
                  type="tel"
                  value={formData.shipToPhone}
                  onChange={(e) => setFormData(prev => ({ ...prev, shipToPhone: e.target.value }))}
                  placeholder="Enter phone number"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="deliveryInstructions">Delivery Instructions</Label>
              <Textarea
                id="deliveryInstructions"
                value={formData.deliveryInstructions}
                onChange={(e) => setFormData(prev => ({ ...prev, deliveryInstructions: e.target.value }))}
                placeholder="Enter special delivery instructions"
                rows={2}
              />
            </div>
          </CardContent>
        </Card>

        {/* Line Items */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Line Items</CardTitle>
              <Button type="button" variant="outline" onClick={addLineItem}>
                <Plus className="w-4 h-4 mr-2" />
                Add Item
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[35%]">Description</TableHead>
                    <TableHead className="w-[12%]">Quantity</TableHead>
                    <TableHead className="w-[12%]">Unit Cost</TableHead>
                    <TableHead className="w-[12%]">Amount</TableHead>
                    <TableHead className="w-[15%]">Expected Delivery</TableHead>
                    <TableHead className="w-[8%]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lineItems.map((item, index) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <Input
                          value={item.description}
                          onChange={(e) => handleLineItemChange(index, 'description', e.target.value)}
                          placeholder="Enter item description"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min="0"
                          step="0.01"
                          value={item.quantity}
                          onChange={(e) => handleLineItemChange(index, 'quantity', parseFloat(e.target.value) || 0)}
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min="0"
                          step="0.01"
                          value={item.unitCost}
                          onChange={(e) => handleLineItemChange(index, 'unitCost', parseFloat(e.target.value) || 0)}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="text-right font-medium">
                          {formatCurrency(item.amount)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Input
                          type="date"
                          value={item.expectedDelivery}
                          onChange={(e) => handleLineItemChange(index, 'expectedDelivery', e.target.value)}
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeLineItem(index)}
                          disabled={lineItems.length === 1}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* PO Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Purchase Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="taxRate">Tax Rate (%)</Label>
                  <Input
                    id="taxRate"
                    type="number"
                    min="0"
                    max="100"
                    step="0.01"
                    value={formData.taxRate}
                    onChange={(e) => setFormData(prev => ({ ...prev, taxRate: parseFloat(e.target.value) || 0 }))}
                  />
                </div>
                <div>
                  <Label htmlFor="shippingCost">Shipping Cost</Label>
                  <Input
                    id="shippingCost"
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.shippingCost}
                    onChange={(e) => setFormData(prev => ({ ...prev, shippingCost: parseFloat(e.target.value) || 0 }))}
                  />
                </div>
                <div>
                  <Label htmlFor="discount">Discount Amount</Label>
                  <Input
                    id="discount"
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.discount}
                    onChange={(e) => setFormData(prev => ({ ...prev, discount: parseFloat(e.target.value) || 0 }))}
                  />
                </div>
                <div>
                  <Label htmlFor="paymentTerms">Payment Terms</Label>
                  <Select value={formData.paymentTerms} onValueChange={(value) => setFormData(prev => ({ ...prev, paymentTerms: value }))}>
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
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{formatCurrency(formData.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax ({formData.taxRate}%):</span>
                  <span>{formatCurrency(formData.taxAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span>{formatCurrency(formData.shippingCost)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Discount:</span>
                  <span>-{formatCurrency(formData.discount)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>{formatCurrency(formData.total)}</span>
                </div>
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
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Enter any notes for this purchase order"
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="terms">Terms & Conditions</Label>
              <Textarea
                id="terms"
                value={formData.terms}
                onChange={(e) => setFormData(prev => ({ ...prev, terms: e.target.value }))}
                placeholder="Enter terms and conditions"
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
            {purchaseOrder ? 'Update Purchase Order' : 'Create Purchase Order'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PurchaseOrderForm;