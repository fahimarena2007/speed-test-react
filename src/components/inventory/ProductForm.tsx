import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ArrowLeft, Package, DollarSign, MapPin, Truck, BarChart3, Settings } from 'lucide-react';
import { toast } from 'sonner'

interface ProductFormProps {
  product?: any;
  onSave: (product: any) => void;
  onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ product, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    // Basic Information
    sku: product?.sku || '',
    name: product?.name || '',
    description: product?.description || '',
    category: product?.category || '',
    brand: product?.brand || '',
    barcode: product?.barcode || '',
    type: product?.type || 'inventory',
    status: product?.status || 'active',
    
    // Inventory Details
    quantityOnHand: product?.quantityOnHand || 0,
    quantityReserved: product?.quantityReserved || 0,
    reorderPoint: product?.reorderPoint || 0,
    reorderQuantity: product?.reorderQuantity || 0,
    minStockLevel: product?.minStockLevel || 0,
    maxStockLevel: product?.maxStockLevel || 0,
    
    // Pricing
    costPrice: product?.costPrice || 0,
    sellingPrice: product?.sellingPrice || 0,
    msrp: product?.msrp || 0,
    
    // Location and Tracking
    location: product?.location || '',
    trackInventory: product?.trackInventory ?? true,
    sellWithoutStock: product?.sellWithoutStock ?? false,
    
    // Supplier Information
    preferredVendor: product?.preferredVendor || '',
    vendorSku: product?.vendorSku || '',
    
    // Physical Attributes
    weight: product?.weight || 0,
    dimensions: product?.dimensions || '',
    
    // Additional Information
    notes: product?.notes || '',
    taxable: product?.taxable ?? true,
    
