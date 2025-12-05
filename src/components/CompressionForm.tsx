import React, { useState } from 'react';

interface CompressionFormProps {
  onSubmit: (percentage: number) => void;
  isLoading: boolean;
  fileSelected: boolean;
}

export const CompressionForm: React.FC<CompressionFormProps> = ({ onSubmit, isLoading, fileSelected }) => {
  const [percentage, setPercentage] = useState(50);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fileSelected && !isLoading) {
      onSubmit(percentage);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="compression-form">
      <h2>⚙️ Compression Settings</h2>
      <div className="form-group">
        <label htmlFor="compression">Compression Level: <strong>{percentage}%</strong></label>
        <input id="compression" type="range" min="10" max="90" step="5" value={percentage} onChange={(e) => setPercentage(Number(e.target.value))} disabled={isLoading || !fileSelected} aria-label="Compression percentage slider" />
        <div className="compression-info">
          <p>{percentage < 30 && '🔥 Aggressive compression'}{percentage >= 30 && percentage < 50 && '⚖️ Balanced'}{percentage >= 50 && percentage < 70 && '✨ High quality'}{percentage >= 70 && '🎬 Maximum quality'}</p>
        </div>
      </div>
      <button type="submit" disabled={isLoading || !fileSelected} className="submit-btn" aria-busy={isLoading}>
        {isLoading ? <>🔄 Compressing...</> : '🚀 Start Compression'}
      </button>
    </form>
  );
};
