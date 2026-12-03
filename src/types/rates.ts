export interface RatesResponse {
  result: string;
  base_code: string;
  rates: Record<string, number>;
}