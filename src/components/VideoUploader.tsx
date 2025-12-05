import React from 'react';

interface VideoUploaderProps {
  onFileSelect: (file: File) => void;
  disabled: boolean;
  selectedFileName?: string;
}

export const VideoUploader: React.FC<VideoUploaderProps> = ({ onFileSelect, disabled, selectedFileName }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      if (file.type.startsWith('video/')) {
        onFileSelect(file);
      } else {
        alert('Please select a valid video file');
        e.target.value = '';
      }
    }
  };

  return (
    <div className="uploader-section">
      <h2>📁 Select Video File</h2>
      <div className="file-input-wrapper">
        <input type="file" accept="video/*" onChange={handleFileChange} disabled={disabled} id="video-input" aria-label="Video file input" />
        <label htmlFor="video-input" className="file-label">{selectedFileName ? `✓ ${selectedFileName}` : 'Choose video file...'}</label>
      </div>
      <p className="help-text">Supported: MP4, WebM, AVI, MOV, MKV, FLV</p>
    </div>
  );
};
