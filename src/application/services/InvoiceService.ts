import { IInvoiceRepository } from '../../domain/interfaces/IInvoiceRepository';
import { ITaxCalculator } from '../../domain/interfaces/ITaxCalculator';
import { Invoice, InvoiceItem } from '../../domain/entities/Invoice';
import { InvoiceStatus } from '../../domain/enums/InvoiceStatus';
import { randomUUID } from 'crypto';

export class InvoiceService {
    constructor(
        private readonly invoiceRepository: IInvoiceRepository,
        private readonly taxCalculator: ITaxCalculator
    ) { }

    async createInvoice(itemsData: { description: string; quantity: number; unitPrice: number }[]): Promise<Invoice> {
        const invoiceId = randomUUID();
        const invoiceNumber = `INV-${Date.now()}`;
        let totalSubtotal = 0;

        // Create items and calculate line totals
        const items: InvoiceItem[] = itemsData.map(data => {
            const subtotal = data.quantity * data.unitPrice;
            const taxAmount = this.taxCalculator.calculateTax(subtotal);
            const totalAmount = Number((subtotal + taxAmount).toFixed(2));

            totalSubtotal += subtotal;

            return new InvoiceItem(
                randomUUID(),
                data.description,
                data.quantity,
                data.unitPrice,
                subtotal,
                taxAmount,
                totalAmount
            );
        });

        // We can calculate total tax and total amount based on the sum of item taxes or the total subtotal.
        // Let's use total subtotal to calculate invoice-level tax to avoid rounding discrepancies.
        const invoiceTax = this.taxCalculator.calculateTax(totalSubtotal);
        const invoiceTotal = Number((totalSubtotal + invoiceTax).toFixed(2));

        const initialStatus = invoiceTotal === 0 ? InvoiceStatus.PAID : InvoiceStatus.PENDING;

        const invoice = new Invoice(
            invoiceId,
            invoiceNumber,
            new Date(),
            items,
            totalSubtotal,
            invoiceTax,
            invoiceTotal,
            invoiceTotal, // total amount
            initialStatus
        );

        await this.invoiceRepository.save(invoice);
        return invoice;
    }

    async getInvoice(id: string): Promise<Invoice | null> {
        return this.invoiceRepository.findById(id);
    }
}
