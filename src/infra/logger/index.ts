import { pino } from "pino";

export const logger = pino({
  level: 'error',
  transport: {
    target: 'pino/file',
    options: {destination: './logs/error.log'}
  }
})
