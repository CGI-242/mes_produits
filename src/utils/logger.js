const LOG_LEVELS = { debug: 0, info: 1, warn: 2, error: 3, none: 4 };

const ENV = process.env.NODE_ENV || 'development';
const LEVEL = LOG_LEVELS[process.env.REACT_APP_LOG_LEVEL] ?? (ENV === 'production' ? LOG_LEVELS.warn : LOG_LEVELS.debug);

function format(level, module, message) {
  const ts = new Date().toISOString();
  return `[${ts}] [${level.toUpperCase()}] [${module}] ${message}`;
}

function createLogger(module) {
  return {
    debug(msg, ...args) {
      if (LEVEL <= LOG_LEVELS.debug) console.debug(format('debug', module, msg), ...args);
    },
    info(msg, ...args) {
      if (LEVEL <= LOG_LEVELS.info) console.info(format('info', module, msg), ...args);
    },
    warn(msg, ...args) {
      if (LEVEL <= LOG_LEVELS.warn) console.warn(format('warn', module, msg), ...args);
    },
    error(msg, ...args) {
      if (LEVEL <= LOG_LEVELS.error) console.error(format('error', module, msg), ...args);
    },
  };
}

export default createLogger;
