import dotenv from "dotenv";
import process from "process";

dotenv.config();

for (const key of Object.keys(process.env)) {
  console.log(`${key}: ${process.env[key]}`);
  if (process.env[key] === undefined) {
    throw new Error(`Missing environment variable: ${key}`);
  }
}

export const config = {
  get MONGO_URI() {
    return process.env.MONGO_URI as string;
  },
  get PORT() {
    return process.env.PORT;
  },
  get ACCESS_TOKEN_SECRET() {
    return process.env.ACCESS_TOKEN_SECRET as string;
  },
  get REFRESH_TOKEN_SECRET() {
    return process.env.REFRESH_TOKEN_SECRET as string;
  },
  get CLOUDINARY_NAME() {
    return process.env.CLOUDINARY_NAME?.trim() as string;
  },
  get CLOUDINARY_API_KEY() {
    return process.env.CLOUDINARY_API_KEY?.trim() as string;
  },
  get CLOUDINARY_API_SECRET() {
    return process.env.CLOUDINARY_API_SECRET?.trim() as string;
  },
  get GOOGLE_CLIENT_ID() {
    return process.env.GOOGLE_CLIENT_ID?.trim() as string;
  },
  get GOOGLE_CLIENT_SECRET() {
    return process.env.GOOGLE_CLIENT_SECRET?.trim() as string;
  },
  get GOOGLE_REFRESH_TOKEN() {
    return process.env.GOOGLE_REFRESH_TOKEN?.trim() as string;
  },
  get GOOGLE_USER() {
    return process.env.GOOGLE_USER?.trim() as string;
  },
};
