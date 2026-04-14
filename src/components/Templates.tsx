import React, { useState } from 'react';
import { Plus, Edit, Trash2, Copy, FileText, Shuffle, Wand2, Eye } from 'lucide-react';
import { EmailTemplate } from '../types/email';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { RandomizationService } from '../services/randomizationService';

const Templates: React.FC = () => {
  const [templates, setTemplates] = useLocalStorage<EmailTemplate[]>('email-templates', []);
  const [showModal, setShowModal] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<EmailTemplate | null>(null);
  const [showPlaceholders, setShowPlaceholders] = useState(false);
  const [previewText, setPreviewText] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    body: '',
    subjectVariations: [''],
    bodyVariations: [''],
    attachmentTemplates: []
  });

  const handleCreateTemplate = () => {
    const newTemplate: EmailTemplate = {
      id: Date.now().toString(),
      name: formData.name,
      subject: formData.subject,
      body: formData.body,
      subjectVariations: formData.subjectVariations.filter(v => v.trim()),
      bodyVariations: formData.bodyVariations.filter(v => v.trim()),
      attachmentTemplates: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    setTemplates([...templates, newTemplate]);
    setShowModal(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      subject: '',
      body: '',
      subjectVariations: [''],
      bodyVariations: [''],
      attachmentTemplates: []
    });
    setEditingTemplate(null);
  };

  const insertPlaceholder = (placeholder: string) => {
    // Insert placeholder at cursor position in the currently focused field
    const activeElement = document.activeElement as HTMLTextAreaElement | HTMLInputElement;
    if (activeElement && (activeElement.tagName === 'TEXTAREA' || activeElement.tagName === 'INPUT')) {
      const start = activeElement.selectionStart || 0;
      const end = activeElement.selectionEnd || 0;
      const value = activeElement.value;
      const newValue = value.substring(0, start) + placeholder + value.substring(end);
      
      // Update the appropriate form field
      if (activeElement.name === 'subject') {
        setFormData({ ...formData, subject: newValue });
      } else if (activeElement.name === 'body') {
        setFormData({ ...formData, body: newValue });
      }
      
      // Set cursor position after the inserted placeholder
      setTimeout(() => {
        activeElement.setSelectionRange(start + placeholder.length, start + placeholder.length);
        activeElement.focus();
      }, 0);
    }
  };

  const generatePreview = () => {
    const processedSubject = RandomizationService.processText(formData.subject);
    const processedBody = RandomizationService.processText(formData.body);
    setPreviewText(`Subject: ${processedSubject}\n\n${processedBody}`);
  };

  const addVariation = (type: 'subject' | 'body') => {
    if (type === 'subject') {
      setFormData({
        ...formData,
        subjectVariations: [...formData.subjectVariations, '']
      });
    } else {
      setFormData({
        ...formData,
        bodyVariations: [...formData.bodyVariations, '']
      });
    }
  };

  const updateVariation = (type: 'subject' | 'body', index: number, value: string) => {
    if (type === 'subject') {
      const newVariations = [...formData.subjectVariations];
      newVariations[index] = value;
      setFormData({ ...formData, subjectVariations: newVariations });
    } else {
      const newVariations = [...formData.bodyVariations];
      newVariations[index] = value;
      setFormData({ ...formData, bodyVariations: newVariations });
    }
  };

  const deleteTemplate = (id: string) => {
    setTemplates(templates.filter(t => t.id !== id));
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Email Templates</h1>
          <p className="text-gray-600">Create and manage your email templates with randomization</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>New Template</span>
        </button>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <div key={template.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{template.name}</h3>
                  <p className="text-sm text-gray-600">
                    {template.subjectVariations.length} subject variations
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <button className="p-1 text-gray-400 hover:text-gray-600">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="p-1 text-gray-400 hover:text-gray-600">
                  <Copy className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => deleteTemplate(template.id)}
                  className="p-1 text-gray-400 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Subject</p>
                <p className="text-sm text-gray-600 truncate">{template.subject}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Body Preview</p>
                <p className="text-sm text-gray-600 line-clamp-3">{template.body}</p>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Shuffle className="h-4 w-4" />
                  <span>{template.bodyVariations.length} variations</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Template Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Create Email Template</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Template Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter template name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject Line
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter subject line"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject Variations (for randomization)
                </label>
                {formData.subjectVariations.map((variation, index) => (
                  <div key={index} className="flex items-center space-x-2 mb-2">
                    <input
                      type="text"
                      value={variation}
                      onChange={(e) => updateVariation('subject', index, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter subject variation"
                    />
                  </div>
                ))}
                <button
                  onClick={() => addVariation('subject')}
                  className="text-blue-600 hover:text-blue-700 text-sm flex items-center space-x-1"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Variation</span>
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Body
                </label>
                <textarea
                  name="body"
                  value={formData.body}
                  onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                  rows={8}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter email body content"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Body Variations (for randomization)
                </label>
                {formData.bodyVariations.map((variation, index) => (
                  <div key={index} className="mb-2">
                    <textarea
                      value={variation}
                      onChange={(e) => updateVariation('body', index, e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter body variation"
                    />
                  </div>
                ))}
                <button
                  onClick={() => addVariation('body')}
                  className="text-blue-600 hover:text-blue-700 text-sm flex items-center space-x-1"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Variation</span>
                </button>
              </div>

              {/* Randomization Placeholders */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-medium text-gray-700">
                    Randomization Placeholders
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowPlaceholders(!showPlaceholders)}
                    className="text-blue-600 hover:text-blue-700 text-sm flex items-center space-x-1"
                  >
                    <Wand2 className="h-4 w-4" />
                    <span>{showPlaceholders ? 'Hide' : 'Show'} Placeholders</span>
                  </button>
                </div>
                
                {showPlaceholders && (
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
                      {RandomizationService.getAvailablePlaceholders().map((placeholder) => (
                        <button
                          key={placeholder}
                          type="button"
                          onClick={() => insertPlaceholder(placeholder)}
                          className="text-left p-2 text-xs bg-white border border-gray-200 rounded hover:bg-blue-50 hover:border-blue-300 transition-colors"
                          title={RandomizationService.getPlaceholderDescription(placeholder)}
                        >
                          <code className="text-blue-600">{placeholder}</code>
                          <div className="text-gray-500 text-xs mt-1">
                            {RandomizationService.getPlaceholderDescription(placeholder)}
                          </div>
                        </button>
                      ))}
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        type="button"
                        onClick={generatePreview}
                        className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 flex items-center space-x-1"
                      >
                        <Eye className="h-4 w-4" />
                        <span>Generate Preview</span>
                      </button>
                    </div>
                    
                    {previewText && (
                      <div className="mt-4 p-3 bg-white border border-gray-200 rounded">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Preview with Random Data:</h4>
                        <pre className="text-sm text-gray-600 whitespace-pre-wrap">{previewText}</pre>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateTemplate}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Create Template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Templates;