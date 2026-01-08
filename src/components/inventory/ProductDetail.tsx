import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Separator } from '../ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ArrowLeft, Edit, Download, Copy, Package, DollarSign, MapPin, Truck, BarChart3, Settings, AlertTriangle, TrendingUp, TrendingDown, RefreshCw, Activity } from 'lucide-react';
import { toast } from 'sonner'

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch product details
    const fetchProduct = () => {
      // Mock data - replace with actual API call
      const mockProducts = [
        {
          id: 1,
          sku: 'LAP-001',
          name: 'Business Laptop Pro',
          description: 'High-performance laptop for business professionals with 16GB RAM and 512GB SSD',
          category: 'Electronics',
          brand: 'TechCorp',
          barcode: '123456789012',
          type: 'inventory',
          status: 'active',
          
          quantityOnHand: 25,
          quantityReserved: 5,
          quantityAvailable: 20,
          reorderPoint: 10,
          reorderQuantity: 50,
          minStockLevel: 5,
          maxStockLevel: 100,
          
          costPrice: 800,
          sellingPrice: 1200,
          msrp: 1399,
          margin: 33.33,
          
          location: 'Warehouse A-1-B',
          trackInventory: true,
          sellWithoutStock: false,
          
          totalValue: 20000,
          averageCost: 800,
          
          preferredVendor: 'Tech Suppliers Inc',
          vendorSku: 'TS-LAP-001',
          
          weight: 2.5,
          dimensions: '35x25x2 cm',
          notes: 'High-demand item, monitor stock levels closely',
          taxable: true,
          
          createdAt: '2024-01-15T10:00:00Z',
          updatedAt: '2024-03-01T14:30:00Z',
          lastSold: '2024-02-28T16:45:00Z',
          lastReceived: '2024-02-20T09:15:00Z',
          
          // Stock movement history
          stockMovements: [
            {
              id: 1,
              date: '2024-02-20T09:15:00Z',
              type: 'purchase',
              quantity: 20,
              reference: 'PO-2024-001',
              reason: 'Purchase Order Receipt',
              balanceAfter: 25
            },
            {
              id: 2,
              date: '2024-02-15T14:30:00Z',
              type: 'sale',
              quantity: -3,
              reference: 'INV-2024-045',
              reason: 'Customer Sale',
              balanceAfter: 5
            },
            {
              id: 3,
              date: '2024-02-10T11:20:00Z',
              type: 'adjustment',
              quantity: 2,
              reference: 'ADJ-2024-003',
              reason: 'Stock Count Adjustment',
              balanceAfter: 8
            }
          ],
          
          // Sales history
          salesHistory: [
            {
              id: 1,
              date: '2024-02-28T16:45:00Z',
              invoice: 'INV-2024-078',
              customer: 'ABC Corporation',
              quantity: 2,
              unitPrice: 1200,
              totalAmount: 2400
            },
            {
              id: 2,
              date: '2024-02-15T14:30:00Z',
              invoice: 'INV-2024-045',
              customer: 'XYZ Ltd',
              quantity: 3,
              unitPrice: 1150,
              totalAmount: 3450
            }
          ]
        }
      ];
      
      const found = mockProducts.find(p => p.id === parseInt(id || '0'));
      setProduct(found);
      setLoading(false);
    };

    fetchProduct();
  }, [id]);

  const handleEdit = () => {
    navigate(`/products/edit/${id}`);
  };

  const handleDuplicate = () => {
    if (product) {
      toast.success('Product duplicated successfully');
      navigate('/products/new');
    }
  };

  const handleExport = () => {
    if (!product) return;
    
    toast.success('Exporting product details...');
    
    setTimeout(() => {
      const productData = `
PRODUCT DETAILS
===============

Basic Information:
SKU: ${product.sku}
Name: ${product.name}
Description: ${product.description}
Category: ${product.category}
Brand: ${product.brand}
Type: ${product.type.toUpperCase()}
Status: ${product.status.toUpperCase()}
${product.barcode ? `Barcode: ${product.barcode}\n` : ''}

Inventory Details:
Quantity on Hand: ${product.quantityOnHand}
Quantity Reserved: ${product.quantityReserved}
Quantity Available: ${product.quantityAvailable}
Reorder Point: ${product.reorderPoint}
Reorder Quantity: ${product.reorderQuantity}
Min Stock Level: ${product.minStockLevel}
Max Stock Level: ${product.maxStockLevel}
Location: ${product.location}

Pricing Information:
Cost Price: ${formatCurrency(product.costPrice)}
Selling Price: ${formatCurrency(product.sellingPrice)}
MSRP: ${formatCurrency(product.msrp)}
Margin: ${product.margin.toFixed(2)}%
Total Value: ${formatCurrency(product.totalValue)}
Average Cost: ${formatCurrency(product.averageCost)}

Supplier Information:
Preferred Vendor: ${product.preferredVendor}
${product.vendorSku ? `Vendor SKU: ${product.vendorSku}\n` : ''}

Physical Attributes:
Weight: ${product.weight}${product.weight > 0 ? ' kg' : ''}
Dimensions: ${product.dimensions}

Settings:
Track Inventory: ${product.trackInventory ? 'Yes' : 'No'}
Sell Without Stock: ${product.sellWithoutStock ? 'Yes' : 'No'}
Taxable: ${product.taxable ? 'Yes' : 'No'}

${product.notes ? `Notes:
${product.notes}

` : ''}Stock Movement History:
${product.stockMovements.map((movement: any) => `
Date: ${formatDateTime(movement.date)}
Type: ${movement.type.toUpperCase()}
Quantity: ${movement.quantity}
Reference: ${movement.reference}
Reason: ${movement.reason}
Balance After: ${movement.balanceAfter}
`).join('\n')}

Activity:
Created: ${formatDateTime(product.createdAt)}
Last Updated: ${formatDateTime(product.updatedAt)}
Last Sold: ${formatDateTime(product.lastSold)}
Last Received: ${formatDateTime(product.lastReceived)}

Export Date: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
      `.trim();

      const blob = new Blob([productData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Product_Details_${product.sku}_${product.name.replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Product details exported successfully');
    }, 1000);
  };

  const getStatusBadge = (status: string, quantityAvailable: number, reorderPoint: number) => {
    if (quantityAvailable <= 0) {
      return <Badge variant="destructive">Out of Stock</Badge>;
    } else if (quantityAvailable <= reorderPoint) {
      return <Badge className="bg-yellow-100 text-yellow-800">Low Stock</Badge>;
    } else if (status === 'active') {
      return <Badge className="bg-green-100 text-green-800">Active</Badge>;
    } else if (status === 'inactive') {
      return <Badge variant="secondary">Inactive</Badge>;
    } else if (status === 'discontinued') {
      return <Badge variant="outline">Discontinued</Badge>;
    }
    return <Badge variant="secondary">{status}</Badge>;
  };

  const getTypeBadge = (type: string) => {
    const typeConfig = {
      inventory: { label: 'Inventory', variant: 'default' as const, className: 'bg-blue-100 text-blue-800' },
      service: { label: 'Service', variant: 'default' as const, className: 'bg-purple-100 text-purple-800' },
      non_inventory: { label: 'Non-Inventory', variant: 'default' as const, className: 'bg-gray-100 text-gray-800' }
    };
    
    const config = typeConfig[type as keyof typeof typeConfig] || typeConfig.inventory;
    
    return (
      <Badge variant={config.variant} className={config.className}>
        {config.label}
      </Badge>
    );
  };

  const getMovementTypeIcon = (type: string) => {
    switch (type) {
      case 'purchase':
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'sale':
        return <TrendingDown className="w-4 h-4 text-red-600" />;
      case 'adjustment':
        return <RefreshCw className="w-4 h-4 text-blue-600" />;
      default:
        return <Activity className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateString: string | null) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4" />
            <p>Loading product details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Product Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate('/products')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/products')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Products
        </Button>
        
        <div className="flex justify-between items-start">
          <div>
            <h1>{product.name}</h1>
            <p className="text-muted-foreground">
              {product.sku} | {product.brand} | {product.category}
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
            <Button onClick={handleEdit}>
              <Edit className="w-4 h-4 mr-2" />
              Edit Product
            </Button>
          </div>
        </div>
      </div>

      {/* Status Overview */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Product Overview</CardTitle>
            <div className="flex gap-2">
              {getStatusBadge(product.status, product.quantityAvailable, product.reorderPoint)}
              {getTypeBadge(product.type)}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Package className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">{product.name}</div>
                  <div className="text-sm text-muted-foreground">{product.description}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <BarChart3 className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Stock Status</div>
                  <div className="text-sm text-muted-foreground">
                    {product.quantityAvailable} available | {product.quantityReserved} reserved
                  </div>
                  {product.quantityAvailable <= product.reorderPoint && (
                    <div className="flex items-center gap-1 text-sm text-yellow-600">
                      <AlertTriangle className="w-4 h-4" />
                      Below reorder point
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Location</div>
                  <div className="text-sm text-muted-foreground">{product.location || 'Not specified'}</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Selling Price</div>
                  <div className="text-lg font-semibold">{formatCurrency(product.sellingPrice)}</div>
                  <div className="text-sm text-muted-foreground">
                    {product.margin.toFixed(2)}% margin
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Preferred Vendor</div>
                  <div className="text-sm text-muted-foreground">
                    {product.preferredVendor || 'Not specified'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Last Activity</div>
                  <div className="text-sm text-muted-foreground">
                    Updated {formatDate(product.updatedAt)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Information Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <Package className="w-4 h-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="inventory" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Inventory
          </TabsTrigger>
          <TabsTrigger value="pricing" className="flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Pricing
          </TabsTrigger>
          <TabsTrigger value="movements" className="flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Movements
          </TabsTrigger>
          <TabsTrigger value="sales" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Sales
          </TabsTrigger>
          <TabsTrigger value="details" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Details
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">SKU:</span>
                  <span className="font-medium font-mono">{product.sku}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Category:</span>
                  <span className="font-medium">{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Brand:</span>
                  <span className="font-medium">{product.brand}</span>
                </div>
                {product.barcode && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Barcode:</span>
                    <span className="font-medium font-mono">{product.barcode}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="font-medium capitalize">{product.type.replace('_', ' ')}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Current Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <span className="font-medium capitalize">{product.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Track Inventory:</span>
                  <span className="font-medium">{product.trackInventory ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sell Without Stock:</span>
                  <span className="font-medium">{product.sellWithoutStock ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Taxable:</span>
                  <span className="font-medium">{product.taxable ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Sold:</span>
                  <span className="font-medium">{formatDate(product.lastSold)}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {product.notes && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{product.notes}</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Inventory Tab */}
        <TabsContent value="inventory">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Stock Levels</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Quantity on Hand:</span>
                  <span className="font-medium">{product.quantityOnHand}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Quantity Reserved:</span>
                  <span className="font-medium">{product.quantityReserved}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Quantity Available:</span>
                  <span className="font-medium text-green-600">{product.quantityAvailable}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Value:</span>
                  <span className="font-medium">{formatCurrency(product.totalValue)}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Reorder Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reorder Point:</span>
                  <span className="font-medium">{product.reorderPoint}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reorder Quantity:</span>
                  <span className="font-medium">{product.reorderQuantity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Min Stock Level:</span>
                  <span className="font-medium">{product.minStockLevel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Max Stock Level:</span>
                  <span className="font-medium">{product.maxStockLevel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location:</span>
                  <span className="font-medium">{product.location}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Pricing Tab */}
        <TabsContent value="pricing">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Price Structure</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cost Price:</span>
                  <span className="font-medium">{formatCurrency(product.costPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Selling Price:</span>
                  <span className="font-medium text-green-600">{formatCurrency(product.sellingPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">MSRP:</span>
                  <span className="font-medium">{formatCurrency(product.msrp)}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Profit per Unit:</span>
                  <span className="font-medium text-green-600">
                    {formatCurrency(product.sellingPrice - product.costPrice)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Profitability Analysis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Margin:</span>
                  <span className="font-medium">{product.margin.toFixed(2)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Markup:</span>
                  <span className="font-medium">
                    {product.costPrice > 0 ? (((product.sellingPrice - product.costPrice) / product.costPrice) * 100).toFixed(2) : '0.00'}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Average Cost:</span>
                  <span className="font-medium">{formatCurrency(product.averageCost)}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Stock Movements Tab */}
        <TabsContent value="movements">
          <Card>
            <CardHeader>
              <CardTitle>Stock Movement History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Reference</TableHead>
                      <TableHead>Reason</TableHead>
                      <TableHead className="text-right">Quantity</TableHead>
                      <TableHead className="text-right">Balance After</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {product.stockMovements?.map((movement: any) => (
                      <TableRow key={movement.id}>
                        <TableCell>{formatDateTime(movement.date)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getMovementTypeIcon(movement.type)}
                            <span className="capitalize">{movement.type}</span>
                          </div>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{movement.reference}</TableCell>
                        <TableCell>{movement.reason}</TableCell>
                        <TableCell className="text-right">
                          <span className={movement.quantity > 0 ? 'text-green-600' : 'text-red-600'}>
                            {movement.quantity > 0 ? '+' : ''}{movement.quantity}
                          </span>
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          {movement.balanceAfter}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {(!product.stockMovements || product.stockMovements.length === 0) && (
                <div className="text-center py-8 text-muted-foreground">
                  No stock movements recorded for this product.
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sales History Tab */}
        <TabsContent value="sales">
          <Card>
            <CardHeader>
              <CardTitle>Sales History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Invoice</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead className="text-right">Quantity</TableHead>
                      <TableHead className="text-right">Unit Price</TableHead>
                      <TableHead className="text-right">Total Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {product.salesHistory?.map((sale: any) => (
                      <TableRow key={sale.id}>
                        <TableCell>{formatDateTime(sale.date)}</TableCell>
                        <TableCell className="font-mono text-sm">{sale.invoice}</TableCell>
                        <TableCell>{sale.customer}</TableCell>
                        <TableCell className="text-right">{sale.quantity}</TableCell>
                        <TableCell className="text-right">{formatCurrency(sale.unitPrice)}</TableCell>
                        <TableCell className="text-right font-medium">
                          {formatCurrency(sale.totalAmount)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {(!product.salesHistory || product.salesHistory.length === 0) && (
                <div className="text-center py-8 text-muted-foreground">
                  No sales recorded for this product.
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Additional Details Tab */}
        <TabsContent value="details">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Physical Attributes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Weight:</span>
                  <span className="font-medium">{product.weight} kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dimensions:</span>
                  <span className="font-medium">{product.dimensions}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Supplier Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Preferred Vendor:</span>
                  <span className="font-medium">{product.preferredVendor}</span>
                </div>
                {product.vendorSku && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Vendor SKU:</span>
                    <span className="font-medium font-mono">{product.vendorSku}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Activity Timeline</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created:</span>
                  <span className="font-medium">{formatDateTime(product.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Updated:</span>
                  <span className="font-medium">{formatDateTime(product.updatedAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Sold:</span>
                  <span className="font-medium">{formatDateTime(product.lastSold)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Received:</span>
                  <span className="font-medium">{formatDateTime(product.lastReceived)}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProductDetail;