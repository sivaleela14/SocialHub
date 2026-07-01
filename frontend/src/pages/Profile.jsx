import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus, UserMinus } from 'lucide-react';
import PostCard from '../components/PostCard';
import { userAPI, postAPI } from '../lib/api';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { id } = useParams();
  const { user: currentUser, updateUser } = useAuth();
  const [profileUser, setProfileUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isOwnProfile, setIsOwnProfile] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProfile(id);
      fetchUserPosts(id);
    } else if (currentUser) {
      fetchProfile(currentUser._id);
      fetchUserPosts(currentUser._id);
    }
  }, [id, currentUser]);

  const fetchProfile = async (userId) => {
    try {
      const response = await userAPI.getUser(userId);
      setProfileUser(response.data);
      setIsOwnProfile(userId === currentUser?._id);
      setIsFollowing(response.data.followers?.some((follower) => follower._id === currentUser?._id));
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserPosts = async (userId) => {
    try {
      const response = await postAPI.getUserPosts(userId);
      setPosts(response.data);
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    }
  };

  const handleFollow = async () => {
    if (!profileUser || !currentUser) return;

    try {
      if (isFollowing) {
        await userAPI.unfollowUser(profileUser._id);
        setProfileUser((prev) => ({
          ...prev,
          followers: prev.followers.filter((follower) => follower._id !== currentUser._id),
        }));
        updateUser({ ...currentUser, following: currentUser.following?.filter((entry) => entry !== profileUser._id) || [] });
        setIsFollowing(false);
      } else {
        await userAPI.followUser(profileUser._id, currentUser._id);
        setProfileUser((prev) => ({
          ...prev,
          followers: [...(prev.followers || []), { _id: currentUser._id, username: currentUser.username, fullName: currentUser.fullName }],
        }));
        updateUser({ ...currentUser, following: [...(currentUser.following || []), profileUser._id] });
        setIsFollowing(true);
      }
    } catch (error) {
      console.error('Follow action failed:', error);
    }
  };

  const handleDeletePost = (postId) => {
    setPosts((prev) => prev.filter((post) => post._id !== postId));
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-violet-600"></div>
      </div>
    );
  }

  if (!profileUser) {
    return (
      <div className="min-h-screen px-4 py-8">
        <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <p className="text-gray-500">User not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
            <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 via-violet-600 to-cyan-500 text-5xl font-bold text-white">
              {profileUser.fullName?.charAt(0).toUpperCase() || profileUser.username?.charAt(0).toUpperCase()}
            </div>

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-slate-900">{profileUser.fullName}</h1>
              <p className="mb-4 text-slate-600">@{profileUser.username}</p>

              {profileUser.bio && <p className="mb-4 text-slate-700">{profileUser.bio}</p>}

              <div className="mb-4 flex flex-wrap justify-center gap-6 md:justify-start">
                <div className="text-center">
                  <p className="text-2xl font-bold text-slate-900">{posts.length}</p>
                  <p className="text-sm text-slate-500">Posts</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-slate-900">{profileUser.followers?.length || 0}</p>
                  <p className="text-sm text-slate-500">Followers</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-slate-900">{profileUser.following?.length || 0}</p>
                  <p className="text-sm text-slate-500">Following</p>
                </div>
              </div>

              {!isOwnProfile && (
                <button
                  onClick={handleFollow}
                  className={`flex items-center justify-center gap-2 rounded-full px-4 py-2 font-semibold transition ${isFollowing ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white'}`}
                >
                  {isFollowing ? <UserMinus size={18} /> : <UserPlus size={18} />}
                  <span>{isFollowing ? 'Unfollow' : 'Follow'}</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h2 className="mb-4 text-2xl font-bold text-slate-900">Posts</h2>

          {posts.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
              <p className="text-slate-500">No posts yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <PostCard key={post._id} post={post} onDelete={handleDeletePost} />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
