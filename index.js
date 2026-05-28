import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import destinationRoutes from './routes/destinations.js';
import activityRoutes from './routes/activities.js';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => res.render('pages/index', { title: 'Home' }));
app.use('/destinations', destinationRoutes);
app.use('/activities', activityRoutes);

app.listen(3000, () => console.log('Server running at: http://localhost:3000'));