import React from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Slider } from '../ui/slider';
import { DollarSign, Calendar, Percent, Calculator } from 'lucide-react';
import { CURRENCIES, FISCAL_YEAR_TYPES, TAX_SYSTEMS, DATE_FORMATS, TIME_FORMATS, NUMBER_FORMATS } from './constants';
import { formatCurrency } from './utils';

interface FinancialSettingsProps {
  settings: any;
  onSettingsChange: (settings: any) => void;
}

const FinancialSettings: React.FC<FinancialSettingsProps> = ({ settings, onSettingsChange }) => {
  const handleInputChange = (field: string, value: any) => {
    const newSettings = { ...settings, [field]: value };
    onSettingsChange(newSettings);
  };

  const validateForm = () => {
    const errors: string[] = [];

    if (settings.defaultTaxRate < 0 || settings.defaultTaxRate > 100) {
      errors.push('Tax rate must be between 0 and 100');
    }

    if (settings.fiscalYearType === 'custom' && (!settings.fiscalYearStart || settings.fiscalYearStart.length !== 5)) {
      errors.push('Custom fiscal year start date is required (MM-DD format)');
    }

    return errors;
  };

  const errors = validateForm();
  const selectedCurrency = CURRENCIES.find(c => c.code === 'USD'); // Use default for preview
  const previewAmount = 12345.67;

  return (
    <div className="space-y-6">
      {/* Currency Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Currency & Display
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="currencyDisplayFormat">Currency Display Format</Label>
            <Select 
              value={settings.currencyDisplayFormat} 
              onValueChange={(value) => handleInputChange('currencyDisplayFormat', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select currency format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="$1,234.56">$1,234.56 (US Standard)</SelectItem>
                <SelectItem value="1.234,56 €">1.234,56 € (European)</SelectItem>
                <SelectItem value="1 234,56 €">1 234,56 € (French)</SelectItem>
                <SelectItem value="CHF 1'234.56">CHF 1'234.56 (Swiss)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground mt-1">
              Preview: {formatCurrency(previewAmount, selectedCurrency?.code || 'USD', settings.numberFormat)}
            </p>
          </div>

          <div>
            <Label htmlFor="numberFormat">Number Format</Label>
            <Select 
              value={settings.numberFormat} 
              onValueChange={(value) => handleInputChange('numberFormat', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select number format" />
              </SelectTrigger>
              <SelectContent>
                {NUMBER_FORMATS.map(format => (
                  <SelectItem key={format.value} value={format.value}>
                    {format.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="dateFormat">Date Format</Label>
              <Select 
                value={settings.dateFormat} 
                onValueChange={(value) => handleInputChange('dateFormat', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select date format" />
                </SelectTrigger>
                <SelectContent>
                  {DATE_FORMATS.map(format => (
                    <SelectItem key={format.value} value={format.value}>
                      {format.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="timeFormat">Time Format</Label>
              <Select 
                value={settings.timeFormat} 
                onValueChange={(value) => handleInputChange('timeFormat', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select time format" />
                </SelectTrigger>
                <SelectContent>
                  {TIME_FORMATS.map(format => (
                    <SelectItem key={format.value} value={format.value}>
                      {format.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fiscal Year Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Fiscal Year
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="fiscalYearType">Fiscal Year Type</Label>
            <Select 
              value={settings.fiscalYearType} 
              onValueChange={(value) => handleInputChange('fiscalYearType', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select fiscal year type" />
              </SelectTrigger>
              <SelectContent>
                {FISCAL_YEAR_TYPES.map(type => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {settings.fiscalYearType === 'custom' && (
            <div>
              <Label htmlFor="fiscalYearStart">Fiscal Year Start Date</Label>
              <Input
                id="fiscalYearStart"
                type="text"
                value={settings.fiscalYearStart}
                onChange={(e) => handleInputChange('fiscalYearStart', e.target.value)}
                placeholder="MM-DD (e.g., 04-01 for April 1st)"
                pattern="(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])"
              />
              <p className="text-sm text-muted-foreground mt-1">
                Enter in MM-DD format (e.g., 04-01 for April 1st)
              </p>
            </div>
          )}

          <div className="p-4 bg-muted rounded-lg">
            <h4 className="font-medium mb-2">Current Fiscal Year Information</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Start Date:</span>
                <div className="font-medium">
                  {settings.fiscalYearType === 'calendar' ? 'January 1, 2024' :
                   settings.fiscalYearType === 'april' ? 'April 1, 2024' :
                   settings.fiscalYearType === 'july' ? 'July 1, 2024' :
                   settings.fiscalYearType === 'october' ? 'October 1, 2024' :
                   'Custom Date'}
                </div>
              </div>
              <div>
                <span className="text-muted-foreground">End Date:</span>
                <div className="font-medium">
                  {settings.fiscalYearType === 'calendar' ? 'December 31, 2024' :
                   settings.fiscalYearType === 'april' ? 'March 31, 2025' :
                   settings.fiscalYearType === 'july' ? 'June 30, 2025' :
                   settings.fiscalYearType === 'october' ? 'September 30, 2025' :
                   'Custom Date'}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tax Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Percent className="w-5 h-5" />
            Tax Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="taxSystem">Tax System</Label>
            <Select 
              value={settings.taxSystem} 
              onValueChange={(value) => handleInputChange('taxSystem', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select tax system" />
              </SelectTrigger>
              <SelectContent>
                {TAX_SYSTEMS.map(system => (
                  <SelectItem key={system.value} value={system.value}>
                    {system.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground mt-1">
              {settings.taxSystem === 'inclusive' && 'Product prices include tax amounts'}
              {settings.taxSystem === 'exclusive' && 'Tax is added to product prices'}
              {settings.taxSystem === 'mixed' && 'Both inclusive and exclusive pricing supported'}
            </p>
          </div>

          <div>
            <Label htmlFor="defaultTaxRate">Default Tax Rate (%)</Label>
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Slider
                  value={[settings.defaultTaxRate]}
                  onValueChange={(value) => handleInputChange('defaultTaxRate', value[0])}
                  max={100}
                  min={0}
                  step={0.25}
                  className="flex-1"
                />
                <div className="w-20">
                  <Input
                    type="number"
                    value={settings.defaultTaxRate}
                    onChange={(e) => handleInputChange('defaultTaxRate', parseFloat(e.target.value) || 0)}
                    min="0"
                    max="100"
                    step="0.25"
                  />
                </div>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0%</span>
                <span className="font-medium">{settings.defaultTaxRate}% Tax Rate</span>
                <span>100%</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              This will be used as the default tax rate for new products and services
            </p>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <h4 className="font-medium mb-2">Tax Calculation Preview</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Product Price:</span>
                <span>$100.00</span>
              </div>
              <div className="flex justify-between">
                <span>Tax ({settings.defaultTaxRate}%):</span>
                <span>
                  {settings.taxSystem === 'inclusive' 
                    ? `$${((100 * settings.defaultTaxRate / 100) / (1 + settings.defaultTaxRate / 100)).toFixed(2)} (included)`
                    : `$${(100 * settings.defaultTaxRate / 100).toFixed(2)}`
                  }
                </span>
              </div>
              <div className="flex justify-between font-medium border-t pt-2">
                <span>Total:</span>
                <span>
                  {settings.taxSystem === 'inclusive' 
                    ? '$100.00'
                    : `$${(100 + (100 * settings.defaultTaxRate / 100)).toFixed(2)}`
                  }
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rounding Rules */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="w-5 h-5" />
            Calculation Rules
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="roundingMethod">Rounding Method</Label>
              <Select 
                value={settings.roundingMethod || 'standard'} 
                onValueChange={(value) => handleInputChange('roundingMethod', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select rounding method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard Rounding</SelectItem>
                  <SelectItem value="up">Always Round Up</SelectItem>
                  <SelectItem value="down">Always Round Down</SelectItem>
                  <SelectItem value="bankers">Banker's Rounding</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="decimalPlaces">Decimal Places</Label>
              <Select 
                value={settings.decimalPlaces?.toString() || '2'} 
                onValueChange={(value) => handleInputChange('decimalPlaces', parseInt(value))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select decimal places" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">0 (No decimals)</SelectItem>
                  <SelectItem value="2">2 (Standard)</SelectItem>
                  <SelectItem value="3">3 (High precision)</SelectItem>
                  <SelectItem value="4">4 (Very high precision)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <h4 className="font-medium mb-2">Rounding Examples</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">12.3456 becomes:</span>
                <div className="font-medium">
                  {settings.decimalPlaces === 0 ? '12' :
                   settings.decimalPlaces === 2 ? '12.35' :
                   settings.decimalPlaces === 3 ? '12.346' :
                   '12.3456'}
                </div>
              </div>
              <div>
                <span className="text-muted-foreground">Method:</span>
                <div className="font-medium capitalize">
                  {settings.roundingMethod || 'Standard'} Rounding
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Validation Errors */}
      {errors.length > 0 && (
        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive">Validation Errors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {errors.map((error, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-destructive">
                  <Badge variant="destructive" className="w-1 h-1 p-0 rounded-full" />
                  {error}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default FinancialSettings;