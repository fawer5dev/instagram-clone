import { useState, useRef } from 'react';
import { FiX, FiImage } from 'react-icons/fi';
import { postService } from '../services/postService';
import { useAuth } from '../context/AuthContext';

const CreatePostModal = ({ onClose, onPostCreated }) => {
  const { user } = useAuth();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Validate file type
      if (!selectedFile.type.startsWith('image/')) {
        setError('Please select an image file');
        return;
      }
      // Validate file size (10MB max)
      if (selectedFile.size > 10 * 1024 * 1024) {
        setError('Image must be less than 10MB');
        return;
      }
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setError('');
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      setError('Please select an image');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await postService.createPost(file, caption);
      if (onPostCreated) {
        onPostCreated(data.post);
      }
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type.startsWith('image/')) {
      setFile(droppedFile);
      setPreview(URL.createObjectURL(droppedFile));
      setError('');
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-ig-border">
          <button onClick={onClose} className="text-xl">
            <FiX />
          </button>
          <h2 className="font-semibold">Create new post</h2>
          <button
            onClick={handleSubmit}
            disabled={!file || loading}
            className="text-ig-primary font-semibold disabled:opacity-50"
          >
            {loading ? 'Sharing...' : 'Share'}
          </button>
        </div>

        {/* Content */}
        <div className="min-h-[400px]">
          {!preview ? (
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              className="h-[400px] flex flex-col items-center justify-center gap-4 p-8"
            >
              <FiImage className="text-6xl text-gray-300" />
              <p className="text-xl">Drag photos here</p>
              <button
                onClick={() => fileInputRef.current.click()}
                className="btn-primary"
              >
                Select from computer
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          ) : (
            <div className="flex flex-col md:flex-row">
              {/* Image Preview */}
              <div className="md:w-1/2 bg-black flex items-center justify-center">
                <img
                  src={preview}
                  alt="Preview"
                  className="max-h-[400px] w-full object-contain"
                />
              </div>

              {/* Caption */}
              <div className="md:w-1/2 p-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-gray-200"></div>
                  <span className="font-semibold text-sm">{user?.username}</span>
                </div>
                <textarea
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Write a caption..."
                  maxLength={2200}
                  className="w-full h-40 resize-none border-none focus:outline-none text-sm"
                />
                <p className="text-xs text-gray-400 text-right">
                  {caption.length}/2,200
                </p>
                <button
                  onClick={() => {
                    setFile(null);
                    setPreview(null);
                  }}
                  className="mt-4 text-sm text-ig-error"
                >
                  Remove image
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="px-4 py-2 bg-red-50 text-ig-error text-sm text-center">
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default CreatePostModal;
