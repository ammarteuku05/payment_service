import { GstTaxCalculator } from '../../src/infrastructure/calculators/GstTaxCalculator';

describe('GstTaxCalculator', () => {
    let calculator: GstTaxCalculator;

    beforeEach(() => {
        calculator = new GstTaxCalculator();
    });

    it('should calculate 7% GST correctly', () => {
        const subtotal = 551.00;
        const expectedTax = 38.57; // 551 * 0.07 = 38.57
        expect(calculator.calculateTax(subtotal)).toBe(expectedTax);
    });

    it('should handle zero subtotal', () => {
        expect(calculator.calculateTax(0)).toBe(0);
    });
});
