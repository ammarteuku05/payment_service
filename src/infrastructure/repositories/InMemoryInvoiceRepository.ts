import { IInvoiceRepository } from '../../domain/interfaces/IInvoiceRepository';
import { Invoice } from '../../domain/entities/Invoice';

export class InMemoryInvoiceRepository implements IInvoiceRepository {
    private invoices: Map<string, Invoice> = new Map();

    async save(invoice: Invoice): Promise<void> {
        this.invoices.set(invoice.id, invoice);
    }

    async findById(id: string): Promise<Invoice | null> {
        return this.invoices.get(id) || null;
    }

    async update(invoice: Invoice): Promise<void> {
        this.invoices.set(invoice.id, invoice);
    }
}
