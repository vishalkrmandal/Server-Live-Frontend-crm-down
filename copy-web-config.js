import { copyFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const source = join(__dirname, 'web.config');
const destination = join(__dirname, 'dist', 'web.config');

try {
    copyFileSync(source, destination);
    console.log('✓ web.config copied to dist folder');
} catch (error) {
    console.error('Error copying web.config:', error);
    process.exit(1);
}