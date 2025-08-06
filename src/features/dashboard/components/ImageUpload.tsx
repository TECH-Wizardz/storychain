import React, { useState } from 'react';
import { Upload, Button, Image, message } from 'antd';
import { PlusOutlined, DeleteOutlined, CameraOutlined } from '@ant-design/icons';
import type { UploadFile, UploadProps } from 'antd';

interface ImageUploadProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

function ImageUpload({ value, onChange, placeholder = "Upload cover image" }: ImageUploadProps) {
  const [imageUrl, setImageUrl] = useState<string>(value || '');
  const [loading, setLoading] = useState(false);

  // Simulate file upload - in real app, this would upload to your server/cloud storage
  const handleUpload = (file: File) => {
    setLoading(true);
    
    // Create a temporary URL for preview (in real app, upload to server first)
    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result as string;
      setImageUrl(url);
      onChange?.(url);
      setLoading(false);
      message.success('Cover image uploaded successfully!');
    };
    reader.readAsDataURL(file);
    
    return false; // Prevent default upload
  };

  const handleRemove = () => {
    setImageUrl('');
    onChange?.('');
  };

  const beforeUpload = (file: File) => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/webp';
    if (!isJpgOrPng) {
      message.error('You can only upload JPG/PNG/WebP files!');
      return false;
    }
    const isLt10M = file.size / 1024 / 1024 < 10;
    if (!isLt10M) {
      message.error('Image must be smaller than 10MB!');
      return false;
    }
    return true;
  };

  const uploadProps: UploadProps = {
    name: 'file',
    beforeUpload: (file) => {
      if (beforeUpload(file)) {
        handleUpload(file);
      }
      return false;
    },
    showUploadList: false,
  };

  return (
    <div className="space-y-4">
      {imageUrl ? (
        <div className="relative inline-block">
          <div className="w-48 h-72 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
            <Image
              src={imageUrl}
              alt="Cover preview"
              className="w-full h-full object-cover"
              preview={{
                mask: (
                  <div className="flex items-center justify-center text-white">
                    <CameraOutlined className="text-xl" />
                    <span className="ml-2">Preview</span>
                  </div>
                )
              }}
            />
          </div>
          <Button
            type="text"
            icon={<DeleteOutlined />}
            onClick={handleRemove}
            className="absolute -top-2 -right-2 bg-red-500 text-white hover:bg-red-600 rounded-full w-8 h-8 flex items-center justify-center shadow-lg"
            size="small"
          />
        </div>
      ) : (
        <Upload {...uploadProps}>
          <div className="w-48 h-72 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
            {loading ? (
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Uploading...</p>
              </div>
            ) : (
              <div className="text-center p-6">
                <PlusOutlined className="text-2xl text-gray-400 dark:text-gray-500 mb-2" />
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{placeholder}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  JPG, PNG, WebP up to 10MB
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                  Recommended: 400x600px
                </p>
              </div>
            )}
          </div>
        </Upload>
      )}

      {imageUrl && (
        <div className="flex gap-2">
          <Upload {...uploadProps}>
            <Button 
              icon={<CameraOutlined />}
              className="rounded-lg"
            >
              Change Image
            </Button>
          </Upload>
          <Button 
            icon={<DeleteOutlined />}
            onClick={handleRemove}
            className="rounded-lg"
          >
            Remove
          </Button>
        </div>
      )}
    </div>
  );
}

export default ImageUpload;