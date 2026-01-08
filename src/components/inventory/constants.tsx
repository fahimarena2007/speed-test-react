export const ADJUSTMENT_TYPES = [
  { value: 'count_adjustment', label: 'Physical Count Adjustment' },
  { value: 'damage_adjustment', label: 'Damage/Loss Adjustment' },
  { value: 'recount_adjustment', label: 'Recount Adjustment' },
  { value: 'correction_adjustment', label: 'System Correction' },
  { value: 'shrinkage_adjustment', label: 'Shrinkage Adjustment' },
  { value: 'found_adjustment', label: 'Found Items Adjustment' }
];

export const LOCATIONS = [
  'Warehouse A',
  'Warehouse B', 
  'Warehouse C',
  'All Locations',
  'Main Store',
  'Secondary Storage',
  'Display Area',
  'Returns Area'
];

export const CATEGORIES = [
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

export const AVAILABLE_PRODUCTS = [
  { id: 1, sku: 'LAP-001', name: 'Business Laptop Pro', currentQuantity: 25, unitCost: 800 },
  { id: 2, sku: 'OFF-002', name: 'Ergonomic Office Chair', currentQuantity: 15, unitCost: 150 },
  { id: 3, sku: 'STA-003', name: 'Premium Notebook Set', currentQuantity: 45, unitCost: 25 },
  { id: 4, sku: 'SRV-004', name: 'IT Consultation Service', currentQuantity: 0, unitCost: 0 },
  { id: 5, sku: 'MON-005', name: '27" 4K Monitor', currentQuantity: 3, unitCost: 400 }
];