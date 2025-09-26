
import React from 'react';
import type { Variables } from '../types';

interface ImageDisplayProps {
  images: { url: string; expression: string }[];
  isLoading: boolean;
  error: string | null;
  variables: Variables;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex items-center justify-center h-full">
    <div className="w-16 h-16 border-4 border-t-brand-primary border-base-300 rounded-full animate-spin"></div>
  </div>
);

const Placeholder: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center text-text-secondary">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mb-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      <h3 className="text-xl font-semibold">Your generated images will appear here</h3>
      <p className="mt-1 text-sm">Select your desired attributes and click "Generate Image(s)".</p>
  </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
  <div className="flex flex-col items-center justify-center h-full text-center text-red-400 p-4">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    <h3 className="text-lg font-bold">Image Generation Failed</h3>
    <p className="mt-2 text-sm max-w-md">{message}</p>
  </div>
);


const ImageDisplay: React.FC<ImageDisplayProps> = ({ images, isLoading, error, variables }) => {
  const handleDownloadAll = () => {
    images.forEach((image) => {
      const link = document.createElement('a');
      link.href = image.url;
      link.download = `${variables.sex}-${variables.age}-${variables['ethnicity/race']}-${image.expression}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };

  const hasImages = images.length > 0;

  return (
    <div className="w-full lg:w-1/2 flex flex-col gap-4">
      <div className="aspect-square w-full bg-base-200 rounded-2xl shadow-lg overflow-hidden border-2 border-base-300 transition-all duration-300">
        <div className="w-full h-full p-2 sm:p-4">
          {isLoading && <LoadingSpinner />}
          {!isLoading && error && !hasImages && <ErrorDisplay message={error} />}
          {!isLoading && !error && !hasImages && <Placeholder />}
          {!isLoading && hasImages && (
            <div className="grid grid-cols-2 gap-2 sm:gap-4 h-full overflow-y-auto">
              {images.map((image, index) => (
                <div key={index} className="relative group aspect-square">
                  <img src={image.url} alt={`Generated headshot with expression: ${image.expression}`} className="w-full h-full object-cover rounded-lg" />
                  <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white text-xs text-center p-1 rounded-b-lg truncate">
                    {image.expression.charAt(0).toUpperCase() + image.expression.slice(1)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      {hasImages && !isLoading && (
        <div className="flex flex-col gap-2">
            {error && <p className="text-sm text-red-400 text-center px-4">{error}</p>}
            <button
              onClick={handleDownloadAll}
              className="w-full bg-base-300 text-text-primary font-bold py-3 px-4 rounded-lg hover:bg-base-200 focus:outline-none focus:ring-4 focus:ring-brand-primary/50 transition-all duration-300 ease-in-out flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              Download All ({images.length})
            </button>
        </div>
      )}
    </div>
  );
};

export default ImageDisplay;
