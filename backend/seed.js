require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Post = require('./models/Post');
const Comment = require('./models/Comment');

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/socialhub');
    console.log('MongoDB connected');

    // Clear existing data
    await User.deleteMany({});
    await Post.deleteMany({});
    await Comment.deleteMany({});
    console.log('Cleared existing data');

    // Create sample users
    const users = await User.create([
      {
        username: 'john_doe',
        email: 'john@example.com',
        password: 'password123',
        fullName: 'John Doe',
        bio: 'Full-stack developer | Tech enthusiast | Coffee lover ☕',
        avatar: ''
      },
      {
        username: 'jane_smith',
        email: 'jane@example.com',
        password: 'password123',
        fullName: 'Jane Smith',
        bio: 'UX Designer | Creating beautiful experiences 🎨',
        avatar: ''
      },
      {
        username: 'mike_wilson',
        email: 'mike@example.com',
        password: 'password123',
        fullName: 'Mike Wilson',
        bio: 'Photographer | Traveler | Nature lover 📸',
        avatar: ''
      },
      {
        username: 'sarah_jones',
        email: 'sarah@example.com',
        password: 'password123',
        fullName: 'Sarah Jones',
        bio: 'Marketing specialist | Digital strategist 📊',
        avatar: ''
      },
      {
        username: 'alex_brown',
        email: 'alex@example.com',
        password: 'password123',
        fullName: 'Alex Brown',
        bio: 'Software engineer | Open source contributor 💻',
        avatar: ''
      }
    ]);

    console.log(`Created ${users.length} users`);

    // Create follow relationships
    users[0].following.push(users[1]._id, users[2]._id);
    users[1].followers.push(users[0]._id);
    users[2].followers.push(users[0]._id);
    
    users[1].following.push(users[2]._id, users[3]._id);
    users[2].followers.push(users[1]._id);
    users[3].followers.push(users[1]._id);
    
    users[2].following.push(users[0]._id, users[4]._id);
    users[0].followers.push(users[2]._id);
    users[4].followers.push(users[2]._id);

    await Promise.all(users.map(user => user.save()));
    console.log('Created follow relationships');

    // Create sample posts
    const posts = await Post.create([
      {
        author: users[0]._id,
        content: 'Just finished building a new React project! 🚀 The learning never stops. #webdev #react',
        image: ''
      },
      {
        author: users[1]._id,
        content: 'Beautiful sunset today! Sometimes you need to pause and appreciate the little things in life. 🌅',
        image: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800'
      },
      {
        author: users[2]._id,
        content: 'Captured this amazing shot during my morning hike. Nature never disappoints! 🏔️',
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800'
      },
      {
        author: users[3]._id,
        content: 'Excited to announce our new marketing campaign! Big things coming soon. Stay tuned! 📢',
        image: ''
      },
      {
        author: users[4]._id,
        content: 'Just contributed to my 100th open source project! The community is amazing. Thank you all! ❤️',
        image: ''
      },
      {
        author: users[0]._id,
        content: 'Working on a new feature using MongoDB and Express. The backend is coming together nicely! 💪',
        image: ''
      },
      {
        author: users[1]._id,
        content: 'Design tip: Less is more. Sometimes the simplest solutions are the most elegant. ✨',
        image: ''
      },
      {
        author: users[2]._id,
        content: 'Weekend plans: Photography expedition! Any recommendations for scenic spots? 📷',
        image: ''
      }
    ]);

    console.log(`Created ${posts.length} posts`);

    // Create sample comments
    const comments = await Comment.create([
      {
        post: posts[0]._id,
        author: users[1]._id,
        content: 'Great work! Looking forward to seeing it.'
      },
      {
        post: posts[0]._id,
        author: users[4]._id,
        content: 'React is awesome! Keep it up!'
      },
      {
        post: posts[1]._id,
        author: users[0]._id,
        content: 'Stunning photo! Where was this taken?'
      },
      {
        post: posts[1]._id,
        author: users[2]._id,
        content: 'Beautiful colors! 🌅'
      },
      {
        post: posts[2]._id,
        author: users[3]._id,
        content: 'This is incredible! You have such a great eye for photography.'
      },
      {
        post: posts[4]._id,
        author: users[0]._id,
        content: 'Congrats on the milestone! 🎉'
      },
      {
        post: posts[4]._id,
        author: users[2]._id,
        content: 'Open source is the future. Thanks for contributing!'
      }
    ]);

    console.log(`Created ${comments.length} comments`);

    // Add comments to posts
    posts[0].comments.push(comments[0]._id, comments[1]._id);
    posts[1].comments.push(comments[2]._id, comments[3]._id);
    posts[2].comments.push(comments[4]._id);
    posts[4].comments.push(comments[5]._id, comments[6]._id);

    await Promise.all(posts.map(post => post.save()));

    // Add likes to posts
    posts[0].likes.push(users[1]._id, users[2]._id, users[4]._id);
    posts[1].likes.push(users[0]._id, users[2]._id, users[3]._id);
    posts[2].likes.push(users[0]._id, users[1]._id, users[3]._id, users[4]._id);
    posts[3].likes.push(users[0]._id, users[1]._id);
    posts[4].likes.push(users[0]._id, users[1]._id, users[2]._id, users[3]._id);

    await Promise.all(posts.map(post => post.save()));

    console.log('Added likes to posts');
    console.log('✅ Seed data created successfully!');
    console.log('\nSample users:');
    users.forEach(user => {
      console.log(`  - ${user.username} (${user.email})`);
    });
    console.log('\nYou can now login with any of these accounts using password: password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
