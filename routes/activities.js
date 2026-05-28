import express from 'express';
const router = express.Router();

// Top-level page route (mysite/activities)
router.get('/', (req, res) => {
    res.render('pages/subpage', { 
        title: 'Activities', 
        heading: 'Travel Activities', 
        text: 'Find your next adventure. Choose Hiking or Diving below.' 
    });
});


router.get('/hiking', (req, res) => {
    res.render('pages/subpage', { 
        title: 'Hiking', 
        heading: 'Mountain Hiking', 
        text: 'Explore the best mountain trails and connect with nature.' 
    });
});

router.get('/diving', (req, res) => {
    res.render('pages/subpage', { 
        title: 'Diving', 
        heading: 'Scuba Diving', 
        text: 'Dive into the deep blue ocean and see wonderful marine life.' 
    });
});

export default router;