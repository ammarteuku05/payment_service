import { IInvoiceRepository } from '../../domain/interfaces/IInvoiceRepository';
import { IPaymentRepository } from '../../domain/interfaces/IPaymentRepository';
import { IReceiptRepository } from '../../domain/interfaces/IReceiptRepository';
import { IReceiptGenerator } from '../../domain/interfaces/IReceiptGenerator';
import { Payment } from '../../domain/entities/Payment';
import { PaymentMethod } from '../../domain/enums/PaymentMethod';
import { PaymentStatus } from '../../domain/enums/PaymentStatus';
import { Receipt } from '../../domain/entities/Receipt';
import { randomUUID } from 'crypto';

export class PaymentService {
    constructor(
        private readonly invoiceRepository: IInvoiceRepository,
        private readonly paymentRepository: IPaymentRepository,
        private readonly receiptRepository: IReceiptRepository,
        private readonly receiptGenerator: IReceiptGenerator
    ) { }

    async processPayment(
        invoiceId: string,
        amount: number,
        paymentMethod: PaymentMethod,
        referenceNumber: string
    ): Promise<{ payment: Payment; receipt: Receipt }> {
        if (amount <= 0) {
            throw new Error("Payment amount must be greater than zero.");
        }

        const invoice = await this.invoiceRepository.findById(invoiceId);
        if (!invoice) {
            throw new Error(`Invoice with ID ${invoiceId} not found.`);
        }

        const payment = new Payment(
            randomUUID(),
            invoice.id,
            paymentMethod,
            amount,
            new Date(),
            referenceNumber,
            PaymentStatus.SUCCESS
        );
        await this.paymentRepository.save(payment);

        invoice.addPayment(amount);
        await this.invoiceRepository.update(invoice);

        const receipt = this.receiptGenerator.generate(invoice, payment);
        await this.receiptRepository.save(receipt);

        return { payment, receipt };
    }
}
