export class ReceiptItem {
    constructor(
        public invoiceItemId: string,
        public amountAllocated: number
    ) { }
}

export class Receipt {
    constructor(
        public id: string,
        public paymentId: string,
        public invoiceId: string,
        public receiptNumber: string,
        public receiptDate: Date,
        public totalPaid: number,
        public remainingBalance: number,
        public items: ReceiptItem[]
    ) { }
}
