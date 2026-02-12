
const express = require('express');
const router = express.Router();
const Roadmap = require('../models/Roadmap');
const PDFDocument = require('pdfkit');

// Mock auth middleware (usually in separate file)
const authMiddleware = (req, res, next) => {
  // In a real implementation: verify JWT and set req.user
  next();
};

// Save roadmap
router.post('/save', authMiddleware, async (req, res) => {
  try {
    const { inputData, aiResponse } = req.body;
    const roadmap = new Roadmap({
      userId: req.user?.id || 'demo_user',
      inputData,
      aiResponse
    });
    await roadmap.save();
    res.status(201).json(roadmap);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get saved roadmaps
router.get('/saved', authMiddleware, async (req, res) => {
  try {
    const roadmaps = await Roadmap.find({ userId: req.user?.id || 'demo_user' }).sort({ createdAt: -1 });
    res.json(roadmaps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Server-side PDF generation
router.get('/pdf/:id', authMiddleware, async (req, res) => {
  try {
    const roadmap = await Roadmap.findById(req.params.id);
    if (!roadmap) return res.status(404).json({ message: 'Roadmap not found' });

    const doc = new PDFDocument({ margin: 50 });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=roadmap_${req.params.id}.pdf`);
    doc.pipe(res);

    // PDF Header
    doc.fontSize(24).fillColor('#4f46e5').text('Smart Career Navigator', { align: 'center' });
    doc.fontSize(12).fillColor('#6b7280').text('Empowering your educational journey', { align: 'center' });
    doc.moveDown(2);

    roadmap.aiResponse.paths.forEach((path, i) => {
      doc.fontSize(18).fillColor('#111827').text(`${i + 1}. ${path.path_name}`, { underline: true });
      doc.fontSize(12).fillColor('#4b5563').text(`Duration: ${path.duration} | Salary: ${path.salary_range}`);
      doc.moveDown(0.5);
      doc.fontSize(11).fillColor('#374151').text(path.description);
      doc.moveDown();
      
      doc.fontSize(13).fillColor('#111827').text('Step-by-Step Roadmap:');
      path.roadmap_steps.forEach((step, idx) => {
        doc.fontSize(10).fillColor('#4b5563').text(`${idx + 1}. ${step}`);
      });
      doc.moveDown(2);
    });

    doc.end();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
