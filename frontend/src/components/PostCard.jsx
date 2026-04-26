import { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Send, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';
import usePostsStore from '../store/postsStore';
import useAuthStore from '../store/authStore';

export default function PostCard({ post }) {
  const { toggleLike, toggleSave, addComment, deletePost } = usePostsStore();
  const { user } = useAuthStore();
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [showMenu, setShowMenu] = useState(false);

  const handleComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, commentText, { name: user.name, avatar: user.avatar });
    setCommentText('');
  };

  const isMyPost = post.user.id === user.id;

  return (
    <article className="bg-dark-800 border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-colors">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img src={post.user.avatar} alt={post.user.name} className="w-10 h-10 rounded-full object-cover" />
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-dark-800 rounded-full"></div>
          </div>
          <div>
            <h3 className="font-semibold text-sm leading-tight">{post.user.name}</h3>
            <p className="text-xs text-gray-500">@{post.user.username} · {post.time}</p>
          </div>
        </div>
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>
          {showMenu && (
            <div className="absolute right-0 top-full mt-1 bg-dark-700 border border-white/10 rounded-xl shadow-xl overflow-hidden z-10 w-40">
              {isMyPost && (
                <button
                  onClick={() => { deletePost(post.id); setShowMenu(false); }}
                  className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" /> Excluir post
                </button>
              )}
              <button className="w-full px-4 py-3 text-sm text-left text-gray-300 hover:bg-white/5 transition-colors">Denunciar</button>
              <button className="w-full px-4 py-3 text-sm text-left text-gray-300 hover:bg-white/5 transition-colors">Compartilhar link</button>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      {post.content && (
        <p className="px-4 pb-3 text-sm leading-relaxed">
          {post.content}{' '}
          {post.hashtags?.map((h) => (
            <span key={h} className="text-neon hover:underline cursor-pointer">{h} </span>
          ))}
        </p>
      )}

      {/* Images */}
      {post.images?.length > 0 && (
        <div className="relative bg-dark-900">
          <img
            src={post.images[currentImage]}
            alt="Post"
            className="w-full max-h-[500px] object-cover"
          />
          {post.images.length > 1 && (
            <>
              {/* Navigation */}
              <button
                onClick={() => setCurrentImage((i) => Math.max(0, i - 1))}
                disabled={currentImage === 0}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center disabled:opacity-30 hover:bg-black/70 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setCurrentImage((i) => Math.min(post.images.length - 1, i + 1))}
                disabled={currentImage === post.images.length - 1}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center disabled:opacity-30 hover:bg-black/70 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              {/* Dots */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {post.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${i === currentImage ? 'bg-white w-4' : 'bg-white/50'}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="px-4 py-3 flex items-center justify-between border-t border-white/5">
        <div className="flex items-center gap-4">
          <button
            onClick={() => toggleLike(post.id)}
            className={`flex items-center gap-1.5 text-sm transition-all duration-200 hover:scale-110 ${post.liked ? 'text-turbo' : 'text-gray-400 hover:text-turbo'}`}
          >
            <Heart className={`w-5 h-5 transition-all ${post.liked ? 'fill-current scale-110' : ''}`} />
            <span className="font-medium">{post.likes}</span>
          </button>
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-neon transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            <span>{post.commentsCount}</span>
          </button>
          <button className="text-gray-400 hover:text-white transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
        <button
          onClick={() => toggleSave(post.id)}
          className={`transition-all duration-200 hover:scale-110 ${post.saved ? 'text-neon' : 'text-gray-400 hover:text-neon'}`}
        >
          <Bookmark className={`w-5 h-5 ${post.saved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="border-t border-white/5 px-4 pb-4 space-y-3">
          {/* Existing comments */}
          <div className="space-y-3 pt-3">
            {post.comments.map((comment) => (
              <div key={comment.id} className="flex items-start gap-3">
                <img src={comment.user.avatar} alt={comment.user.name} className="w-7 h-7 rounded-full object-cover shrink-0 mt-0.5" />
                <div className="flex-1 bg-dark-900 rounded-xl px-3 py-2">
                  <span className="text-xs font-semibold">{comment.user.name} </span>
                  <span className="text-sm text-gray-300">{comment.text}</span>
                  <p className="text-[10px] text-gray-600 mt-1">{comment.time}</p>
                </div>
              </div>
            ))}
          </div>

          {/* New comment input */}
          <form onSubmit={handleComment} className="flex gap-2 items-center">
            <img src={user?.avatar} alt="Me" className="w-7 h-7 rounded-full object-cover shrink-0" />
            <div className="flex-1 flex items-center gap-2 bg-dark-900 rounded-full px-4 border border-white/10 focus-within:border-neon/50 transition-colors">
              <input
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Escrever comentário..."
                className="flex-1 bg-transparent py-2 text-sm focus:outline-none placeholder:text-gray-600"
              />
              <button type="submit" disabled={!commentText.trim()} className="text-neon disabled:text-gray-600">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      )}
    </article>
  );
}
