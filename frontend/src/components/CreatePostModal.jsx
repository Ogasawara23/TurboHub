import { useState, useRef, useCallback } from 'react';
import { X, Image as ImageIcon, VideoIcon, Smile, MapPin, Hash, Upload, ChevronLeft, ChevronRight } from 'lucide-react';
import usePostsStore from '../store/postsStore';
import useAuthStore from '../store/authStore';

export default function CreatePostModal({ onClose }) {
  const { user } = useAuthStore();
  const { addPost } = usePostsStore();
  const [content, setContent] = useState('');
  const [previews, setPreviews] = useState([]); // { url, file, type }
  const [isDragOver, setIsDragOver] = useState(false);
  const [activePreview, setActivePreview] = useState(0);
  const fileInputRef = useRef(null);

  const handleFiles = useCallback((files) => {
    const validFiles = Array.from(files).filter(
      (f) => f.type.startsWith('image/') || f.type.startsWith('video/')
    );
    const newPreviews = validFiles.map((file) => ({
      url: URL.createObjectURL(file),
      file,
      type: file.type.startsWith('video/') ? 'video' : 'image',
    }));
    setPreviews((prev) => [...prev, ...newPreviews].slice(0, 10)); // max 10 mídias
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = () => setIsDragOver(false);

  const removePreview = (index) => {
    setPreviews((prev) => prev.filter((_, i) => i !== index));
    if (activePreview >= previews.length - 1) setActivePreview(Math.max(0, previews.length - 2));
  };

  const handleSubmit = () => {
    if (!content.trim() && previews.length === 0) return;
    addPost({
      content,
      images: previews.map((p) => p.url),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full sm:max-w-2xl bg-dark-800 border border-white/10 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h2 className="text-lg font-bold">Criar Post</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* User info + textarea */}
          <div className="flex gap-3">
            <img src={user?.avatar} alt={user?.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-neon/20 shrink-0" />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="O que está rodando hoje? Compartilhe com a comunidade..."
              className="flex-1 bg-transparent resize-none min-h-[100px] focus:outline-none text-white placeholder:text-gray-600 text-base leading-relaxed"
              autoFocus
            />
          </div>

          {/* Drag & Drop Area */}
          {previews.length === 0 && (
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 ${
                isDragOver
                  ? 'border-neon bg-neon/10 scale-[1.01]'
                  : 'border-white/20 hover:border-white/40 hover:bg-white/5'
              }`}
            >
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                  <Upload className="w-6 h-6 text-gray-400" />
                </div>
                <div>
                  <p className="font-semibold text-gray-300">Arraste fotos e vídeos aqui</p>
                  <p className="text-sm text-gray-500 mt-1">ou clique para selecionar do seu computador</p>
                </div>
                <p className="text-xs text-gray-600">PNG, JPG, GIF, MP4 · Até 10 arquivos</p>
              </div>
            </div>
          )}

          {/* Image Previews */}
          {previews.length > 0 && (
            <div className="space-y-3">
              {/* Main preview */}
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-dark-900">
                {previews[activePreview]?.type === 'video' ? (
                  <video src={previews[activePreview].url} className="w-full h-full object-contain" controls />
                ) : (
                  <img src={previews[activePreview]?.url} alt="Preview" className="w-full h-full object-contain" />
                )}
                <button
                  onClick={() => removePreview(activePreview)}
                  className="absolute top-2 right-2 w-8 h-8 bg-dark-900/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-dark-900 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                {previews.length > 1 && (
                  <>
                    <button
                      onClick={() => setActivePreview((p) => Math.max(0, p - 1))}
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-dark-900/80 rounded-full flex items-center justify-center"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setActivePreview((p) => Math.min(previews.length - 1, p + 1))}
                      className="absolute right-10 top-1/2 -translate-y-1/2 w-8 h-8 bg-dark-900/80 rounded-full flex items-center justify-center"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              <div className="flex gap-2 flex-wrap">
                {previews.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePreview(i)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${activePreview === i ? 'border-neon' : 'border-transparent opacity-60 hover:opacity-80'}`}
                  >
                    <img src={p.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
                {/* Add more */}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-16 h-16 rounded-xl border-2 border-dashed border-white/20 hover:border-white/50 flex items-center justify-center text-gray-500 hover:text-white transition-colors"
                >
                  <Upload className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>

        {/* Footer / Actions */}
        <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="p-2.5 hover:bg-white/10 text-gray-400 hover:text-neon rounded-xl transition-colors"
              title="Adicionar foto/vídeo"
            >
              <ImageIcon className="w-5 h-5" />
            </button>
            <button className="p-2.5 hover:bg-white/10 text-gray-400 hover:text-yellow-400 rounded-xl transition-colors" title="Emoji">
              <Smile className="w-5 h-5" />
            </button>
            <button className="p-2.5 hover:bg-white/10 text-gray-400 hover:text-blue-400 rounded-xl transition-colors" title="Localização">
              <MapPin className="w-5 h-5" />
            </button>
            <button className="p-2.5 hover:bg-white/10 text-gray-400 hover:text-purple-400 rounded-xl transition-colors" title="Hashtag">
              <Hash className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className={`text-sm ${content.length > 480 ? 'text-red-400' : 'text-gray-500'}`}>
              {content.length}/500
            </span>
            <button
              onClick={handleSubmit}
              disabled={!content.trim() && previews.length === 0}
              className="bg-turbo hover:bg-red-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold px-6 py-2.5 rounded-xl transition-all shadow-[0_0_14px_rgba(255,0,60,0.3)] hover:shadow-[0_0_22px_rgba(255,0,60,0.5)] hover:scale-[1.02] active:scale-[0.98]"
            >
              Postar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
