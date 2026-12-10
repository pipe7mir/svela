const RESET = '\x1b[0m';
const CYAN = '\x1b[36m';
const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const RED = '\x1b[31m';
const BOLD = '\x1b[1m';

export const log = {
  info(msg: string): void {
    console.log(`${CYAN}[info]${RESET} ${msg}`);
  },
  success(msg: string): void {
    console.log(`${GREEN}[ok]${RESET} ${msg}`);
  },
  warn(msg: string): void {
    console.warn(`${YELLOW}[warn]${RESET} ${msg}`);
  },
  error(msg: string): void {
    console.error(`${RED}[error]${RESET} ${msg}`);
  },
  step(index: number, title: string): void {
    console.log(`\n${BOLD}${CYAN}==> [${String(index)}] ${title}${RESET}`);
  },
};
