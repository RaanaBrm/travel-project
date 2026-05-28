import express from 'express';
const router = express.Router();
router.get('/', (req, res) => {
    res.render('pages/subpage', { 
        title: 'Destinations', 
        heading: 'Explore Our Destinations', 
        text: 'Discover beautiful places around the world. Select Europe or Asia to learn more.' 
    });
});

router.get('/europe', (req, res) => {
    res.render('pages/subpage', { 
        title: 'Europe', 
        heading: 'Travel to Europe', 
        text: 'Europe offers incredible history, rich culture, and beautiful landscapes.' 
    });
});


router.get('/asia', (req, res) => {
    res.render('pages/subpage', { 
        title: 'Asia', 
        heading: 'Travel to Asia', 
        text: 'Asia features vast landscapes, amazing food, and ancient traditions.' 
    });
});

export default router;