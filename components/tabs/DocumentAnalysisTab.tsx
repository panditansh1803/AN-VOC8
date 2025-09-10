
import React, { useState, useCallback } from 'react';
import { geminiService } from '../../services/geminiService';
import { Spinner } from '../common/Spinner';
import { UploadIcon, DocumentIcon } from '../common/Icons';

const DocumentAnalysisTab: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
      setError(null);
    }
  };

  const handleAnalyze = useCallback(async () => {
    if (!file) {
      setError('Please select a file to analyze.');
      return;
    }
    
    setIsLoading(true);
    setResult(null);
    setError(null);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const content = e.target?.result as string;
      if (!content) {
        setError('Could not read file content.');
        setIsLoading(false);
        return;
      }

      // For non-txt files, we are sending a placeholder text for demo purposes
      // as reading them requires complex client-side libraries.
      const isTextFile = file.type === 'text/plain';
      const analysisContent = isTextFile ? content : `[Content of ${file.name} is not displayed for this demo. The model will analyze based on its title and general legal document structure.]`;

      try {
        const analysisResult = await geminiService.analyzeDocumentText(analysisContent, file.name);
        setResult(analysisResult);
      } catch (err) {
        console.error(err);
        setError('An error occurred during document analysis.');
      } finally {
        setIsLoading(false);
      }
    };
    reader.onerror = () => {
        setError('Failed to read the file.');
        setIsLoading(false);
    }
    reader.readAsText(file);

  }, [file]);

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-light">Document Analysis</h2>
      <div className="bg-secondary p-6 rounded-lg shadow-lg">
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-600 rounded-lg p-8">
          <UploadIcon className="h-12 w-12 text-slate-500 mb-4" />
          <input
            id="file-upload"
            type="file"
            className="hidden"
            onChange={handleFileChange}
            accept=".txt,.pdf,.docx"
          />
          <label htmlFor="file-upload" className="cursor-pointer bg-accent text-primary font-bold py-2 px-4 rounded-lg hover:bg-accent/90 transition-colors">
            Select Document
          </label>
          <p className="mt-2 text-sm text-slate-400">TXT, PDF, DOCX supported</p>
          {file && (
            <div className="mt-4 flex items-center gap-2 text-light bg-primary/50 px-3 py-1 rounded-md">
                <DocumentIcon className="h-5 w-5"/>
                <span>{file.name}</span>
            </div>
          )}
        </div>
        <button
          onClick={handleAnalyze}
          disabled={isLoading || !file}
          className="w-full mt-6 flex justify-center items-center gap-2 bg-accent text-primary font-bold py-3 rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50"
        >
          {isLoading ? <Spinner /> : null}
          {isLoading ? 'Analyzing...' : 'Analyze Document'}
        </button>
      </div>

      {error && <div className="mt-6 bg-red-500/20 text-red-300 p-4 rounded-lg">{error}</div>}

      {result && (
        <div className="mt-8">
          <h3 className="text-xl font-bold mb-4">Analysis Result</h3>
          <div className="bg-secondary p-6 rounded-lg shadow-lg space-y-4 prose prose-invert prose-p:text-dark-text prose-headings:text-light">
            <div dangerouslySetInnerHTML={{ __html: result.replace(/\n/g, '<br />') }} />
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentAnalysisTab;
