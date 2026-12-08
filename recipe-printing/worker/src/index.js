import pdf from './recipe-sheet.pdf';
import { createHandler } from './core.js';

export default { fetch: createHandler(pdf) };
