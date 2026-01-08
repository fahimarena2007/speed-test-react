import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { Badge } from '../ui/badge';
import { Building, Phone, Mail, User } from 'lucide-react';
import { formatCurrency, formatDate, formatDateTime } from './utils';

interface PaySlipDocumentProps {
  paySlip: any;
}

const PaySlipDocument: React.FC<PaySlipDocumentProps> = ({ paySlip }) => {
  const getStatusBadge = (status: string) => {
    const statusConfig = {
      generated: { label: 'Generated', variant: 'outline' as const , className: ''},
      sent: { label: 'Sent', variant: 'default' as const, className: 'bg-blue-100 text-blue-800' },
      viewed: { label: 'Viewed', variant: 'default' as const, className: 'bg-green-100 text-green-800' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.generated;
    
    return (
      <Badge variant={config.variant} className={config.className}>
        {config.label}
      </Badge>
    );
  };

  return (
    <Card className="mb-6">
      <CardContent className="p-8 bg-white text-black print:shadow-none">
        {/* Company Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Building className="w-6 h-6" />
            <h2 className="text-xl font-bold">{paySlip.companyName}</h2>
          </div>
          <div className="text-sm text-muted-foreground">
            <div>{paySlip.companyAddress.split('\n').join(', ')}</div>
            <div className="flex items-center justify-center gap-4 mt-1">
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3" />
                {paySlip.companyPhone}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3" />
                {paySlip.companyEmail}
              </span>
            </div>
            <div className="mt-1">Tax ID: {paySlip.taxId}</div>
          </div>
        </div>

        <Separator className="my-6" />

        {/* Pay Slip Header */}
        <div className="text-center mb-6">
          <h3 className="text-lg font-bold">EMPLOYEE PAY STATEMENT</h3>
          <div className="mt-2 text-sm">
            Pay Period: {formatDate(paySlip.payPeriodStart)} - {formatDate(paySlip.payPeriodEnd)}
          </div>
          <div className="text-sm">Pay Date: {formatDate(paySlip.payDate)}</div>
        </div>

        {/* Employee Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-sm">Employee Information</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span className="font-medium">{paySlip.employeeName}</span>
              </div>
              <div>Employee ID: {paySlip.employeeId}</div>
              <div>Position: {paySlip.position}</div>
              <div>Department: {paySlip.department}</div>
              <div className="whitespace-pre-line">{paySlip.employeeAddress}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-sm">Pay Slip Information</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-2 text-sm">
              <div>Pay Slip ID: <span className="font-mono">{paySlip.paySlipId}</span></div>
              <div>Payroll Run: <span className="font-mono">{paySlip.payrollRunId}</span></div>
              <div className="flex items-center gap-2">
                Status: {getStatusBadge(paySlip.status)}
              </div>
              {paySlip.bankAccount && (
                <div>Account: {paySlip.bankAccount}</div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Earnings Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Earnings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="grid grid-cols-4 gap-4 font-medium border-b pb-2">
                <span>Description</span>
                <span className="text-center">Hours</span>
                <span className="text-right">Rate</span>
                <span className="text-right">Amount</span>
              </div>
              
              <div className="grid grid-cols-4 gap-4">
                <span>Regular Pay</span>
                <span className="text-center">{paySlip.regularHours}</span>
                <span className="text-right">{formatCurrency(paySlip.regularRate)}</span>
                <span className="text-right">{formatCurrency(paySlip.regularPay)}</span>
              </div>
              
              {paySlip.overtimeHours > 0 && (
                <div className="grid grid-cols-4 gap-4">
                  <span>Overtime Pay</span>
                  <span className="text-center">{paySlip.overtimeHours}</span>
                  <span className="text-right">{formatCurrency(paySlip.overtimeRate)}</span>
                  <span className="text-right">{formatCurrency(paySlip.overtimePay)}</span>
                </div>
              )}
              
              {paySlip.bonusPay > 0 && (
                <div className="grid grid-cols-4 gap-4">
                  <span>Bonus</span>
                  <span className="text-center">-</span>
                  <span className="text-right">-</span>
                  <span className="text-right">{formatCurrency(paySlip.bonusPay)}</span>
                </div>
              )}
              
              <Separator />
              <div className="grid grid-cols-4 gap-4 font-bold">
                <span>GROSS PAY</span>
                <span></span>
                <span></span>
                <span className="text-right">{formatCurrency(paySlip.grossPay)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Deductions Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Deductions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-sm">
              {/* Tax Deductions */}
              <div>
                <h4 className="font-medium mb-2">Tax Deductions:</h4>
                <div className="space-y-1 ml-4">
                  <div className="flex justify-between">
                    <span>Federal Tax:</span>
                    <span>{formatCurrency(paySlip.federalTax)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>State Tax:</span>
                    <span>{formatCurrency(paySlip.stateTax)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Social Security:</span>
                    <span>{formatCurrency(paySlip.socialSecurity)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Medicare:</span>
                    <span>{formatCurrency(paySlip.medicare)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>SUTA:</span>
                    <span>{formatCurrency(paySlip.suta)}</span>
                  </div>
                  <div className="flex justify-between font-medium border-t pt-1">
                    <span>Total Tax Deductions:</span>
                    <span>{formatCurrency(paySlip.totalTaxes)}</span>
                  </div>
                </div>
              </div>

              {/* Pre-Tax Deductions */}
              <div>
                <h4 className="font-medium mb-2">Pre-Tax Deductions:</h4>
                <div className="space-y-1 ml-4">
                  {paySlip.healthInsurance > 0 && (
                    <div className="flex justify-between">
                      <span>Health Insurance:</span>
                      <span>{formatCurrency(paySlip.healthInsurance)}</span>
                    </div>
                  )}
                  {paySlip.dentalInsurance > 0 && (
                    <div className="flex justify-between">
                      <span>Dental Insurance:</span>
                      <span>{formatCurrency(paySlip.dentalInsurance)}</span>
                    </div>
                  )}
                  {paySlip.visionInsurance > 0 && (
                    <div className="flex justify-between">
                      <span>Vision Insurance:</span>
                      <span>{formatCurrency(paySlip.visionInsurance)}</span>
                    </div>
                  )}
                  {paySlip.retirement401k > 0 && (
                    <div className="flex justify-between">
                      <span>401(k) Contribution:</span>
                      <span>{formatCurrency(paySlip.retirement401k)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-medium border-t pt-1">
                    <span>Total Pre-Tax Deductions:</span>
                    <span>{formatCurrency(paySlip.totalPreTaxDeductions)}</span>
                  </div>
                </div>
              </div>

              {/* Post-Tax Deductions */}
              {paySlip.totalPostTaxDeductions > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Post-Tax Deductions:</h4>
                  <div className="space-y-1 ml-4">
                    {paySlip.lifeInsurance > 0 && (
                      <div className="flex justify-between">
                        <span>Life Insurance:</span>
                        <span>{formatCurrency(paySlip.lifeInsurance)}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-medium border-t pt-1">
                      <span>Total Post-Tax Deductions:</span>
                      <span>{formatCurrency(paySlip.totalPostTaxDeductions)}</span>
                    </div>
                  </div>
                </div>
              )}

              <Separator />
              <div className="flex justify-between font-bold text-base">
                <span>NET PAY:</span>
                <span className="text-green-600">{formatCurrency(paySlip.netPay)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Direct Deposit */}
        {paySlip.directDepositAmount > 0 && (
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="text-center text-sm">
                <div className="font-medium">Direct Deposit</div>
                <div>Amount: {formatCurrency(paySlip.directDepositAmount)}</div>
                <div>Account: {paySlip.bankAccount}</div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Year to Date Summary */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Year to Date Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <div className="text-muted-foreground">YTD Gross:</div>
                <div className="font-medium">{formatCurrency(paySlip.ytdGross)}</div>
              </div>
              <div>
                <div className="text-muted-foreground">YTD Taxes:</div>
                <div className="font-medium">{formatCurrency(paySlip.ytdTotalTaxes)}</div>
              </div>
              <div>
                <div className="text-muted-foreground">YTD Deductions:</div>
                <div className="font-medium">{formatCurrency(paySlip.ytdPreTaxDeductions + paySlip.ytdPostTaxDeductions)}</div>
              </div>
              <div>
                <div className="text-muted-foreground">YTD Net:</div>
                <div className="font-medium text-green-600">{formatCurrency(paySlip.ytdNet)}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-xs text-muted-foreground mt-6">
          <div>Generated: {formatDateTime(paySlip.generatedAt)}</div>
          {paySlip.sentAt && <div>Sent: {formatDateTime(paySlip.sentAt)}</div>}
          {paySlip.viewedAt && <div>Viewed: {formatDateTime(paySlip.viewedAt)}</div>}
          <div className="mt-2">{paySlip.notes}</div>
          <div className="mt-2 font-medium">This is not a check. Please retain for your records.</div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PaySlipDocument;