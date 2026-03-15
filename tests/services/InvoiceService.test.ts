import { InvoiceService } from '../../src/application/services/InvoiceService';
import { InMemoryInvoiceRepository } from '../../src/infrastructure/repositories/InMemoryInvoiceRepository';
import { GstTaxCalculator } from '../../src/infrastructure/calculators/GstTaxCalculator';
import { InvoiceStatus } from '../../src/domain/enums/InvoiceStatus';

describe('InvoiceService', () => {
    let invoiceService: InvoiceService;
    let repository: InMemoryInvoiceRepository;
    let taxCalculator: GstTaxCalculator;

    beforeEach(() => {
        repository = new InMemoryInvoiceRepository();
        taxCalculator = new GstTaxCalculator();
        invoiceService = new InvoiceService(repository, taxCalculator);
    });

    it('createInvoice should correctly calculate subtotal, tax, and total', async () => {
        const itemsData = [
            { description: 'Monthly Fee', quantity: 1, unitPrice: 500.00 },
            { description: 'Activity Fee', quantity: 2, unitPrice: 25.50 }
        ];

        const invoice = await invoiceService.createInvoice(itemsData);

        expect(invoice.subtotal).toBe(551.00);
        expect(invoice.totalTax).toBe(38.57); // 551 * 0.07
        expect(invoice.totalAmount).toBe(589.57); // 551 + 38.57
        expect(invoice.outstandingAmount).toBe(589.57);
        expect(invoice.status).toBe(InvoiceStatus.PENDING);
        expect(invoice.items.length).toBe(2);

        // Verify it was saved
        const saved = await invoiceService.getInvoice(invoice.id);
        expect(saved).not.toBeNull();
        expect(saved?.id).toBe(invoice.id);
    });

    it('createInvoice should handle zero items', async () => {
        const invoice = await invoiceService.createInvoice([]);

        expect(invoice.subtotal).toBe(0);
        expect(invoice.totalTax).toBe(0);
        expect(invoice.totalAmount).toBe(0);
        expect(invoice.outstandingAmount).toBe(0);
        expect(invoice.status).toBe(InvoiceStatus.PAID); // Outstanding is 0
    });

    it('createInvoice should handle large numbers correctly', async () => {
        const itemsData = [
            { description: 'Expensive Item', quantity: 1, unitPrice: 1000000.00 }
        ];

        const invoice = await invoiceService.createInvoice(itemsData);

        expect(invoice.subtotal).toBe(1000000.00);
        expect(invoice.totalTax).toBe(70000.00);
        expect(invoice.totalAmount).toBe(1070000.00);
    });
});
