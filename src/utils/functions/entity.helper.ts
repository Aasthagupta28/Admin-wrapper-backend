export const ENTITY_TRANSFORMER = {
  decimalTransformer: {
    to: (value: number | string | null): string | null => {
      return value !== null && value !== undefined ? value.toString() : null
    },
    from: (value: string | null): number | null => {
      return value !== null && value !== undefined ? parseFloat(value) : null
    }
  },

  dateTransformer: {
    to: (value: Date | null): string | null => {
      return value ? value.toISOString() : null
    },
    from: (value: string | null): Date | null => {
      return value ? new Date(value) : null
    }
  }

  // Add more common transformers for other data types as needed
}
