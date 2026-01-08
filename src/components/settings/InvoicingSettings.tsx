import React from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Switch } from '../ui/switch';
import { Badge } from '../ui/badge';
import { FileText, Hash, CreditCard, Mail } from 'lucide-react';
import { INVOICE_NUMBERING } from './constants';
import { generateInvoiceNumber } from './utils';

interface InvoicingSettingsProps {
  settings: any;
  onSettingsChange: (settings: any) => void;
}

const InvoicingSettings: React.FC<InvoicingSettingsProps> = ({ settings, onSettingsChange }) => {
  const handleInputChange = (field: string, value: any) => {
    const newSettings = { ...settings, [field]: value };
    onSettingsChange(newSettings);
  };

  const validateForm = () => {
    const errors:string[] = [];
    if (!settings.invoicePrefix?.trim()) errors.push('Invoice prefix is required');
    if (!settings.estimatePrefix?.trim()) errors.push('Estimate prefix is required');
    if (settings.nextInvoiceNumber < 1) errors.push('Next invoice number must be at least 1');
    if (settings.nextEstimateNumber < 1) errors.push('Next estimate number must be at least 1');
    return errors;
  };

  const errors = validateForm();
  const previewInvoiceNumber = generateInvoiceNumber(
    settings.numberingScheme, 
    settings.invoicePrefix, 
    settings.nextInvoiceNumber
  );

  return (
    <div className="space-y-6">
      {/* Numbering Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Hash className="w-5 h-5" />
            Document Numbering
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="numberingScheme">Numbering Scheme</Label>
            <Select 
              value={settings.numberingScheme} 
              onValueChange={(value) => handleInputChange('numberingScheme', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select numbering scheme" />
              </SelectTrigger>
              <SelectContent>
                {INVOICE_NUMBERING.map(scheme => (
                  <SelectItem key={scheme.value} value={scheme.value}>
                    {scheme.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="invoicePrefix">Invoice Prefix</Label>
              <Input
                id="invoicePrefix"
                value={settings.invoicePrefix}
                onChange={(e) => handleInputChange('invoicePrefix', e.target.value)}
                placeholder="INV-"
              />
            </div>
            <div>
              <Label htmlFor="nextInvoiceNumber">Next Invoice Number</Label>
              <Input
                id="nextInvoiceNumber"
                type="number"
                value={settings.nextInvoiceNumber}
                onChange={(e) => handleInputChange('nextInvoiceNumber', parseInt(e.target.value) || 1)}
                min="1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="estimatePrefix">Estimate Prefix</Label>
              <Input
                id="estimatePrefix"
                value={settings.estimatePrefix}
                onChange={(e) => handleInputChange('estimatePrefix', e.target.value)}
                placeholder="EST-"
              />
            </div>
            <div>
              <Label htmlFor="nextEstimateNumber">Next Estimate Number</Label>
              <Input
                id="nextEstimateNumber"
                type="number"
                value={settings.nextEstimateNumber}
                onChange={(e) => handleInputChange('nextEstimateNumber', parseInt(e.target.value) || 1)}
                min="1"
              />
            </div>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <h4 className="font-medium mb-2">Preview</h4>
            <div className="text-sm">
              <div>Next Invoice: <span className="font-mono font-medium">{previewInvoiceNumber}</span></div>
              <div>Next Estimate: <span className="font-mono font-medium">
                {generateInvoiceNumber(settings.numberingScheme, settings.estimatePrefix, settings.nextEstimateNumber)}
              </span></div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Terms */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            Payment Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="defaultPaymentTerms">Default Payment Terms</Label>
            <Select 
              value={settings.defaultPaymentTerms} 
              onValueChange={(value) => handleInputChange('defaultPaymentTerms', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select payment terms" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Due on Receipt">Due on Receipt</SelectItem>
                <SelectItem value="Net 15">Net 15</SelectItem>
                <SelectItem value="Net 30">Net 30</SelectItem>
                <SelectItem value="Net 45">Net 45</SelectItem>
                <SelectItem value="Net 60">Net 60</SelectItem>
                <SelectItem value="Net 90">Net 90</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="defaultNotes">Default Invoice Notes</Label>
            <Textarea
              id="defaultNotes"
              value={settings.defaultNotes}
              onChange={(e) => handleInputChange('defaultNotes', e.target.value)}
              placeholder="Enter default notes that will appear on invoices"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Display Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Display Options
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="showLogo">Show Company Logo</Label>
                <p className="text-sm text-muted-foreground">Display company logo on invoices and estimates</p>
              </div>
              <Switch
                id="showLogo"
                checked={settings.showLogo}
                onCheckedChange={(checked) => handleInputChange('showLogo', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="showTaxNumber">Show Tax Number</Label>
                <p className="text-sm text-muted-foreground">Display tax ID/EIN on documents</p>
              </div>
              <Switch
                id="showTaxNumber"
                checked={settings.showTaxNumber}
                onCheckedChange={(checked) => handleInputChange('showTaxNumber', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="autoSend">Auto-send Invoices</Label>
                <p className="text-sm text-muted-foreground">Automatically email invoices when created</p>
              </div>
              <Switch
                id="autoSend"
                checked={settings.autoSend}
                onCheckedChange={(checked) => handleInputChange('autoSend', checked)}
              />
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

export default InvoicingSettings;