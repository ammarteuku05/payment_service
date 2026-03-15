import { InMemoryPaymentRepository } from '../../src/infrastructure/repositories/InMemoryPaymentRepository';
import { Payment } from '../../src/domain/entities/Payment';
import { PaymentMethod } from '../../src/domain/enums/PaymentMethod';
import { PaymentStatus } from '../../src/domain/enums/PaymentStatus';

describe('InMemoryPaymentRepository', () => {
    let repository: InMemoryPaymentRepository;

    beforeEach(() => {
        repository = new InMemoryPaymentRepository();
    });

    it('should save and find payment by id', async () => {
        const payment = new Payment(
            'pay-1',
            'inv-1',
            PaymentMethod.CASH,
            100,
            new Date(),
            'ref-1',
            PaymentStatus.SUCCESS
        );

        await repository.save(payment);

        const found = await repository.findById('pay-1');
        expect(found).not.toBeNull();
        expect(found?.id).toBe('pay-1');

        const notFound = await repository.findById('invalid');
        expect(notFound).toBeNull();
    });

    it('should find payments by invoice id', async () => {
        const payment1 = new Payment('pay-1', 'inv-1', PaymentMethod.CASH, 100, new Date(), 'ref-1', PaymentStatus.SUCCESS);
        const payment2 = new Payment('pay-2', 'inv-1', PaymentMethod.CASH, 50, new Date(), 'ref-2', PaymentStatus.SUCCESS);
        const payment3 = new Payment('pay-3', 'inv-2', PaymentMethod.CASH, 200, new Date(), 'ref-3', PaymentStatus.SUCCESS);

        await repository.save(payment1);
        await repository.save(payment2);
        await repository.save(payment3);

        const found = await repository.findByInvoiceId('inv-1');
        expect(found.length).toBe(2);
        expect(found.map(p => p.id)).toContain('pay-1');
        expect(found.map(p => p.id)).toContain('pay-2');

        const notFound = await repository.findByInvoiceId('invalid');
        expect(notFound.length).toBe(0);
    });
});
