import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { ArrowLeft, Download, Send, FileText, Mail } from 'lucide-react';
import { toast } from 'sonner'
import { formatCurrency, formatDate, formatDateTime } from './utils';
import { MOCK_PAY_SLIPS } from './mockData';
import PaySlipDocument from './PaySlipDocument';

const PaySlipDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [paySlip, setPaySlip] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPaySlip = () => {
      const found = MOCK_PAY_SLIPS.find(ps => ps.id === parseInt(id || '0'));
      setPaySlip(found);
      setLoading(false);
    };

    fetchPaySlip();
  }, [id]);

  const handleDownload = () => {
    if (!paySlip) return;
    
    toast.success('Downloading pay slip...');
    
    setTimeout(() => {
      const paySlipData = generatePaySlipText(paySlip);
      downloadTextFile(paySlipData, `PaySlip_${paySlip.paySlipId}_${paySlip.employeeName.replace(/\s+/g, '_')}.txt`);
      toast.success('Pay slip downloaded successfully');
    }, 1000);
  };

  const handleSend = () => {
    if (!paySlip) return;
    
    setPaySlip(prev => ({
      ...prev,
      status: 'sent',
      sentAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }));
    
    toast.success('Pay slip sent to employee');
  };

  const generatePaySlipText = (paySlip: any) => {
    return `
${paySlip.companyName}
${paySlip.companyAddress}
Phone: ${paySlip.companyPhone}
Email: ${paySlip.companyEmail}
Tax ID: ${paySlip.taxId}

===============================
EMPLOYEE PAY STATEMENT
===============================

Employee: ${paySlip.employeeName}
Employee ID: ${paySlip.employeeId}
Position: ${paySlip.position}
Department: ${paySlip.department}
Address: ${paySlip.employeeAddress.replace('\n', ', ')}

Pay Slip ID: ${paySlip.paySlipId}
Pay Period: ${formatDate(paySlip.payPeriodStart)} - ${formatDate(paySlip.payPeriodEnd)}
Pay Date: ${formatDate(paySlip.payDate)}

EARNINGS:
Regular Pay (${paySlip.regularHours}h): ${formatCurrency(paySlip.regularPay)}
${paySlip.overtimeHours > 0 ? `Overtime Pay (${paySlip.overtimeHours}h): ${formatCurrency(paySlip.overtimePay)}\n` : ''}${paySlip.bonusPay > 0 ? `Bonus: ${formatCurrency(paySlip.bonusPay)}\n` : ''}
GROSS PAY: ${formatCurrency(paySlip.grossPay)}

DEDUCTIONS:
Federal Tax: ${formatCurrency(paySlip.federalTax)}
State Tax: ${formatCurrency(paySlip.stateTax)}
Social Security: ${formatCurrency(paySlip.socialSecurity)}
Medicare: ${formatCurrency(paySlip.medicare)}
${paySlip.healthInsurance > 0 ? `Health Insurance: ${formatCurrency(paySlip.healthInsurance)}\n` : ''}${paySlip.retirement401k > 0 ? `401(k): ${formatCurrency(paySlip.retirement401k)}\n` : ''}
TOTAL DEDUCTIONS: ${formatCurrency(paySlip.totalTaxes + paySlip.totalPreTaxDeductions + paySlip.totalPostTaxDeductions)}

NET PAY: ${formatCurrency(paySlip.netPay)}

${paySlip.directDepositAmount > 0 ? `Direct Deposit to Account ${paySlip.bankAccount}: ${formatCurrency(paySlip.directDepositAmount)}\n` : ''}

YEAR TO DATE:
YTD Gross: ${formatCurrency(paySlip.ytdGross)}
YTD Taxes: ${formatCurrency(paySlip.ytdTotalTaxes)}
YTD Deductions: ${formatCurrency(paySlip.ytdPreTaxDeductions + paySlip.ytdPostTaxDeductions)}
YTD Net: ${formatCurrency(paySlip.ytdNet)}

Generated: ${formatDateTime(paySlip.generatedAt)}
${paySlip.sentAt ? `Sent: ${formatDateTime(paySlip.sentAt)}\n` : ''}${paySlip.viewedAt ? `Viewed: ${formatDateTime(paySlip.viewedAt)}\n` : ''}

${paySlip.notes}

This is not a check. Please retain for your records.
    `.trim();
  };

  const downloadTextFile = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading pay slip details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!paySlip) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Pay Slip Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The pay slip you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate('/payslips')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Pay Slips
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/payslips')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Pay Slips
        </Button>
        
        <div className="flex justify-between items-start">
          <div>
            <h1>Pay Slip Details</h1>
            <p className="text-muted-foreground">
              {paySlip.paySlipId} - {paySlip.employeeName}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleDownload}>
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
            {paySlip.status === 'generated' && (
              <Button onClick={handleSend}>
                <Send className="w-4 h-4 mr-2" />
                Send to Employee
              </Button>
            )}
            {(paySlip.status === 'sent' || paySlip.status === 'viewed') && (
              <Button variant="outline" onClick={handleSend}>
                <Mail className="w-4 h-4 mr-2" />
                Resend
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Pay Slip Document */}
      <PaySlipDocument paySlip={paySlip} />
    </div>
  );
};

export default PaySlipDetail;