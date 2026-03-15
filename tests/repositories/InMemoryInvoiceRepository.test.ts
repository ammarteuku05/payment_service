import { InMemoryInvoiceRepository } from '../../src/infrastructure/repositories/InMemoryInvoiceRepository';
import { Invoice, InvoiceItem } from '../../src/domain/entities/Invoice';
import { InvoiceStatus } from '../../src/domain/enums/InvoiceStatus';

describe('InMemoryInvoiceRepository', () => {
    let repository: InMemoryInvoiceRepository;

    beforeEach(() => {
        repository = new InMemoryInvoiceRepository();
    });

    it('should save and find invoice by id', async () => {
        const invoice = new Invoice(
            'inv-1',
            'INV-001',
            new Date(),
            [],
            100,
            7,
            107,
            107,
            InvoiceStatus.PENDING
        );

        await repository.save(invoice);

        const found = await repository.findById('inv-1');
        expect(found).not.toBeNull();
        expect(found?.id).toBe('inv-1');

        const notFound = await repository.findById('invalid');
        expect(notFound).toBeNull();
    });

    it('should update invoice', async () => {
        const invoice = new Invoice(
            'inv-2',
            'INV-002',
            new Date(),
            [],
            100,
            7,
            107,
            107,
            InvoiceStatus.PENDING
        );

        await repository.save(invoice);

        invoice.addPayment(50);
        await repository.update(invoice);

        const found = await repository.findById('inv-2');
        expect(found?.outstandingAmount).toBe(57);
    });
});
