import { describe, it, expect } from 'vitest';
import { cartValidationsGenerateRun } from './cart_validations_generate_run';
import { CartValidationsGenerateRunResult } from "../generated/api";

describe('cart checkout validation function', () => {
  it('returns an error when cases and singles exceed 500 bottles', () => {
    const result = cartValidationsGenerateRun({
      cart: {
        lines: [
          {
            quantity: 42,
            merchandise: {
              __typename: "ProductVariant",
              id: "gid://shopify/ProductVariant/12",
              sku: "WINE-12X",
              title: "Case",
              product: { title: "Wine" }
            }
          }
        ]
      }
    } as any);
    const expected: CartValidationsGenerateRunResult = {
      operations: [
        {
          validationAdd: {
            errors: [
              {
                message: "You're trying to buy 504 bottles (including cases) for 'Wine', but only 500 are in stock. Reduce singles or cases to proceed.",
                target: "$.cart"
              }
            ]
          }
        }
      ]
    };

    expect(result).toEqual(expected);
  });

  it('returns no errors when quantity is one', () => {
    const result = cartValidationsGenerateRun({
      cart: {
        lines: [
          {
            quantity: 1
          }
        ]
      }
    });
    const expected: CartValidationsGenerateRunResult = {
      operations: [
        {
          validationAdd: {
            errors: []
          }
        }
      ]
    };

    expect(result).toEqual(expected);
  });
});