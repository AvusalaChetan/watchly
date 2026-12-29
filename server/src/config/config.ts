import dotenv from "dotenv";

dotenv.config();

function checkEnvKey(key: string): string {
  const value = process.env[key]?.trim();
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
}

export const config = {
  get MONGO_URI() {
    return checkEnvKey("MONGO_URI");
  },
  get PORT() {
    return checkEnvKey("PORT");
  },
  get ACCESS_TOKEN_SECRET() {
    return checkEnvKey("ACCESS_TOKEN_SECRET");
  },
  get REFRESH_TOKEN_SECRET() {
    return checkEnvKey("REFRESH_TOKEN_SECRET");
  },
  get OTP_SECRET() {
    return checkEnvKey("OTP_SECRET");
  },
  get CLOUDINARY_NAME() {
    return checkEnvKey("CLOUDINARY_NAME");
  },
  get CLOUDINARY_API_KEY() {
    return checkEnvKey("CLOUDINARY_API_KEY");
  },
  get CLOUDINARY_API_SECRET() {
    return checkEnvKey("CLOUDINARY_API_SECRET");
  },
  get GOOGLE_CLIENT_ID() {
    return checkEnvKey("GOOGLE_CLIENT_ID");
  },
  get GOOGLE_CLIENT_SECRET() {
    return checkEnvKey("GOOGLE_CLIENT_SECRET");
  },
  get GOOGLE_REFRESH_TOKEN() {
    return checkEnvKey("GOOGLE_REFRESH_TOKEN");
  },
  get GOOGLE_USER() {
    return checkEnvKey("GOOGLE_USER");
  },

  get NODE_ENV() {
    return checkEnvKey("NODE_ENV");
  },
};
