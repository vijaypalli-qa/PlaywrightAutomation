const winston = require('winston');
const path = require('path');

// Determine environment (default to 'dev')
const env = process.env.TEST_ENV || 'dev';

// Define custom log levels
const logLevels = {
  levels: {
    fatal: 0,
    error: 1,
    warn: 2,
    info: 3,
    debug: 4,
  },
  colors: {
    fatal: 'red bold',
    error: 'red',
    warn: 'yellow',
    info: 'green',
    debug: 'blue',
  },
};

// Define log format
const logFormat = winston.format.printf(({ level, message, timestamp }) => {
  return `[${timestamp}] [${level.toUpperCase()}]: ${message}`;
});

// Configure logger
const logger = winston.createLogger({
  levels: logLevels.levels,
  level: env === 'prod' ? 'warn' : 'debug',
  format: winston.format.combine(
    winston.format.colorize({ all: true }),
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    logFormat
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({
      filename: path.join(__dirname, '../logs/test.log'),
      level: 'info',
    }),
  ],
});

winston.addColors(logLevels.colors);

module.exports = logger;