    // Custom Fields
    customField1: product?.customField1 || '',
    customField2: product?.customField2 || '',
    customField3: product?.customField3 || ''
  });

  const [activeTab, setActiveTab] = useState('basic');

  const categories = [
    'Electronics',
    'Furniture',
    'Stationery',
    'Services',
    'Software',
    'Hardware',
    'Office Supplies',
    'Equipment',
    'Consumables',
    'Raw Materials',
    'Finished Goods',
    'Other'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.sku.trim()) {
      toast.error('SKU is required');
      return;
    }

    if (!formData.name.trim()) {
      toast.error('Product name is required');
      return;
    }

    if (!formData.category) {
      toast.error('Please select a category');
      return;
    }

    if (formData.sellingPrice <= 0) {
      toast.error('Selling price must be greater than 0');
      return;
    }

    if (formData.trackInventory && formData.reorderPoint < 0) {
      toast.error('Reorder point cannot be negative');
      return;
    }

    // Calculate derived fields
    const quantityAvailable = Math.max(0, formData.quantityOnHand - formData.quantityReserved);
    const totalValue = formData.quantityOnHand * formData.costPrice;
    const margin = formData.costPrice > 0 ? ((formData.sellingPrice - formData.costPrice) / formData.sellingPrice) * 100 : 100;

    const productData = {
      id: product?.id || Date.now(),
      ...formData,
      quantityAvailable,
      totalValue,
      averageCost: formData.costPrice,
      margin,
      createdAt: product?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastSold: product?.lastSold || null,
      lastReceived: product?.lastReceived || null
    };

    onSave(productData);
    toast.success(product ? 'Product updated successfully' : 'Product created successfully');
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateSKU = () => {
    const prefix = formData.category ? formData.category.slice(0, 3).toUpperCase() : 'PRD';
    const timestamp = Date.now().toString().slice(-6);
    const generatedSKU = `${prefix}-${timestamp}`;
    setFormData(prev => ({ ...prev, sku: generatedSKU }));
    toast.success('SKU generated successfully');
  };

  const calculateMargin = () => {
    if (formData.costPrice > 0 && formData.sellingPrice > 0) {
      return ((formData.sellingPrice - formData.costPrice) / formData.sellingPrice * 100).toFixed(2);
    }
    return '0.00';
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Products
        </Button>
        <h1>{product ? 'Edit Product' : 'New Product'}</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="basic" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              Basic
            </TabsTrigger>
            <TabsTrigger value="inventory" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Inventory
            </TabsTrigger>
            <TabsTrigger value="pricing" className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Pricing
            </TabsTrigger>
            <TabsTrigger value="location" className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Location
            </TabsTrigger>
            <TabsTrigger value="supplier" className="flex items-center gap-2">
              <Truck className="w-4 h-4" />
              Supplier
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Basic Information Tab */}
          <TabsContent value="basic">
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="sku">SKU *</Label>
                    <div className="flex gap-2">
                      <Input
                        id="sku"
                        value={formData.sku}
                        onChange={(e) => handleInputChange('sku', e.target.value)}
                        placeholder="Enter product SKU"
                        required
                      />
                      <Button type="button" variant="outline" onClick={generateSKU}>
                        Generate
                      </Button>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="name">Product Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter product name"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Enter product description"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(category => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="brand">Brand</Label>
                    <Input
                      id="brand"
                      value={formData.brand}
                      onChange={(e) => handleInputChange('brand', e.target.value)}
                      placeholder="Enter brand name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="barcode">Barcode</Label>
                    <Input
                      id="barcode"
                      value={formData.barcode}
                      onChange={(e) => handleInputChange('barcode', e.target.value)}
                      placeholder="Enter barcode"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="type">Product Type</Label>
                    <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="inventory">Inventory</SelectItem>
                        <SelectItem value="service">Service</SelectItem>
                        <SelectItem value="non_inventory">Non-Inventory</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                        <SelectItem value="discontinued">Discontinued</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Inventory Tab */}
          <TabsContent value="inventory">
            <Card>
              <CardHeader>
                <CardTitle>Inventory Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {formData.type === 'inventory' && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="quantityOnHand">Quantity on Hand</Label>
                        <Input
                          id="quantityOnHand"
                          type="number"
                          min="0"
                          value={formData.quantityOnHand}
                          onChange={(e) => handleInputChange('quantityOnHand', parseInt(e.target.value) || 0)}
                          placeholder="0"
                        />
                      </div>
                      <div>
                        <Label htmlFor="quantityReserved">Quantity Reserved</Label>
                        <Input
                          id="quantityReserved"
                          type="number"
                          min="0"
                          value={formData.quantityReserved}
                          onChange={(e) => handleInputChange('quantityReserved', parseInt(e.target.value) || 0)}
                          placeholder="0"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="reorderPoint">Reorder Point</Label>
                        <Input
                          id="reorderPoint"
                          type="number"
                          min="0"
                          value={formData.reorderPoint}
                          onChange={(e) => handleInputChange('reorderPoint', parseInt(e.target.value) || 0)}
                          placeholder="0"
                        />
                      </div>
                      <div>
                        <Label htmlFor="reorderQuantity">Reorder Quantity</Label>
                        <Input
                          id="reorderQuantity"
                          type="number"
                          min="0"
                          value={formData.reorderQuantity}
                          onChange={(e) => handleInputChange('reorderQuantity', parseInt(e.target.value) || 0)}
                          placeholder="0"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="minStockLevel">Minimum Stock Level</Label>
                        <Input
                          id="minStockLevel"
                          type="number"
                          min="0"
                          value={formData.minStockLevel}
                          onChange={(e) => handleInputChange('minStockLevel', parseInt(e.target.value) || 0)}
                          placeholder="0"
                        />
                      </div>
                      <div>
                        <Label htmlFor="maxStockLevel">Maximum Stock Level</Label>
                        <Input
                          id="maxStockLevel"
                          type="number"
                          min="0"
                          value={formData.maxStockLevel}
                          onChange={(e) => handleInputChange('maxStockLevel', parseInt(e.target.value) || 0)}
                          placeholder="0"
                        />
                      </div>
                    </div>

                    {/* Calculated Fields Display */}
                    <div className="mt-6 p-4 bg-muted rounded-lg">
                      <h4 className="font-medium mb-2">Calculated Values</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Available Quantity:</span>
                          <span className="ml-2 font-medium">
                            {Math.max(0, formData.quantityOnHand - formData.quantityReserved)}
                          </span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Total Value:</span>
                          <span className="ml-2 font-medium">
                            ${(formData.quantityOnHand * formData.costPrice).toFixed(2)}
                          </span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Stock Status:</span>
                          <span className="ml-2 font-medium">
                            {formData.quantityOnHand <= formData.reorderPoint ? 'Below Reorder Point' : 'Adequate Stock'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </>
                )}
                
                {formData.type !== 'inventory' && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Inventory tracking is not applicable for {formData.type} products.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Pricing Tab */}
          <TabsContent value="pricing">
            <Card>
              <CardHeader>
                <CardTitle>Pricing Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="costPrice">Cost Price</Label>
                    <Input
                      id="costPrice"
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.costPrice}
                      onChange={(e) => handleInputChange('costPrice', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <Label htmlFor="sellingPrice">Selling Price *</Label>
                    <Input
                      id="sellingPrice"
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.sellingPrice}
                      onChange={(e) => handleInputChange('sellingPrice', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="msrp">MSRP</Label>
                    <Input
                      id="msrp"
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.msrp}
                      onChange={(e) => handleInputChange('msrp', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                  </div>
                </div>

                {/* Pricing Summary */}
                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Pricing Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Margin:</span>
                      <span className="ml-2 font-medium">{calculateMargin()}%</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Markup:</span>
                      <span className="ml-2 font-medium">
                        {formData.costPrice > 0 ? (((formData.sellingPrice - formData.costPrice) / formData.costPrice) * 100).toFixed(2) : '0.00'}%
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Profit per Unit:</span>
                      <span className="ml-2 font-medium">
                        ${(formData.sellingPrice - formData.costPrice).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="taxable"
                    checked={formData.taxable}
                    onCheckedChange={(checked) => handleInputChange('taxable', checked)}
                  />
                  <Label htmlFor="taxable">This product is taxable</Label>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Location Tab */}
          <TabsContent value="location">
            <Card>
              <CardHeader>
                <CardTitle>Location & Physical Attributes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="location">Storage Location</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    placeholder="e.g., Warehouse A-1-B, Shelf 3"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.weight}
                      onChange={(e) => handleInputChange('weight', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <Label htmlFor="dimensions">Dimensions</Label>
                    <Input
                      id="dimensions"
                      value={formData.dimensions}
                      onChange={(e) => handleInputChange('dimensions', e.target.value)}
                      placeholder="e.g., 30x20x10 cm"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Supplier Tab */}
          <TabsContent value="supplier">
            <Card>
              <CardHeader>
                <CardTitle>Supplier Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="preferredVendor">Preferred Vendor</Label>
                    <Input
                      id="preferredVendor"
                      value={formData.preferredVendor}
                      onChange={(e) => handleInputChange('preferredVendor', e.target.value)}
                      placeholder="Enter vendor name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="vendorSku">Vendor SKU</Label>
                    <Input
                      id="vendorSku"
                      value={formData.vendorSku}
                      onChange={(e) => handleInputChange('vendorSku', e.target.value)}
                      placeholder="Enter vendor's product code"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Product Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="trackInventory"
                      checked={formData.trackInventory}
                      onCheckedChange={(checked) => handleInputChange('trackInventory', checked)}
                    />
                    <Label htmlFor="trackInventory">Track inventory for this product</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="sellWithoutStock"
                      checked={formData.sellWithoutStock}
                      onCheckedChange={(checked) => handleInputChange('sellWithoutStock', checked)}
                    />
                    <Label htmlFor="sellWithoutStock">Allow selling when out of stock</Label>
                  </div>
                </div>

                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    placeholder="Additional notes or instructions for this product"
                    rows={3}
                  />
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Custom Fields</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="customField1">Custom Field 1</Label>
                      <Input
                        id="customField1"
                        value={formData.customField1}
                        onChange={(e) => handleInputChange('customField1', e.target.value)}
                        placeholder="Custom field value"
                      />
                    </div>
                    <div>
                      <Label htmlFor="customField2">Custom Field 2</Label>
                      <Input
                        id="customField2"
                        value={formData.customField2}
                        onChange={(e) => handleInputChange('customField2', e.target.value)}
                        placeholder="Custom field value"
                      />
                    </div>
                    <div>
                      <Label htmlFor="customField3">Custom Field 3</Label>
                      <Input
                        id="customField3"
                        value={formData.customField3}
                        onChange={(e) => handleInputChange('customField3', e.target.value)}
                        placeholder="Custom field value"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4 mt-6">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">
            {product ? 'Update Product' : 'Create Product'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;