export type ResponseWrapper<T> = {
  status: number;
  duration: number;
  body: T;
};
