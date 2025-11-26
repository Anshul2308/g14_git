const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/blogs', require('./routes/blog.routes'));

app.use('/api/users', require('./routes/userroutes'));

mongoose.connect("mongodb://127.0.0.1:27017/test", {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log("Connected to MongoDB");
}).catch(err => {
    console.error("Error connecting to MongoDB", err);
});

app.listen(4334, () => {
    console.log('Server is running on port 4334');
});