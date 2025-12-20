import { ZodType } from 'zod';

declare global {
  namespace PlaywrightTest {
    interface Matchers<R> {
      /**
       * Custom matcher to validate an API response against a Zod schema.
       *
       * @param schema - The Zod schema to validate the response body against.
       */
      toMatchSchema(schema: ZodType): Promise<R>;
    }
  }
}
