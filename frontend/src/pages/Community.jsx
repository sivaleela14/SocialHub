import { useState } from 'react';
import { Heart, MessageCircle, Send, Share2 } from 'lucide-react';

const initialPosts = [
  {
    id: 1,
    user: 'arjun_dev',
    tag: 'Tech',
    text: 'Just finished a polished MERN project and I am excited to share it with the Telugu creator community.',
    likes: 12,
    comments: ['Love this build!', 'Great work!'],
  },
  {
    id: 2,
    user: 'coder_girl',
    tag: 'Tollywood',
    text: 'React is actually fun once the UI feels cinematic and interactive for the audience.',
    likes: 25,
    comments: ['This is inspiring.'],
  },
  {
    id: 3,
    user: 'tech_world',
    tag: 'Society',
    text: 'Community conversations are the real fuel behind every great social product.',
    likes: 18,
    comments: ['So true!'],
  },
];

const Community = () => {
  const [posts, setPosts] = useState(initialPosts);
  const [activeComment, setActiveComment] = useState('');
  const [openCommentBox, setOpenCommentBox] = useState(null);

  const toggleLike = (id) => {
    setPosts((prev) => prev.map((post) => post.id === id ? { ...post, likes: post.likes + 1 } : post));
  };

  const addComment = (id) => {
    if (!activeComment.trim()) return;
    setPosts((prev) => prev.map((post) => post.id === id ? { ...post, comments: [...post.comments, activeComment.trim()] } : post));
    setActiveComment('');
    setOpenCommentBox(null);
  };

  const sharePost = async (text) => {
    if (navigator.share) {
      await navigator.share({ title: 'SocialHub Community', text });
      return;
    }

    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 lg:px-6">
      <div className="mb-6 rounded-3xl border border-slate-200 bg-gradient-to-r from-violet-600 to-cyan-500 p-6 text-white shadow-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-100">Community</p>
        <h1 className="mt-2 text-3xl font-semibold">Comment, share, and connect with your circle.</h1>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">@{post.user}</h3>
                <p className="text-sm font-medium text-violet-600">{post.tag}</p>
              </div>
              <div className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">Live</div>
            </div>
            <p className="mt-4 text-slate-700">{post.text}</p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button onClick={() => toggleLike(post.id)} className="flex items-center gap-2 rounded-full bg-rose-50 px-3 py-2 text-sm font-medium text-rose-600">
                <Heart size={16} /> {post.likes} Likes
              </button>
              <button onClick={() => setOpenCommentBox(openCommentBox === post.id ? null : post.id)} className="flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-2 text-sm font-medium text-cyan-600">
                <MessageCircle size={16} /> Comment
              </button>
              <button onClick={() => sharePost(post.text)} className="flex items-center gap-2 rounded-full bg-violet-50 px-3 py-2 text-sm font-medium text-violet-600">
                <Share2 size={16} /> Share
              </button>
            </div>

            {openCommentBox === post.id && (
              <div className="mt-4 rounded-2xl bg-slate-50 p-3">
                <div className="flex gap-2">
                  <input
                    value={activeComment}
                    onChange={(e) => setActiveComment(e.target.value)}
                    placeholder="Write a comment..."
                    className="flex-1 rounded-full border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-400"
                  />
                  <button onClick={() => addComment(post.id)} className="rounded-full bg-violet-600 p-2 text-white">
                    <Send size={16} />
                  </button>
                </div>
                <div className="mt-3 space-y-2">
                  {post.comments.map((comment, index) => (
                    <div key={`${comment}-${index}`} className="rounded-2xl bg-white px-3 py-2 text-sm text-slate-600">{comment}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;