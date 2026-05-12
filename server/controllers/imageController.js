const mongoose = require('mongoose');

// @desc    Get image from GridFS
// @route   GET /api/images/:id
// @access  Public
const getImage = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid image ID' });
    }

    const db = mongoose.connection.db;
    const bucket = new mongoose.mongo.GridFSBucket(db, { bucketName: 'uploads' });

    // Check if file exists
    const files = await db.collection('uploads.files').findOne({ _id: new mongoose.Types.ObjectId(id) });

    if (!files) {
      return res.status(404).json({ message: 'Image not found' });
    }

    // Set content type
    res.set('Content-Type', files.contentType || 'image/jpeg');
    res.set('Cache-Control', 'public, max-age=31536000'); // Cache for 1 year

    // Stream the file to response
    const downloadStream = bucket.openDownloadStream(new mongoose.Types.ObjectId(id));
    
    downloadStream.on('error', (error) => {
      console.error('Download stream error:', error);
      res.status(404).json({ message: 'Image not found' });
    });

    downloadStream.pipe(res);
  } catch (error) {
    console.error('Get image error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getImage };
