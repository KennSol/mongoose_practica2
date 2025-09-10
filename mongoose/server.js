import express from 'express';
import routes from './routes/index.route.js';
import { connectToMongo } from './configs/mongodb.config.js';
import dotenv from 'dotenv';
import i18n from 'i18n';
import path from 'path';

dotenv.config();

i18n.configure({
  locales: ['es'],
  defaultLocale: 'es',
  directory: path.join(process.cwd(), 'locales'),
  objectNotation: true,
});

const app = express();
const PORT = process.env.PORT;

app.use(i18n.init);
app.use(express.json());
app.use('/', routes);

const startServer = async () => {
  try {
    await connectToMongo();
    app.listen(PORT, () => console.log(`Servidor iniciado en el puerto ${PORT}`));
  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
  }
};

startServer();