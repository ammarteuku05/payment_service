import { PaymentService } from '../../src/application/services/PaymentService';
import { InvoiceService } from '../../src/application/services/InvoiceService';
import { InMemoryInvoiceRepository } from '../../src/infrastructure/repositories/InMemoryInvoiceRepository';
import { InMemoryPaymentRepository } from '../../src/infrastructure/repositories/InMemoryPaymentRepository';
import { InMemoryReceiptRepository } from '../../src/infrastructure/repositories/InMemoryReceiptRepository';
import { DefaultReceiptGenerator } from '../../src/infrastructure/generators/DefaultReceiptGenerator';
import { GstTaxCalculator } from '../../src/infrastructure/calculators/GstTaxCalculator';
import { PaymentMethod } from '../../src/domain/enums/PaymentMethod';
import { InvoiceStatus } from '../../src/domain/enums/InvoiceStatus';

describe('PaymentService', () => {
    let paymentService: PaymentService;
    let invoiceService: InvoiceService;
    let invoiceRepo: InMemoryInvoiceRepository;
    let paymentRepo: InMemoryPaymentRepository;

    beforeEach(() => {
        invoiceRepo = new InMemoryInvoiceRepository();
        paymentRepo = new InMemoryPaymentRepository();
        const receiptRepo = new InMemoryReceiptRepository();
        const receiptGenerator = new DefaultReceiptGenerator();
        const taxCalculator = new GstTaxCalculator();

        invoiceService = new InvoiceService(invoiceRepo, taxCalculator);
        paymentService = new PaymentService(invoiceRepo, paymentRepo, receiptRepo, receiptGenerator);
    });

    it('should process a partial payment and update status', async () => {
        const invoice = await invoiceService.createInvoice([
            { description: 'Item A', quantity: 1, unitPrice: 1000.00 } // total: 1070
        ]);

        const result = await paymentService.processPayment(invoice.id, 300, PaymentMethod.CASH, 'REF1');

        expect(result.payment.amount).toBe(300);
        expect(result.payment.invoiceId).toBe(invoice.id);
        expect(result.receipt.totalPaid).toBe(300);

        const updatedInvoice = await invoiceService.getInvoice(invoice.id);
        expect(updatedInvoice!.outstandingAmount).toBe(770);
        expect(updatedInvoice!.status).toBe(InvoiceStatus.PARTIALLY_PAID);
    });

    it('should process an overpayment and update status', async () => {
        const invoice = await invoiceService.createInvoice([
            { description: 'Item B', quantity: 1, unitPrice: 1000.00 } // initial outstanding: 1070
        ]);

        // First partial payment
        await paymentService.processPayment(invoice.id, 300, PaymentMethod.CASH, 'REF1');
        // Outstanding should be 770

        // Overpayment
        await paymentService.processPayment(invoice.id, 900, PaymentMethod.BANK_TRANSFER, 'REF2');

        const updatedInvoice = await invoiceService.getInvoice(invoice.id);
        // 770 - 900 = -130
        expect(updatedInvoice!.outstandingAmount).toBe(-130);
        expect(updatedInvoice!.status).toBe(InvoiceStatus.PAID);
    });

    it('should throw error if payment amount is zero or negative', async () => {
        const invoice = await invoiceService.createInvoice([
            { description: 'Item C', quantity: 1, unitPrice: 100.00 }
        ]);

        await expect(paymentService.processPayment(invoice.id, 0, PaymentMethod.CASH, 'R1'))
            .rejects.toThrow('Payment amount must be greater than zero.');

        await expect(paymentService.processPayment(invoice.id, -50, PaymentMethod.CASH, 'R2'))
            .rejects.toThrow('Payment amount must be greater than zero.');
    });

    it('should throw error if invoice does not exist', async () => {
        await expect(paymentService.processPayment('invalid-id', 100, PaymentMethod.CASH, 'R1'))
            .rejects.toThrow('Invoice with ID invalid-id not found.');
    });
});
