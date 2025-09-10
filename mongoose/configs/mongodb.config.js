import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const mongoHost = process.env.MONGO_HOST;
const mongoPort = process.env.MONGO_PORT;
const mongoDb = process.env.MONGO_DB;
const mongoUser = process.env.MONGO_DB_USER;
const mongoPassword = process.env.MONGO_DB_PASSWORD;

const mongoUrl = `mongodb://${mongoUser}:${mongoPassword}@${mongoHost}:${mongoPort}/${mongoDb}?authSource=admin`;

export const connectToMongo = async () => {
  if (mongoose.connection.readyState === 1) {
    console.log('Ya conectado a MongoDB');
    return;
  }
  try {
    await mongoose.connect(mongoUrl);
    console.log('Conectado a la base de datos MongoDB');
  } catch (error) {
    console.error('Error al conectar a MongoDB:', error);
    throw new Error('Error al conectar a MongoDB');
  }
};