const Post = require('../models/Post');

exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching posts', error: error.message });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const id = req.params.id;
    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching post', error: error.message });
  }
};

exports.createPost = async (req, res) => {
  try {
    const { profilePic, postImage, caption, likes } = req.body;
    const username = req.username; // Get from authenticated JWT
    
    if (!caption) {
      return res.status(400).json({ message: 'caption is required' });
    }
    
    const newPost = new Post({
      username,
      profilePic: profilePic || null,
      postImage: postImage || null,
      caption,
      likes: typeof likes === 'number' ? likes : 0,
      likedBy: [],
      comments: [],
    });
    
    await newPost.save();
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ message: 'Error creating post', error: error.message });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const id = req.params.id;
    const { username, profilePic, postImage, caption, likes } = req.body;
    
    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    
    if (username !== undefined) post.username = username;
    if (profilePic !== undefined) post.profilePic = profilePic;
    if (postImage !== undefined) post.postImage = postImage;
    if (caption !== undefined) post.caption = caption;
    if (likes !== undefined) post.likes = likes;
    
    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error updating post', error: error.message });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const id = req.params.id;
    const post = await Post.findByIdAndDelete(id);
    
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json({ message: 'Deleted', post });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting post', error: error.message });
  }
};

// Like a post
exports.likePost = async (req, res) => {
  try {
    const { id } = req.params;
    const username = req.username; // Get from authenticated JWT

    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const alreadyLiked = post.likedBy.includes(username);

    if (alreadyLiked) {
      post.likedBy = post.likedBy.filter((u) => u !== username);
      post.likes = Math.max(0, post.likes - 1);
    } else {
      post.likedBy.push(username);
      post.likes += 1;
    }

    await post.save();
    res.json({ post, liked: !alreadyLiked });
  } catch (error) {
    res.status(500).json({ message: 'Error updating like', error: error.message });
  }
};

// Add a comment
exports.addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;
    const user = req.username; // Get from authenticated JWT

    if (!text) {
      return res.status(400).json({ message: 'Comment text is required' });
    }

    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    post.comments.push({ user, text, createdAt: new Date() });
    await post.save();
    
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error adding comment', error: error.message });
  }
};

// Delete a comment
exports.deleteComment = async (req, res) => {
  try {
    const { id, commentId } = req.params;

    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    post.comments = post.comments.filter((c) => c._id.toString() !== commentId);
    await post.save();

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error deleting comment', error: error.message });
  }
};
