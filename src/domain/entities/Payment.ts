import { PaymentMethod } from '../enums/PaymentMethod';
import { PaymentStatus } from '../enums/PaymentStatus';

export class Payment {
    constructor(
        public id: string,
        public invoiceId: string,
        public paymentMethod: PaymentMethod,
        public amount: number,
        public paymentDate: Date,
        public referenceNumber: string,
        public status: PaymentStatus
    ) { }
}
