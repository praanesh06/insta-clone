require('dotenv').config();
const express = require('express');
const cors = require('cors');
const postsRouter = require('./routes/posts');
const authRouter = require('./routes/auth');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('ConnectSphere backend running'));

app.use('/api/auth', authRouter);
app.use('/api/posts', postsRouter);

app.use((err, req, res, next) => {
	console.error(err);
	res.status(500).json({ message: 'Internal Server Error' });
});

app.listen(PORT, () => {
	console.log(`Server listening on port ${PORT}`);
});
