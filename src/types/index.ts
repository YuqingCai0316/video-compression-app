export interface CompressionRequest {
  compressionPercentage: number;
}

export interface CompressionResponse {
  job_id?: string;
  status?: string;
  message?: string;
  error?: string;
}

export interface CompressionState {
  isLoading: boolean;
  error: string | null;
  result: CompressionResponse | null;
  fileName: string | null;
}
