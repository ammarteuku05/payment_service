import { Container } from './di/Container';
import { PaymentMethod } from './domain/enums/PaymentMethod';

async function main() {
    const container = Container.getInstance();

    console.log('--- Creating Invoice ---');
    // Basic Calculation
    const invoice = await container.invoiceService.createInvoice([
        { description: 'Monthly Fee', quantity: 1, unitPrice: 500.00 },
        { description: 'Activity Fee', quantity: 2, unitPrice: 25.50 }
    ]);

    console.log(`Invoice Created: ${invoice.invoiceNumber}`);
    console.log(`Subtotal: ${invoice.subtotal}`);
    console.log(`Tax (7%): ${invoice.totalTax}`);
    console.log(`Total Amount: ${invoice.totalAmount}`);
    console.log(`Outstanding Amount: ${invoice.outstandingAmount}`);
    console.log(`Status: ${invoice.status}`);

    console.log('\n--- Processing Payment 1 (Partial) ---');
    // Multi-Payment Flow
    const payment1Result = await container.paymentService.processPayment(
        invoice.id,
        300.00,
        PaymentMethod.CASH,
        'REF-001'
    );
    console.log(`Payment processed for amount: ${payment1Result.payment.amount}`);
    console.log(`New Outstanding: ${invoice.outstandingAmount}`);
    console.log(`Status: ${invoice.status}`);
    console.log(`Receipt Number: ${payment1Result.receipt.receiptNumber}`);

    console.log('\n--- Processing Payment 2 (Overpayment) ---');
    const payment2Result = await container.paymentService.processPayment(
        invoice.id,
        750.00,
        PaymentMethod.BANK_TRANSFER,
        'BTR-992'
    );
    console.log(`Payment processed for amount: ${payment2Result.payment.amount}`);
    console.log(`New Outstanding: ${invoice.outstandingAmount}`);
    console.log(`Status: ${invoice.status}`);
    console.log(`Receipt Number: ${payment2Result.receipt.receiptNumber}`);

}

main().catch(console.error);
