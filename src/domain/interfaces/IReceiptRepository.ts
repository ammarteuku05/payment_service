import { Receipt } from '../entities/Receipt';

export interface IReceiptRepository {
    save(receipt: Receipt): Promise<void>;
    findById(id: string): Promise<Receipt | null>;
    findByPaymentId(paymentId: string): Promise<Receipt | null>;
}
