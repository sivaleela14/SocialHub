import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Heart, Share2, Compass, Users, MessageCircle, Flame, TrendingUp } from 'lucide-react';
import Sidebar from '../components/Sidebar';

const allPosts = [
  {
    id: 1,
    type: 'post',
    category: 'telugu',
    title: 'Telugu creators are building the next wave of short-form storytelling',
    body: 'A fresh community of young creators is making everyday stories feel cinematic and personal.',
    tag: 'Telugu Pulse',
    author: 'Siri Rao',
    likes: 184,
    comments: 41,
    accent: 'from-fuchsia-500 to-rose-500',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    type: 'reel',
    category: 'tollywood',
    title: 'Tollywood style edits that feel premium and fast',
    body: 'Short reels with bold cuts, Telugu captions, and polished transitions are trending.',
    tag: 'Tollywood',
    author: 'Ravi K',
    likes: 321,
    comments: 58,
    accent: 'from-violet-500 to-indigo-500',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    type: 'post',
    category: 'society',
    title: 'Local stories, real voices and meaningful community updates',
    body: 'Society-based conversations are becoming a powerful space to share local news and wins.',
    tag: 'Society',
    author: 'Meghana',
    likes: 156,
    comments: 33,
    accent: 'from-emerald-500 to-cyan-500',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    type: 'post',
    category: 'food',
    title: 'Biryani making art form perfected in Hyderabad',
    body: 'Discover the secret techniques that make Hyderabadi biryani the best in the world.',
    tag: 'Food',
    author: 'Chef Arun',
    likes: 512,
    comments: 89,
    accent: 'from-orange-500 to-red-500',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 5,
    type: 'reel',
    category: 'tech',
    title: 'AI coding tools changing the future of development',
    body: 'Watch how Telugu developers are using AI to build faster and smarter.',
    tag: 'Tech',
    author: 'Code Warrior',
    likes: 428,
    comments: 72,
    accent: 'from-blue-500 to-cyan-500',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 6,
    type: 'post',
    category: 'tollywood',
    title: 'Prabhas set to rule 2024 with back-to-back blockbusters',
    body: 'The biggest action star is gearing up for the most ambitious projects of his career.',
    tag: 'Tollywood',
    author: 'Movie Buzz',
    likes: 2145,
    comments: 342,
    accent: 'from-pink-500 to-purple-500',
    image: 'https://images.unsplash.com/photo-1485095329183-d0797cdc5676?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 7,
    type: 'post',
    category: 'society',
    title: 'Hyderabad tech community celebrates milestone - 50k developers strong',
    body: 'The city is becoming the silicon valley of India with innovation at every corner.',
    tag: 'Community',
    author: 'Tech Hub',
    likes: 687,
    comments: 125,
    accent: 'from-indigo-500 to-blue-500',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 8,
    type: 'reel',
    category: 'telugu',
    title: 'Traditional meets modern in Telugu fashion',
    body: 'See how young creators are reimagining traditional outfits for 2024.',
    tag: 'Fashion',
    author: 'Style Icon',
    likes: 856,
    comments: 142,
    accent: 'from-rose-500 to-pink-500',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 9,
    type: 'post',
    category: 'food',
    title: 'Street food revolution: Modern twist on classic Hyderabadi dishes',
    body: 'Young chefs are transforming traditional recipes into Instagram-worthy creations.',
    tag: 'Food',
    author: 'Food Critic',
    likes: 734,
    comments: 156,
    accent: 'from-amber-500 to-orange-500',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 10,
    type: 'post',
    category: 'tech',
    title: 'Flutter developers in Hyderabad: Building apps that matter',
    body: 'Explore how cross-platform development is reshaping the mobile landscape.',
    tag: 'Tech',
    author: 'Dev Lead',
    likes: 542,
    comments: 93,
    accent: 'from-cyan-500 to-blue-500',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 11,
    type: 'reel',
    category: 'tollywood',
    title: 'Behind the scenes: How Telugu films are shot in 8K',
    body: 'The latest filmmaking technology bringing stories to life in stunning detail.',
    tag: 'Cinema',
    author: 'Film Maker',
    likes: 1823,
    comments: 267,
    accent: 'from-purple-500 to-pink-500',
    image: 'https://images.unsplash.com/photo-1485095329183-d0797cdc5676?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 12,
    type: 'post',
    category: 'society',
    title: 'Youth taking charge: Community-led development in Vizag',
    body: 'See how young leaders are making a difference in their neighborhoods.',
    tag: 'Impact',
    author: 'Social Hero',
    likes: 421,
    comments: 78,
    accent: 'from-green-500 to-emerald-500',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
  },
];

