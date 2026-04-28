const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');
const multer = require('multer');

const file_dir = path.join(__dirname, '..', 'files');

// ensure the upload directory exists
if (!fs.existsSync(file_dir)) {
    fs.mkdirSync(file_dir, { recursive: true });
}

// configure multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, file_dir);
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname); 
    }
});
const upload = multer({ storage });

// upload a file
router.post('/upload', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        res.json({ message: 'File uploaded successfully', filename: req.file.filename });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Could not upload file' });
    }
});

// download a file
router.get('/download', async (req, res) => {
    try {
        const filename = req.query.filename;
        if (!filename) {
            return res.status(400).json({ error: 'Missing filename parameter' });
        }
        const filepath = path.join(file_dir, filename);
        if (!fs.existsSync(filepath)) {
            return res.status(404).json({ error: 'File not found' });
        }
        res.download(filepath);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Could not download file' });
    }
});

// get list of files
router.get('/getFileList', async (req, res) => {
    try {
        const files = await fs.promises.readdir(file_dir);
        res.json(files);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Could not list files' });
    }
});

module.exports = router;