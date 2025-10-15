const env = () => {
  const PORT = process.env.PORT || 3000;
  const API = process.env.VERCEL_PROJECT_PRODUCTION_URL || "tochucsukiensaigon.net";
  const NODE_ENV = process.env.NODE_ENV;
  return {
    PORT,
    NODE_ENV,
    HOST: process.env.NODE_ENV === "production" ? `https://${API}` : `http://localhost:${PORT}`,
    TIMEOUT: process.env.TIMEOUT || 30000,
    LOG: {
      DIR: process.env.LOG_DIR,
      MAX_SIZE: process.env.LOG_MAX_SIZE || "5m",
      MAX_FILE: process.env.LOG_MAX_FILE || "14d",
      DAY_FORMAT: process.env.LOG_DAY_FORMAT || "YYYY-MM-DD",
      TIMESTAMP: process.env.LOG_TIMESTAMP,
    },
    MAIL: {
      HOST: process.env.MAIL_HOST || "",
      PORT: Number(process.env.EMAIL_PORT) || 0,
      USER: process.env.MAIL_USER || "",
      PASS: process.env.MAIL_PASS || "",
    },
    AWS: {
      REGION: process.env.NEXT_PUBLIC_AWS_REGION,
      BUCKET: process.env.NEXT_PUBLIC_AWS_BUCKET,
      CLOUDFRONT: process.env.NEXT_PUBLIC_AWS_CLOUDFRONT,
      ACCESS_KEY: process.env.NEXT_PUBLIC_AWS_ACCESS_KEY || "",
      SECRET_KEY: process.env.NEXT_PUBLIC_AWS_SECRET_KEY || "",
      PUBLIC_KEY: process.env.NEXT_PUBLIC_AWS_PUBLIC_KEY || "",
      PRIVATE_KEY: process.env.NEXT_PUBLIC_AWS_PRIVATE_KEY || "",
    },
  };
};

export default env();
