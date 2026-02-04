import dotenv from "dotenv";
dotenv.config({ quiet: true });

const CONFIG = {
    PORT: process.env.PORT ?? 8500,
    DATABASE_URL: process.env.DATABASE_URL,
    DATABASE_NAME: process.env.DATABASE_NAME,
    TOKEN_SECRET: process.env.TOKEN_SECRET,
    URL_SHORTNER_SERVICE_TOKEN: process.env.URL_SHORTNER_SERVICE_TOKEN
}

export default CONFIG