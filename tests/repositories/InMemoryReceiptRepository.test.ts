import { InMemoryReceiptRepository } from '../../src/infrastructure/repositories/InMemoryReceiptRepository';
import { Receipt } from '../../src/domain/entities/Receipt';

describe('InMemoryReceiptRepository', () => {
    let repository: InMemoryReceiptRepository;

    beforeEach(() => {
        repository = new InMemoryReceiptRepository();
    });

    it('should save and find receipt by id', async () => {
        const receipt = new Receipt(
            'rcpt-1',
            'pay-1',
            'inv-1',
            'RCPT-001',
            new Date(),
            100,
            0,
            []
        );

        await repository.save(receipt);

        const found = await repository.findById('rcpt-1');
        expect(found).not.toBeNull();
        expect(found?.id).toBe('rcpt-1');

        const notFound = await repository.findById('invalid');
        expect(notFound).toBeNull();
    });

    it('should find receipt by payment id', async () => {
        const receipt1 = new Receipt('rcpt-1', 'pay-1', 'inv-1', 'RCPT-001', new Date(), 100, 0, []);
        const receipt2 = new Receipt('rcpt-2', 'pay-2', 'inv-1', 'RCPT-002', new Date(), 50, 0, []);

        await repository.save(receipt1);
        await repository.save(receipt2);

        const found = await repository.findByPaymentId('pay-1');
        expect(found).not.toBeNull();
        expect(found?.id).toBe('rcpt-1');

        const notFound = await repository.findByPaymentId('invalid');
        expect(notFound).toBeNull();
    });
});
