/**
 * Measures the execution time of an asynchronous function.
 *
 * @param fn - The asynchronous function to time.
 * @returns {Promise<{ result: T; duration: number }>}
 *   A Promise that resolves to an object containing:
 *   - `result`: The value returned by the async function
 *   - `duration`: The time taken to execute the function, in milliseconds.
 */
export const timerAsync = async <T>(
  fn: () => Promise<T>
): Promise<{ result: T; duration: number }> => {
  const start = performance.now();
  const result = await fn();
  const end = performance.now();

  return {
    result,
    duration: end - start,
  };
};
