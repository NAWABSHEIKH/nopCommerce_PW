import dotenv from 'dotenv';

dotenv.config();

export const env = {
    baseUrl: process.env.BASE_URL || '',
    browser: process.env.BROWSER || 'chromium',
    headless: process.env.HEADLESS === 'true',
    username: process.env.USERNAME || '',
    password: process.env.PASSWORD || '',
    timeout: Number(process.env.TIMEOUT) || 30000,
};