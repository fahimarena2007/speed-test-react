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

interface BillFormProps {
  bill?: any;
  onSave: (bill: any) => void;
  onCancel: () => void;
}

const BillForm: React.FC<BillFormProps> = ({ bill, onSave, onCancel }) => {
  // Mock vendors data - in real app this would come from props or API
  const vendors = [
    { id: 1, name: 'TechSupply Solutions', paymentTerms: '30', currency: 'USD' },
    { id: 2, name: 'Green Office Supplies', paymentTerms: '15', currency: 'USD' },
    { id: 3, name: 'ProConsult LLC', paymentTerms: '30', currency: 'USD' }
  ];

  const purchaseOrders = [
    { id: 1, poNumber: 'PO-001', vendorId: 1, total: 15750, status: 'approved' },
    { id: 2, poNumber: 'PO-002', vendorId: 1, total: 8500, status: 'approved' },
    { id: 3, poNumber: 'PO-003', vendorId: 2, total: 2850, status: 'approved' }
  ];

  const [formData, setFormData] = useState({
    vendorId: bill?.vendorId ? bill.vendorId.toString() : '',
    billNumber: bill?.billNumber || '',
    vendorBillNumber: bill?.vendorBillNumber || '',
    poId: bill?.poId || 'none',
    date: bill?.date || new Date().toISOString().split('T')[0],
    dueDate: bill?.dueDate || '',
    currency: bill?.currency || 'USD',
    status: bill?.status || 'received',
    subject: bill?.subject || '',
    notes: bill?.notes || '',
    terms: bill?.terms || '',
    subtotal: bill?.subtotal || 0,
    taxRate: bill?.taxRate || 0,
    taxAmount: bill?.taxAmount || 0,
    discount: bill?.discount || 0,
    total: bill?.total || 0,
    amountPaid: bill?.amountPaid || 0,
    amountDue: bill?.amountDue || 0
  });

  const [lineItems, setLineItems] = useState(bill?.lineItems || [
    { id: 1, description: '', quantity: 1, unitCost: 0, amount: 0 }
  ]);

  const calculateDueDate = (billDate: string, paymentTerms: string) => {
    const date = new Date(billDate);
    const terms = parseInt(paymentTerms);
    date.setDate(date.getDate() + terms);
    return date.toISOString().split('T')[0];
  };

  const handleVendorChange = (vendorId: string) => {
    const vendor = vendors.find(v => v.id === parseInt(vendorId));
    if (vendor) {
      const dueDate = calculateDueDate(formData.date, vendor.paymentTerms);
      setFormData(prev => ({
        ...prev,
        vendorId,
        currency: vendor.currency,
        dueDate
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
      amount: 0 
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
    const total = subtotal + taxAmount - formData.discount;
    const amountDue = total - formData.amountPaid;
    
    setFormData(prev => ({
      ...prev,
      subtotal,
      taxAmount,
      total,
      amountDue
    }));
  }, [lineItems, formData.taxRate, formData.discount, formData.amountPaid]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.vendorId) {
      toast.error('Please select a vendor');
      return;
    }

    if (!formData.billNumber) {
      toast.error('Please enter a bill number');
      return;
    }

    if (lineItems.some(item => !item.description || item.quantity <= 0 || item.unitCost <= 0)) {
      toast.error('Please fill in all line item details');
      return;
    }

    const billData = {
      id: bill?.id || Date.now(),
      ...formData,
      poId: formData.poId === 'none' ? '' : formData.poId,
      lineItems,
      createdAt: bill?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSave(billData);
    toast.success(bill ? 'Bill updated successfully' : 'Bill created successfully');
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: formData.currency || 'USD'
    }).format(amount);
  };

  const getVendorPOs = () => {
    return purchaseOrders.filter(po => po.vendorId === parseInt(formData.vendorId));
  };

  const loadPOData = (poId: string) => {
    const po = purchaseOrders.find(p => p.id === parseInt(poId));
    if (po) {
      // In a real app, this would load PO line items
      toast.success('Purchase order data loaded');
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-5xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Bills
        </Button>
        <h1>{bill ? 'Edit Bill' : 'Create New Bill'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Bill Header */}
        <Card>
          <CardHeader>
            <CardTitle>Bill Information</CardTitle>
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
                <Label htmlFor="po">Purchase Order (Optional)</Label>
                <Select value={formData.poId} onValueChange={(value) => {
                  setFormData(prev => ({ ...prev, poId: value }));
                  if (value && value !== 'none') loadPOData(value);
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a PO" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No PO</SelectItem>
                    {getVendorPOs().map(po => (
                      <SelectItem key={po.id} value={po.id.toString()}>
                        {po.poNumber} - {formatCurrency(po.total)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="billNumber">Bill Number *</Label>
                <Input
                  id="billNumber"
                  value={formData.billNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, billNumber: e.target.value }))}
                  placeholder="Enter bill number"
                  required
                />
              </div>
              <div>
                <Label htmlFor="vendorBillNumber">Vendor Bill Number</Label>
                <Input
                  id="vendorBillNumber"
                  value={formData.vendorBillNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, vendorBillNumber: e.target.value }))}
                  placeholder="Enter vendor's bill number"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="date">Bill Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => {
                    const newDate = e.target.value;
                    const vendor = vendors.find(v => v.id === parseInt(formData.vendorId));
                    const dueDate = vendor ? calculateDueDate(newDate, vendor.paymentTerms) : '';
                    setFormData(prev => ({ ...prev, date: newDate, dueDate }));
                  }}
                />
              </div>
              <div>
                <Label htmlFor="dueDate">Due Date</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={formData.currency} onValueChange={(value) => setFormData(prev => ({ ...prev, currency: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD</SelectItem>
                    <SelectItem value="EUR">EUR</SelectItem>
                    <SelectItem value="GBP">GBP</SelectItem>
                    <SelectItem value="CAD">CAD</SelectItem>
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
                    <SelectItem value="received">Received</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="overdue">Overdue</SelectItem>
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
                placeholder="Enter bill subject"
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
                    <TableHead className="w-[40%]">Description</TableHead>
                    <TableHead className="w-[15%]">Quantity</TableHead>
                    <TableHead className="w-[15%]">Unit Cost</TableHead>
                    <TableHead className="w-[15%]">Amount</TableHead>
                    <TableHead className="w-[10%]">Actions</TableHead>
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

        {/* Bill Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Bill Summary</CardTitle>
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
                  <Label htmlFor="amountPaid">Amount Paid</Label>
                  <Input
                    id="amountPaid"
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.amountPaid}
                    onChange={(e) => setFormData(prev => ({ ...prev, amountPaid: parseFloat(e.target.value) || 0 }))}
                  />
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
                  <span>Discount:</span>
                  <span>-{formatCurrency(formData.discount)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>{formatCurrency(formData.total)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Amount Paid:</span>
                  <span className="text-green-600">-{formatCurrency(formData.amountPaid)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Amount Due:</span>
                  <span className={formData.amountDue > 0 ? 'text-orange-600' : 'text-green-600'}>
                    {formatCurrency(formData.amountDue)}
                  </span>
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
                placeholder="Enter any notes for this bill"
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
            {bill ? 'Update Bill' : 'Create Bill'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default BillForm;