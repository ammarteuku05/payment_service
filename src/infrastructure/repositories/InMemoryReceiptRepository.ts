import { IReceiptRepository } from '../../domain/interfaces/IReceiptRepository';
import { Receipt } from '../../domain/entities/Receipt';

export class InMemoryReceiptRepository implements IReceiptRepository {
    private receipts: Map<string, Receipt> = new Map();

    async save(receipt: Receipt): Promise<void> {
        this.receipts.set(receipt.id, receipt);
    }

    async findById(id: string): Promise<Receipt | null> {
        return this.receipts.get(id) || null;
    }

    async findByPaymentId(paymentId: string): Promise<Receipt | null> {
        return Array.from(this.receipts.values()).find(r => r.paymentId === paymentId) || null;
    }
}
