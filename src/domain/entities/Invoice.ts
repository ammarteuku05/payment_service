import { InvoiceStatus } from '../enums/InvoiceStatus';

export class InvoiceItem {
    constructor(
        public id: string,
        public description: string,
        public quantity: number,
        public unitPrice: number,
        public subtotal: number,
        public taxAmount: number,
        public totalAmount: number
    ) { }
}

export class Invoice {
    constructor(
        public id: string,
        public invoiceNumber: string,
        public invoiceDate: Date,
        public items: InvoiceItem[],
        public subtotal: number,
        public totalTax: number,
        public totalAmount: number,
        public outstandingAmount: number,
        public status: InvoiceStatus
    ) { }

    addPayment(amount: number): void {
        this.outstandingAmount -= amount;
        this.updateStatus();
    }

    private updateStatus(): void {
        if (this.outstandingAmount <= 0) {
            this.status = InvoiceStatus.PAID;
        } else if (this.outstandingAmount < this.totalAmount) {
            this.status = InvoiceStatus.PARTIALLY_PAID;
        } else {
            this.status = InvoiceStatus.PENDING;
        }
    }
}
