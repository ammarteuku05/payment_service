import { Payment } from '../entities/Payment';

export interface IPaymentRepository {
    save(payment: Payment): Promise<void>;
    findById(id: string): Promise<Payment | null>;
    findByInvoiceId(invoiceId: string): Promise<Payment[]>;
}
