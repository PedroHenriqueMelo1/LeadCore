import { pino } from "pino";

export const logger = pino({
  level: 'error',
  timestamp: pino.stdTimeFunctions.isoTime,
  transport: {
    target: 'pino/file',
    options: {destination: './logs/error.log'}
  }
})
