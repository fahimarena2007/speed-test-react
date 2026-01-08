import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Separator } from '../ui/separator';
import { ArrowLeft, Package, Plus, Trash2, Search, TrendingUp, TrendingDown } from 'lucide-react';
import { toast } from 'sonner'
import { ADJUSTMENT_TYPES, LOCATIONS, AVAILABLE_PRODUCTS } from './constants';
import { formatCurrency, generateAdjustmentNumber } from './utils';

interface StockAdjustmentFormProps {
  adjustment?: any;
  onSave: (adjustment: any) => void;
  onCancel: () => void;
}

const StockAdjustmentForm: React.FC<StockAdjustmentFormProps> = ({ adjustment, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    adjustmentNumber: adjustment?.adjustmentNumber || generateAdjustmentNumber(),
    date: adjustment?.date || new Date().toISOString().split('T')[0],
    type: adjustment?.type || 'count_adjustment',
    reason: adjustment?.reason || '',
    status: adjustment?.status || 'draft',
    location: adjustment?.location || '',
    notes: adjustment?.notes || ''
  });

  const [adjustmentItems, setAdjustmentItems] = useState(adjustment?.items || []);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [productSearchTerm, setProductSearchTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.reason.trim()) {
      toast.error('Please provide a reason for the adjustment');
      return;
    }

    if (adjustmentItems.length === 0) {
      toast.error('Please add at least one item to adjust');
      return;
    }

    if (!formData.location) {
      toast.error('Please select a location');
      return;
    }

    const totalItems = adjustmentItems.length;
    const totalQuantityChange = adjustmentItems.reduce((sum: number, item: any) => sum + item.quantityChange, 0);
    const totalValueChange = adjustmentItems.reduce((sum: number, item: any) => sum + item.valueChange, 0);

    const adjustmentData = {
      id: adjustment?.id || Date.now(),
      ...formData,
      totalItems,
      totalQuantityChange,
      totalValueChange,
      items: adjustmentItems,
      createdBy: adjustment?.createdBy || 'Current User',
      createdAt: adjustment?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      approvedBy: adjustment?.approvedBy || null,
      approvedAt: adjustment?.approvedAt || null
    };

    onSave(adjustmentData);
    toast.success(adjustment ? 'Stock adjustment updated successfully' : 'Stock adjustment created successfully');
  };

  const handleAddProduct = () => {
    if (!selectedProduct) {
      toast.error('Please select a product');
      return;
    }

    const product = AVAILABLE_PRODUCTS.find(p => p.id === parseInt(selectedProduct));
    if (!product) {
      toast.error('Product not found');
      return;
    }

    if (adjustmentItems.find((item: any) => item.productId === product.id)) {
      toast.error('Product is already added to this adjustment');
      return;
    }

    const newItem = {
      id: Date.now(),
      productId: product.id,
      productSku: product.sku,
      productName: product.name,
      currentQuantity: product.currentQuantity,
      newQuantity: product.currentQuantity,
      quantityChange: 0,
      unitCost: product.unitCost,
      valueChange: 0,
      reason: ''
    };

    setAdjustmentItems((prev: any[]) => [...prev, newItem]);
    setSelectedProduct('');
    toast.success('Product added to adjustment');
  };

  const handleRemoveItem = (itemId: number) => {
    setAdjustmentItems((prev: any[]) => prev.filter((item: any) => item.id !== itemId));
    toast.success('Item removed from adjustment');
  };

  const handleItemChange = (itemId: number, field: string, value: any) => {
    setAdjustmentItems((prev: any[]) => prev.map((item: any) => {
      if (item.id === itemId) {
        const updatedItem = { ...item, [field]: value };
        
        if (field === 'newQuantity') {
          updatedItem.quantityChange = value - item.currentQuantity;
          updatedItem.valueChange = updatedItem.quantityChange * item.unitCost;
        }
        
        return updatedItem;
      }
      return item;
    }));
  };

  const filteredProducts = AVAILABLE_PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(productSearchTerm.toLowerCase()) ||
    product.sku.toLowerCase().includes(productSearchTerm.toLowerCase())
  );

  const totalQuantityChange = adjustmentItems.reduce((sum: number, item: any) => sum + item.quantityChange, 0);
  const totalValueChange = adjustmentItems.reduce((sum: number, item: any) => sum + item.valueChange, 0);

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Stock Adjustments
        </Button>
        <h1>{adjustment ? 'Edit Stock Adjustment' : 'New Stock Adjustment'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Adjustment Information */}
        <Card>
          <CardHeader>
            <CardTitle>Adjustment Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="adjustmentNumber">Adjustment Number</Label>
                <Input
                  id="adjustmentNumber"
                  value={formData.adjustmentNumber}
                  disabled
                />
              </div>
              <div>
                <Label htmlFor="date">Date *</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                  required
                />
              </div>
              <div>
                <Label htmlFor="type">Adjustment Type *</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select adjustment type" />
                  </SelectTrigger>
                  <SelectContent>
                    {ADJUSTMENT_TYPES.map(type => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="location">Location *</Label>
                <Select value={formData.location} onValueChange={(value) => setFormData(prev => ({ ...prev, location: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    {LOCATIONS.map(location => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="reason">Reason *</Label>
                <Input
                  id="reason"
                  value={formData.reason}
                  onChange={(e) => setFormData(prev => ({ ...prev, reason: e.target.value }))}
                  placeholder="Enter reason for adjustment"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Additional notes about this adjustment"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Add Products */}
        <Card>
          <CardHeader>
            <CardTitle>Add Products</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <Label htmlFor="productSearch">Search Products</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="productSearch"
                    placeholder="Search by product name or SKU..."
                    value={productSearchTerm}
                    onChange={(e) => setProductSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="w-64">
                <Label htmlFor="productSelect">Select Product</Label>
                <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a product" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredProducts.map(product => (
                      <SelectItem key={product.id} value={product.id.toString()}>
                        {product.sku} - {product.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button type="button" onClick={handleAddProduct}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Adjustment Items */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Adjustment Items ({adjustmentItems.length})</CardTitle>
              <div className="text-right">
                <div className="text-sm text-muted-foreground">Total Quantity Change</div>
                <div className={`font-medium flex items-center gap-1 ${totalQuantityChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {totalQuantityChange > 0 ? <TrendingUp className="w-4 h-4" /> : totalQuantityChange < 0 ? <TrendingDown className="w-4 h-4" /> : null}
                  {totalQuantityChange > 0 ? '+' : ''}{totalQuantityChange}
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {adjustmentItems.length > 0 ? (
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
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {adjustmentItems.map((item: any) => (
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
                        <TableCell className="text-right">
                          <Input
                            type="number"
                            value={item.newQuantity}
                            onChange={(e) => handleItemChange(item.id, 'newQuantity', parseInt(e.target.value) || 0)}
                            className="w-20 text-right"
                          />
                        </TableCell>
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
                        <TableCell>
                          <Input
                            value={item.reason}
                            onChange={(e) => handleItemChange(item.id, 'reason', e.target.value)}
                            placeholder="Enter reason"
                            className="w-48"
                          />
                        </TableCell>
                        <TableCell>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveItem(item.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No items added to this adjustment.</p>
                <p className="text-sm">Use the form above to add products to adjust.</p>
              </div>
            )}

            {adjustmentItems.length > 0 && (
              <>
                <Separator className="my-4" />
                <div className="flex justify-between items-center">
                  <div className="text-sm text-muted-foreground">
                    Total Items: {adjustmentItems.length}
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Total Value Change</div>
                    <div className={`font-medium ${totalValueChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {totalValueChange >= 0 ? '+' : ''}{formatCurrency(totalValueChange)}
                    </div>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">
            {adjustment ? 'Update Adjustment' : 'Create Adjustment'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default StockAdjustmentForm;