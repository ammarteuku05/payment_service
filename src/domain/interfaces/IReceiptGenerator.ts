import { Invoice } from '../entities/Invoice';
import { Payment } from '../entities/Payment';
import { Receipt } from '../entities/Receipt';

export interface IReceiptGenerator {
    generate(invoice: Invoice, payment: Payment): Receipt;
}
