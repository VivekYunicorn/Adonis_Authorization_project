// src/components/CreatePost.tsx
import React, { useState } from 'react';
import api from '../services/api';

const CreatePost: React.FC = () => {
  const [caption, setCaption] = useState<string>('');
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!image) {
      setMessage('Please select an image');
      return;
    }

    setLoading(true);
    setMessage('');

    const formData = new FormData();
    formData.append('caption', caption);
    formData.append('image', image);

    try {
      const response = await api.post('/posts', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setMessage('Post created successfully!');
      setCaption('');
      setImage(null);
      // Optional: reset file input
      const fileInput = document.getElementById('image') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
    } catch (error: any) {
      setMessage('Error: ' + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Create New Post</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Caption (optional)</label>
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
            rows={3}
            placeholder="What's on your mind?"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Image</label>
          <input
            id="image"
            type="file"
            accept="image/jpeg,image/png,image/jpg"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
            className="w-full"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Uploading...' : 'Create Post'}
        </button>
      </form>

      {message && <p className="mt-4 text-center">{message}</p>}
    </div>
  );
};

export default CreatePost;