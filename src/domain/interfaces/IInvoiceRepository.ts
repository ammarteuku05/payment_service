import { Invoice } from '../entities/Invoice';

export interface IInvoiceRepository {
    save(invoice: Invoice): Promise<void>;
    findById(id: string): Promise<Invoice | null>;
    update(invoice: Invoice): Promise<void>;
}
