import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Download, Copy, Package, AlertTriangle, TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';
import ProductForm from './ProductForm';
import { toast } from 'sonner'

const ProductList: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [products, setProducts] = useState([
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
      
      // Inventory details
      quantityOnHand: 25,
      quantityReserved: 5,
      quantityAvailable: 20,
      reorderPoint: 10,
      reorderQuantity: 50,
      minStockLevel: 5,
      maxStockLevel: 100,
      
      // Pricing
      costPrice: 800,
      sellingPrice: 1200,
      msrp: 1399,
      margin: 33.33,
      
      // Location and tracking
      location: 'Warehouse A-1-B',
      trackInventory: true,
      sellWithoutStock: false,
      
      // Financial
      totalValue: 20000, // quantity * cost
      averageCost: 800,
      
      // Supplier information
      preferredVendor: 'Tech Suppliers Inc',
      vendorSku: 'TS-LAP-001',
      
      // Physical attributes
      weight: 2.5,
      dimensions: '35x25x2 cm',
      
      // Dates
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-03-01T14:30:00Z',
      lastSold: '2024-02-28T16:45:00Z',
      lastReceived: '2024-02-20T09:15:00Z'
    },
    {
      id: 2,
      sku: 'OFF-002',
      name: 'Ergonomic Office Chair',
      description: 'Comfortable ergonomic office chair with lumbar support and adjustable height',
      category: 'Furniture',
      brand: 'ComfortSeating',
      barcode: '123456789013',
      type: 'inventory',
      status: 'active',
      
      quantityOnHand: 15,
      quantityReserved: 2,
      quantityAvailable: 13,
      reorderPoint: 8,
      reorderQuantity: 25,
      minStockLevel: 3,
      maxStockLevel: 50,
      
      costPrice: 150,
      sellingPrice: 250,
      msrp: 299,
      margin: 40,
      
      location: 'Warehouse B-2-A',
      trackInventory: true,
      sellWithoutStock: false,
      
      totalValue: 2250,
      averageCost: 150,
      
      preferredVendor: 'Office Furniture Co',
      vendorSku: 'OFC-CHAIR-ERG',
      
      weight: 18,
      dimensions: '70x70x120 cm',
      
      createdAt: '2024-01-10T08:00:00Z',
      updatedAt: '2024-02-28T11:20:00Z',
      lastSold: '2024-02-25T14:20:00Z',
      lastReceived: '2024-02-15T10:30:00Z'
    },
    {
      id: 3,
      sku: 'STA-003',
      name: 'Premium Notebook Set',
      description: 'Set of 5 premium leather-bound notebooks for professional note-taking',
      category: 'Stationery',
      brand: 'WriteWell',
      barcode: '123456789014',
      type: 'inventory',
      status: 'active',
      
      quantityOnHand: 45,
      quantityReserved: 8,
      quantityAvailable: 37,
      reorderPoint: 20,
      reorderQuantity: 100,
      minStockLevel: 10,
      maxStockLevel: 200,
      
      costPrice: 25,
      sellingPrice: 45,
      msrp: 59,
      margin: 44.44,
      
      location: 'Warehouse C-1-C',
      trackInventory: true,
      sellWithoutStock: true,
      
      totalValue: 1125,
      averageCost: 25,
      
      preferredVendor: 'Stationery Supplies Ltd',
      vendorSku: 'SSL-NB-PREM-5',
      
      weight: 0.8,
      dimensions: '21x15x3 cm',
      
      createdAt: '2024-01-20T12:00:00Z',
      updatedAt: '2024-02-29T16:45:00Z',
      lastSold: '2024-02-29T10:15:00Z',
      lastReceived: '2024-02-18T13:45:00Z'
    },
    {
      id: 4,
      sku: 'SRV-004',
      name: 'IT Consultation Service',
      description: 'Professional IT consultation and support services per hour',
      category: 'Services',
      brand: 'AccounTech',
      barcode: '',
      type: 'service',
      status: 'active',
      
      quantityOnHand: 0,
      quantityReserved: 0,
      quantityAvailable: 0,
      reorderPoint: 0,
      reorderQuantity: 0,
      minStockLevel: 0,
      maxStockLevel: 0,
      
      costPrice: 0,
      sellingPrice: 150,
      msrp: 180,
      margin: 100,
      
      location: 'N/A',
      trackInventory: false,
      sellWithoutStock: true,
      
      totalValue: 0,
      averageCost: 0,
      
      preferredVendor: '',
      vendorSku: '',
      
      weight: 0,
      dimensions: 'N/A',
      
      createdAt: '2024-01-25T09:00:00Z',
      updatedAt: '2024-02-20T10:30:00Z',
      lastSold: '2024-02-27T15:00:00Z',
      lastReceived: null
    },
    {
      id: 5,
      sku: 'MON-005',
      name: '27" 4K Monitor',
      description: 'Professional 27-inch 4K monitor with USB-C connectivity and adjustable stand',
      category: 'Electronics',
      brand: 'DisplayTech',
      barcode: '123456789015',
      type: 'inventory',
      status: 'low_stock',
      
      quantityOnHand: 3,
      quantityReserved: 1,
      quantityAvailable: 2,
      reorderPoint: 5,
      reorderQuantity: 20,
      minStockLevel: 2,
      maxStockLevel: 30,
      
      costPrice: 400,
      sellingPrice: 650,
      msrp: 799,
      margin: 38.46,
      
      location: 'Warehouse A-2-A',
      trackInventory: true,
      sellWithoutStock: false,
      
      totalValue: 1200,
      averageCost: 400,
      
      preferredVendor: 'Display Solutions Inc',
      vendorSku: 'DSI-MON-27-4K',
      
      weight: 6.2,
      dimensions: '61x37x21 cm',
      
      createdAt: '2024-02-01T11:00:00Z',
      updatedAt: '2024-03-01T09:45:00Z',
      lastSold: '2024-02-26T11:30:00Z',
      lastReceived: '2024-02-10T14:20:00Z'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  // Check if we should show the form based on the route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/products/new') {
      setEditingProduct(null);
      setShowForm(true);
    } else if (path.startsWith('/products/edit/') && id) {
      const productToEdit = products.find(product => product.id === parseInt(id));
      if (productToEdit) {
        setEditingProduct(productToEdit);
        setShowForm(true);
      } else {
        toast.error('Product not found');
        navigate('/products');
      }
    } else {
      setShowForm(false);
      setEditingProduct(null);
    }
  }, [location.pathname, id, products, navigate]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || product.status === statusFilter;
    const matchesType = typeFilter === 'all' || product.type === typeFilter;
    
    return matchesSearch && matchesCategory && matchesStatus && matchesType;
  });

  const handleAddProduct = () => {
    navigate('/products/new');
  };

  const handleViewProduct = (productId: number) => {
    navigate(`/products/${productId}`);
  };

  const handleEditProduct = (product: any) => {
    navigate(`/products/edit/${product.id}`);
  };

  const handleDeleteProduct = (productId: number) => {
    setProducts(prev => prev.filter(product => product.id !== productId));
    toast.success('Product deleted successfully');
  };

  const handleSaveProduct = (productData: any) => {
    if (editingProduct) {
      setProducts(prev => prev.map(product => product.id === productData.id ? productData : product));
    } else {
      setProducts(prev => [...prev, productData]);
    }
    navigate('/products');
  };

  const handleCancelForm = () => {
    navigate('/products');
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

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleDuplicateProduct = (product: any) => {
    const duplicatedProduct = {
      ...product,
      id: Date.now(),
      sku: `${product.sku}-COPY`,
      name: `${product.name} (Copy)`,
      quantityOnHand: 0,
      quantityReserved: 0,
      quantityAvailable: 0,
      totalValue: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setProducts(prev => [...prev, duplicatedProduct]);
    toast.success('Product duplicated successfully');
  };

  const handleExportProduct = (product: any) => {
    toast.success('Exporting product data...');
    
    setTimeout(() => {
      const productData = `
PRODUCT INFORMATION
===================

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

Activity:
Created: ${formatDate(product.createdAt)}
Last Updated: ${formatDate(product.updatedAt)}
Last Sold: ${formatDate(product.lastSold)}
Last Received: ${formatDate(product.lastReceived)}

Export Date: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
      `.trim();

      const blob = new Blob([productData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Product_${product.sku}_${product.name.replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Product data exported successfully');
    }, 1000);
  };

  if (showForm) {
    return (
      <ProductForm
        product={editingProduct}
        onSave={handleSaveProduct}
        onCancel={handleCancelForm}
      />
    );
  }

  // Get unique categories for filter
  const uniqueCategories = [...new Set(products.map(p => p.category))];
  
  // Calculate statistics
  const totalProducts = products.length;
  const activeProducts = products.filter(p => p.status === 'active').length;
  const lowStockProducts = products.filter(p => p.quantityAvailable <= p.reorderPoint && p.trackInventory).length;
  const totalInventoryValue = products.reduce((sum, p) => sum + p.totalValue, 0);

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Products</h1>
          <p className="text-muted-foreground">Manage your product catalog and inventory</p>
        </div>
        <Button onClick={handleAddProduct}>
          <Plus className="w-4 h-4 mr-2" />
          New Product
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search products by name, SKU, description, or brand..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {uniqueCategories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
                  <SelectItem value="discontinued">Discontinued</SelectItem>
                  <SelectItem value="low_stock">Low Stock</SelectItem>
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
                  <SelectItem value="inventory">Inventory</SelectItem>
                  <SelectItem value="service">Service</SelectItem>
                  <SelectItem value="non_inventory">Non-Inventory</SelectItem>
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Products</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">{totalProducts}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Products</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-green-600">{activeProducts}</div>
            <p className="text-xs text-muted-foreground">
              {totalProducts > 0 ? Math.round((activeProducts / totalProducts) * 100) : 0}% of total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Low Stock Alert</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-red-600">{lowStockProducts}</div>
            <p className="text-xs text-muted-foreground">
              require reordering
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Inventory Value</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold">
              {formatCurrency(totalInventoryValue)}
            </div>
            <p className="text-xs text-muted-foreground">
              total stock value
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <CardTitle>Product List ({filteredProducts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Stock</TableHead>
                  <TableHead className="text-right">Cost Price</TableHead>
                  <TableHead className="text-right">Selling Price</TableHead>
                  <TableHead className="text-right">Total Value</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Package className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <div className="font-medium">{product.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {product.sku} | {product.brand}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getTypeBadge(product.type)}
                    </TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell className="text-right">
                      {product.trackInventory ? (
                        <div>
                          <div className="font-medium">{product.quantityAvailable}</div>
                          <div className="text-xs text-muted-foreground">
                            {product.quantityReserved > 0 && `${product.quantityReserved} reserved`}
                          </div>
                          {product.quantityAvailable <= product.reorderPoint && product.quantityAvailable > 0 && (
                            <div className="flex items-center gap-1 text-xs text-yellow-600">
                              <AlertTriangle className="w-3 h-3" />
                              Low Stock
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="text-muted-foreground">N/A</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {product.costPrice > 0 ? formatCurrency(product.costPrice) : '-'}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(product.sellingPrice)}
                    </TableCell>
                    <TableCell className="text-right">
                      {product.totalValue > 0 ? formatCurrency(product.totalValue) : '-'}
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(product.status, product.quantityAvailable, product.reorderPoint)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewProduct(product.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditProduct(product)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDuplicateProduct(product)}>
                            <Copy className="mr-2 h-4 w-4" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleExportProduct(product)}>
                            <Download className="mr-2 h-4 w-4" />
                            Export
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDeleteProduct(product.id)}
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
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No products found matching your criteria.</p>
              {searchTerm || categoryFilter !== 'all' || statusFilter !== 'all' || typeFilter !== 'all' ? (
                <Button 
                  variant="outline" 
                  onClick={() => { 
                    setSearchTerm(''); 
                    setCategoryFilter('all'); 
                    setStatusFilter('all');
                    setTypeFilter('all');
                  }}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              ) : (
                <Button onClick={handleAddProduct} className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Product
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductList;