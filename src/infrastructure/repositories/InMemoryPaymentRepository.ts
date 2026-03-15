import { IPaymentRepository } from '../../domain/interfaces/IPaymentRepository';
import { Payment } from '../../domain/entities/Payment';

export class InMemoryPaymentRepository implements IPaymentRepository {
    private payments: Map<string, Payment> = new Map();

    async save(payment: Payment): Promise<void> {
        this.payments.set(payment.id, payment);
    }

    async findById(id: string): Promise<Payment | null> {
        return this.payments.get(id) || null;
    }

    async findByInvoiceId(invoiceId: string): Promise<Payment[]> {
        return Array.from(this.payments.values()).filter(p => p.invoiceId === invoiceId);
    }
}
