import React, { useState } from 'react';
import { VideoUploader } from './components/VideoUploader';
import { CompressionForm } from './components/CompressionForm';
import { ResultDisplay } from './components/ResultDisplay';
import { CompressionState } from './types';
import './App.css';

function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [state, setState] = useState<CompressionState>({
    isLoading: false,
    error: null,
    result: null,
    fileName: null,
  });

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setState({ isLoading: false, error: null, result: null, fileName: file.name });
  };

  const handleCompressionSubmit = async (percentage: number) => {
    if (!selectedFile) {
      setState(prev => ({ ...prev, error: 'Please select a video file first' }));
      return;
    }

    setState(prev => ({ ...prev, isLoading: true, error: null, result: null }));

    try {
      const formData = new FormData();
      formData.append('video', selectedFile);
      formData.append('compression_percentage', percentage.toString());

      const response = await fetch('/.netlify/functions/compress-video', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }

      setState(prev => ({ ...prev, isLoading: false, result: data }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'An error occurred. Please try again.',
      }));
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>🎬 Video Compression Studio</h1>
        <p>Compress your videos efficiently and maintain quality</p>
      </header>

      <main role="main">
        <VideoUploader onFileSelect={handleFileSelect} disabled={state.isLoading} selectedFileName={state.fileName || undefined} />
        <CompressionForm onSubmit={handleCompressionSubmit} isLoading={state.isLoading} fileSelected={selectedFile !== null} />
        <ResultDisplay result={state.result} error={state.error} fileName={state.fileName} />
      </main>

      <footer>
        <p>&copy; 2024 Video Compression App. Powered by <strong>APIHub</strong>.</p>
      </footer>
    </div>
  );
}

export default App;
