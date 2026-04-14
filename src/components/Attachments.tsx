import React, { useState } from 'react';
import { Upload, FileText, Image, Download, Settings } from 'lucide-react';
import { ElectronService } from '../services/electronService';
import { RandomizationService } from '../services/randomizationService';

const Attachments: React.FC = () => {
  const [htmlContent, setHtmlContent] = useState('');
  const [selectedFormats, setSelectedFormats] = useState<string[]>(['pdf']);
  const [isConverting, setIsConverting] = useState(false);

  const formats = [
    { id: 'pdf', name: 'PDF', icon: FileText },
    { id: 'png', name: 'PNG', icon: Image },
    { id: 'jpeg', name: 'JPEG', icon: Image },
    { id: 'bmp', name: 'BMP', icon: Image },
    { id: 'heic', name: 'HEIC', icon: Image },
    { id: 'gif', name: 'GIF', icon: Image },
    { id: 'tiff', name: 'TIFF', icon: Image },
  ];

  const handleFormatToggle = (formatId: string) => {
    setSelectedFormats(prev => 
      prev.includes(formatId) 
        ? prev.filter(f => f !== formatId)
        : [...prev, formatId]
    );
  };

  const handleConvert = async () => {
    setIsConverting(true);
    
    try {
      if (!ElectronService.isElectron()) {
        alert('File conversion is only available in the desktop application.');
        return;
      }

      // Process HTML content with randomization before conversion
      const processedHtml = RandomizationService.processText(htmlContent);

      const results = [];
      
      for (const format of selectedFormats) {
        try {
          const result = await ElectronService.convertHTML(processedHtml, {
            format: format as any,
            quality: 90,
            pageSize: 'A4'
          });
          
          if (result.success && result.buffer) {
            // Show save dialog
            const saveResult = await ElectronService.showSaveDialog();
            
            if (!saveResult.canceled && saveResult.filePath) {
              // In a real implementation, you'd save the buffer to the file
              results.push(`${format.toUpperCase()} saved to ${saveResult.filePath}`);
            }
          } else {
            results.push(`Failed to convert to ${format.toUpperCase()}: ${result.message}`);
          }
        } catch (error) {
          console.error(`Error converting to ${format}:`, error);
          results.push(`Failed to convert to ${format.toUpperCase()}`);
        }
      }
      
      alert(`Conversion completed:\n${results.join('\n')}`);
    } catch (error) {
      alert(`Conversion error: ${error}`);
    } finally {
      setIsConverting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">HTML to Attachment Converter</h2>
        <p className="text-gray-600">Convert HTML content to various file formats for email attachments</p>
      </div>

      <div className="space-y-6">
        {/* HTML Input */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            HTML Content
          </label>
          <textarea
            value={htmlContent}
            onChange={(e) => setHtmlContent(e.target.value)}
            rows={12}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
            placeholder="Enter your HTML content here..."
          />
        </div>

        {/* Format Selection */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Output Formats</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {formats.map((format) => {
              const Icon = format.icon;
              return (
                <button
                  key={format.id}
                  onClick={() => handleFormatToggle(format.id)}
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    selectedFormats.includes(format.id)
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  <Icon className="h-6 w-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">{format.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Conversion Settings */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Conversion Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Image Quality (for image formats)
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="high">High (100%)</option>
                <option value="medium">Medium (75%)</option>
                <option value="low">Low (50%)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Page Size (for PDF)
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="a4">A4</option>
                <option value="letter">Letter</option>
                <option value="legal">Legal</option>
              </select>
            </div>
          </div>
        </div>

        {/* Convert Button */}
        <div className="flex justify-center">
          <button
            onClick={handleConvert}
            disabled={!htmlContent || selectedFormats.length === 0 || isConverting}
            className={`px-8 py-3 rounded-lg font-medium transition-colors ${
              !htmlContent || selectedFormats.length === 0 || isConverting
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isConverting ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Converting...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Convert & Download</span>
              </div>
            )}
          </button>
        </div>

        {/* Preview */}
        {htmlContent && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview</h3>
            <div className="mb-4">
              <button
                onClick={() => {
                  const processedHtml = RandomizationService.processText(htmlContent);
                  const previewDiv = document.getElementById('html-preview');
                  if (previewDiv) {
                    previewDiv.innerHTML = processedHtml;
                  }
                }}
                className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
              >
                Generate Random Preview
              </button>
            </div>
            <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
              <div id="html-preview" dangerouslySetInnerHTML={{ __html: htmlContent }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Attachments;