import path from 'path'
import { createLogger, format, transports } from 'winston'
// use require to avoid missing types for the rotate module
const DailyRotateFile = require('winston-daily-rotate-file')

const logDir = path.join(process.cwd(), 'logs')

const jsonFormat = format.combine(format.timestamp(), format.errors({ stack: true }), format.json())

const logger = createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: jsonFormat,
  transports: [
    new DailyRotateFile({
      filename: `${logDir}/%DATE%-combined.log`,
      datePattern: 'YYYY-MM-DD',
      maxFiles: '14d',
      zippedArchive: true,
      level: 'info',
    }),
    new DailyRotateFile({
      filename: `${logDir}/%DATE%-error.log`,
      datePattern: 'YYYY-MM-DD',
      maxFiles: '30d',
      zippedArchive: true,
      level: 'error',
    }),
  ],
  exceptionHandlers: [new transports.File({ filename: path.join(logDir, 'exceptions.log') }), new transports.Console()],
})

if (process.env.NODE_ENV !== 'production') {
  logger.add(new transports.Console({ format: format.combine(format.colorize(), format.simple()) }))
}

export default logger
