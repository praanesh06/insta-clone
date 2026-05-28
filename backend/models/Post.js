const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema({
  user: String,
  text: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const PostSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },
    profilePic: {
      type: String,
      default: null,
    },
    postImage: {
      type: String,
      default: null,
    },
    caption: {
      type: String,
      required: true,
    },
    likes: {
      type: Number,
      default: 0,
    },
    likedBy: [String], // Array of usernames who liked
    comments: [CommentSchema], // Array of comment objects
  },
  { timestamps: true }
);

module.exports = mongoose.model('Post', PostSchema);
