import { ITaxCalculator } from '../../domain/interfaces/ITaxCalculator';

export class GstTaxCalculator implements ITaxCalculator {
    private static GST_RATE = 0.07; // 7% GST

    calculateTax(subtotal: number): number {
        return Number((subtotal * GstTaxCalculator.GST_RATE).toFixed(2));
    }
}