const reels = [
  { id: 1, category: 'tech', label: 'Tech', title: 'AI in Telugu startup stories', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80' },
  { id: 2, category: 'tollywood', label: 'Tollywood', title: 'Cinematic moments from Hyderabad', image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80' },
  { id: 3, category: 'food', label: 'Food', title: 'Street food trends in Telugu cities', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80' },
];

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [posts, setPosts] = useState(allPosts);
  const [followedUsers, setFollowedUsers] = useState(new Set());
  const [followingCount, setFollowingCount] = useState(248);

  const visiblePosts = useMemo(() => {
    if (activeCategory === 'all') return posts;
    return posts.filter((item) => item.category === activeCategory);
  }, [activeCategory, posts]);

  const toggleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  const toggleComment = (postId) => {
    setPosts(posts.map(post =>
      post.id === postId ? { ...post, comments: post.comments + 1 } : post
    ));
  };

  const toggleFollow = (userName) => {
    if (followedUsers.has(userName)) {
      const newSet = new Set(followedUsers);
      newSet.delete(userName);
      setFollowedUsers(newSet);
      setFollowingCount(followingCount - 1);
    } else {
      setFollowedUsers(new Set(followedUsers).add(userName));
      setFollowingCount(followingCount + 1);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 lg:px-6">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-3">
          <Sidebar />
        </div>

        <div className="xl:col-span-6 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-white/70 bg-gradient-to-br from-slate-900 via-violet-900 to-cyan-700 p-6 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">
                  <Sparkles size={16} /> Telugu Social Pulse
                </p>
                <h1 className="text-2xl font-bold">Fresh posts, reels, and stories for your feed.</h1>
              </div>
              <Link to="/explore" className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
                Explore now
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {['all', 'telugu', 'tollywood', 'society'].map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveCategory(item)}
                  className={`rounded-full px-3 py-2 text-sm font-medium transition ${activeCategory === item ? 'bg-white text-slate-900' : 'bg-white/10 text-slate-100 hover:bg-white/20'}`}
                >
                  {item === 'all' ? 'All' : item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Trending reels</h2>
                <p className="text-sm text-slate-500">Short, colorful stories from Telugu creators.</p>
              </div>
              <Link to="/community" className="text-sm font-semibold text-violet-600">Join community</Link>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {reels.map((reel) => (
                <div key={reel.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  <img src={reel.image} alt={reel.title} className="h-28 w-full object-cover" />
                  <div className="p-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-500">{reel.label}</p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">{reel.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {visiblePosts.map((item) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all"
              >
                {item.image && (
                  <img src={item.image} alt={item.title} className="h-48 w-full object-cover" />
                )}
                <div className="p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500 font-semibold text-white text-sm">
                        {item.author.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{item.author}</p>
                        <p className="text-xs text-slate-500">{item.tag}</p>
                      </div>
                    </div>
                    <span className={`rounded-full text-xs font-semibold px-3 py-1 bg-gradient-to-r ${item.accent} text-white`}>{item.type === 'reel' ? '🎬 Reel' : '📝 Post'}</span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mb-4 text-sm text-slate-600">{item.body}</p>
                  <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <div className="flex gap-4 text-sm">
                      <button onClick={() => toggleLike(item.id)} className="flex items-center gap-1 rounded-full px-3 py-1.5 text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition font-medium">
                        <Heart size={16} className="" /> {item.likes}
                      </button>
                      <button onClick={() => toggleComment(item.id)} className="flex items-center gap-1 rounded-full px-3 py-1.5 text-slate-600 hover:bg-cyan-50 hover:text-cyan-600 transition font-medium">
                        <MessageCircle size={16} /> {item.comments}
                      </button>
                      <button className="flex items-center gap-1 rounded-full px-3 py-1.5 text-slate-600 hover:bg-violet-50 hover:text-violet-600 transition font-medium">
                        <Share2 size={16} /> Share
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="xl:col-span-3 space-y-4 max-h-screen overflow-y-auto">
          <div className="sticky top-20 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2 text-violet-600">
              <Flame size={18} />
              <h3 className="font-semibold text-slate-900">Trending Now</h3>
            </div>
            <div className="space-y-3">
              {[
                { tag: '#Pushpa2', posts: '25.4K Posts', accent: 'from-rose-500 to-pink-500' },
                { tag: '#Prabhas', posts: '19.2K Posts', accent: 'from-purple-500 to-indigo-500' },
                { tag: '#Tollywood', posts: '32K Posts', accent: 'from-pink-500 to-rose-500' },
                { tag: '#Hyderabad', posts: '10.8K Posts', accent: 'from-blue-500 to-cyan-500' },
                { tag: '#TechJobs', posts: '8.7K Posts', accent: 'from-cyan-500 to-blue-500' },
              ].map((trend, idx) => (
                <div key={idx} className={`rounded-2xl bg-gradient-to-r ${trend.accent} p-4 text-white hover:shadow-lg transition cursor-pointer`}>
                  <p className="font-bold text-base">{trend.tag}</p>
                  <p className="text-sm text-white font-medium mt-1">{trend.posts}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-violet-500 to-cyan-500 p-5 text-white shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={18} />
              <h3 className="font-semibold">Suggested For You</h3>
            </div>
            <div className="space-y-3">
              {[
                { name: 'Prabhas Fans', handle: '@prabhas_fans', posts: '124K followers' },
                { name: 'Hyderabad Tech Hub', handle: '@hyd_tech', posts: '45K followers' },
                { name: 'Tollywood Updates', handle: '@tollywood', posts: '892K followers' },
              ].map((user, idx) => (
                <div key={idx} className="rounded-2xl bg-white/15 p-3 backdrop-blur hover:bg-white/25 transition">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-white text-sm">{user.name}</p>
                      <p className="text-xs text-white/80">{user.handle}</p>
                      <p className="text-xs text-white/70">{user.posts}</p>
                    </div>
                    <button 
                      onClick={() => toggleFollow(user.handle)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
                        followedUsers.has(user.handle) 
                          ? 'bg-red-500 hover:bg-red-600 text-white' 
                          : 'bg-white text-violet-600 hover:bg-violet-100'
                      }`}
                    >
                      {followedUsers.has(user.handle) ? 'Following' : 'Follow'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3 text-slate-900">
              <Users size={18} />
              <h3 className="font-semibold">Your Network</h3>
            </div>
            <div className="space-y-2 text-sm text-slate-600">
              <div className="rounded-2xl bg-slate-50 p-2.5">📱 You follow <span className="font-semibold text-slate-900">{followingCount} creators</span></div>
              <div className="rounded-2xl bg-slate-50 p-2.5">👥 <span className="font-semibold text-slate-900">1.2K followers</span> connected</div>
              <div className="rounded-2xl bg-slate-50 p-2.5">🔔 You have <span className="font-semibold text-slate-900">12 new notifications</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
