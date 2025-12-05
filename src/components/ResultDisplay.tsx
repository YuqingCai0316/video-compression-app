import React from 'react';
import { CompressionResponse } from '../types';

interface ResultDisplayProps {
  result: CompressionResponse | null;
  error: string | null;
  fileName: string | null;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, error, fileName }) => {
  if (!result && !error) return null;

  return (
    <div className={`result-section ${error ? 'error' : 'success'}`}>
      <h2>{error ? '❌ Error' : '✅ Success'}</h2>
      {error ? (
        <div className="error-message" role="alert">
          <p><strong>Error:</strong> {error}</p>
        </div>
      ) : (
        <div className="success-message" role="status">
          <p><strong>📄 File:</strong> {fileName}</p>
          {result?.job_id && <p><strong>🔖 Job ID:</strong> <code>{result.job_id}</code></p>}
          {result?.status && <p><strong>📊 Status:</strong> {result.status}</p>}
          {result?.message && <p><strong>💬 Message:</strong> {result.message}</p>}
        </div>
      )}
    </div>
  );
};
