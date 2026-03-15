import { GstTaxCalculator } from '../infrastructure/calculators/GstTaxCalculator';
import { DefaultReceiptGenerator } from '../infrastructure/generators/DefaultReceiptGenerator';
import { InMemoryInvoiceRepository } from '../infrastructure/repositories/InMemoryInvoiceRepository';
import { InMemoryPaymentRepository } from '../infrastructure/repositories/InMemoryPaymentRepository';
import { InMemoryReceiptRepository } from '../infrastructure/repositories/InMemoryReceiptRepository';
import { InvoiceService } from '../application/services/InvoiceService';
import { PaymentService } from '../application/services/PaymentService';

export class Container {
    private static instance: Container;

    public invoiceService: InvoiceService;
    public paymentService: PaymentService;

    private constructor() {
        //Abstractions
        const taxCalculator = new GstTaxCalculator();
        const receiptGenerator = new DefaultReceiptGenerator();

        // Repositories
        const invoiceRepository = new InMemoryInvoiceRepository();
        const paymentRepository = new InMemoryPaymentRepository();
        const receiptRepository = new InMemoryReceiptRepository();

        // Services
        this.invoiceService = new InvoiceService(invoiceRepository, taxCalculator);

        this.paymentService = new PaymentService(
            invoiceRepository,
            paymentRepository,
            receiptRepository,
            receiptGenerator
        );
    }

    public static getInstance(): Container {
        if (!Container.instance) {
            Container.instance = new Container();
        }
        return Container.instance;
    }
}
