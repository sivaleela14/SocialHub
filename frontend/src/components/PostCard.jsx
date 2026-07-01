import { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { postAPI } from '../lib/api';
import { useAuth } from '../context/AuthContext';

const PostCard = ({ post, onDelete, onLike }) => {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [localPost, setLocalPost] = useState(post);
  const [isLiked, setIsLiked] = useState(post.likes?.some(like => like._id === user?._id));

  const handleLike = async () => {
    try {
      const response = await postAPI.likePost(post._id);
      setIsLiked(response.data.liked);
      setLocalPost(prev => ({
        ...prev,
        likes: response.data.liked 
          ? [...prev.likes, user]
          : prev.likes.filter(like => like._id !== user._id)
      }));
      onLike?.();
    } catch (error) {
      console.error('Like failed:', error);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      const response = await postAPI.addComment(post._id, { content: commentText });
      setLocalPost(prev => ({
        ...prev,
        comments: [...prev.comments, response.data]
      }));
      setCommentText('');
    } catch (error) {
      console.error('Comment failed:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await postAPI.deletePost(post._id);
        onDelete?.(post._id);
      } catch (error) {
        console.error('Delete failed:', error);
      }
    }
  };

  const isAuthor = localPost.author._id === user?._id;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="card mb-4"
    >
      {/* Post Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white font-semibold text-lg">
            {localPost.author.fullName?.charAt(0).toUpperCase() || localPost.author.username?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{localPost.author.fullName}</h3>
            <p className="text-sm text-gray-500">@{localPost.author.username}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">
            {formatDistanceToNow(new Date(localPost.createdAt), { addSuffix: true })}
          </span>
          {isAuthor && (
            <button
              onClick={handleDelete}
              className="p-2 rounded-lg hover:bg-red-50 transition-colors"
              title="Delete post"
            >
              <Trash2 size={18} className="text-red-500" />
            </button>
          )}
        </div>
      </div>

      {/* Post Content */}
      <p className="text-gray-800 mb-4 whitespace-pre-wrap">{localPost.content}</p>

      {localPost.image && (
        <div className="mb-4 rounded-lg overflow-hidden">
          <img
            src={localPost.image}
            alt="Post image"
            className="w-full h-auto object-cover max-h-96"
          />
        </div>
      )}

      {/* Post Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <button
          onClick={handleLike}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
            isLiked ? 'text-red-500 bg-red-50' : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <motion.div
            whileTap={{ scale: 0.8 }}
            animate={{ scale: isLiked ? [1, 1.2, 1] : 1 }}
            transition={{ duration: 0.2 }}
          >
            <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
          </motion.div>
          <span className="font-medium">{localPost.likes?.length || 0}</span>
        </button>

        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 transition-all"
        >
          <MessageCircle size={20} />
          <span className="font-medium">{localPost.comments?.length || 0}</span>
        </button>

        <button className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 transition-all">
          <Share2 size={20} />
          <span className="font-medium">Share</span>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 pt-4 border-t border-gray-100"
        >
          {/* Comment Form */}
          <form onSubmit={handleComment} className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
              {user?.fullName?.charAt(0).toUpperCase() || user?.username?.charAt(0).toUpperCase()}
            </div>
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 px-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors"
            >
              Post
            </button>
          </form>

          {/* Comments List */}
          <div className="space-y-3 max-h-60 overflow-y-auto">
            {localPost.comments?.map((comment) => (
              <div key={comment._id} className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                  {comment.author.fullName?.charAt(0).toUpperCase() || comment.author.username?.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 bg-gray-50 rounded-2xl px-4 py-2">
                  <p className="font-semibold text-sm text-gray-900">{comment.author.fullName}</p>
                  <p className="text-gray-700 text-sm">{comment.content}</p>
                </div>
              </div>
            ))}
            {localPost.comments?.length === 0 && (
              <p className="text-center text-gray-500 text-sm">No comments yet</p>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default PostCard;
