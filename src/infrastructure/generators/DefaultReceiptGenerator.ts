import { IReceiptGenerator } from '../../domain/interfaces/IReceiptGenerator';
import { Invoice } from '../../domain/entities/Invoice';
import { Payment } from '../../domain/entities/Payment';
import { Receipt, ReceiptItem } from '../../domain/entities/Receipt';
import { randomUUID } from 'crypto';

export class DefaultReceiptGenerator implements IReceiptGenerator {
    generate(invoice: Invoice, payment: Payment): Receipt {
        const receiptId = randomUUID();
        const receiptNumber = `RCPT-${Date.now()}`;

        const items: ReceiptItem[] = invoice.items.map(item => new ReceiptItem(item.id, 0));

        return new Receipt(
            receiptId,
            payment.id,
            invoice.id,
            receiptNumber,
            new Date(),
            payment.amount,
            invoice.outstandingAmount,
            items
        );
    }
}
