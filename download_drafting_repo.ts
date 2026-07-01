import fs from 'fs';
import path from 'path';
import https from 'https';
import AdmZip from 'adm-zip';

const ZIP_URL = 'https://api.github.com/repos/manojbillionaire/Drafting-Prompt-fixed/zipball';
const ZIP_PATH = path.join(process.cwd(), 'drafting_repo.zip');
const TEMP_DIR = path.join(process.cwd(), 'drafting_temp');

function downloadFile(url: string, dest: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      },
    };

    const request = (targetUrl: string) => {
      https.get(targetUrl, options, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302) {
          if (response.headers.location) {
            request(response.headers.location);
          } else {
            reject(new Error('Redirect location missing'));
          }
          return;
        }

        if (response.statusCode !== 200) {
          reject(new Error(`Failed to get '${targetUrl}' (${response.statusCode})`));
          return;
        }

        response.pipe(file);

        file.on('finish', () => {
          file.close();
          resolve();
        });
      }).on('error', (err) => {
        fs.unlink(dest, () => reject(err));
      });
    };

    request(url);
  });
}

async function main() {
  try {
    console.log(`Downloading zipball from ${ZIP_URL}...`);
    await downloadFile(ZIP_URL, ZIP_PATH);
    console.log('Download complete.');

    console.log('Extracting archive...');
    const zip = new AdmZip(ZIP_PATH);
    zip.extractAllTo(TEMP_DIR, true);
    console.log('Extraction complete.');

    const tempContents = fs.readdirSync(TEMP_DIR);
    console.log('Extracted directories:', tempContents);
    
    // List everything inside the extracted directory recursively
    function listFilesRecursive(dir: string, base: string = '') {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        const relPath = path.join(base, entry.name);
        if (entry.isDirectory()) {
          console.log(`[DIR] ${relPath}`);
          listFilesRecursive(fullPath, relPath);
        } else {
          console.log(`[FILE] ${relPath} (${fs.statSync(fullPath).size} bytes)`);
        }
      }
    }

    const rootSubdirName = tempContents.find((name) =>
      fs.lstatSync(path.join(TEMP_DIR, name)).isDirectory()
    );

    if (rootSubdirName) {
      listFilesRecursive(path.join(TEMP_DIR, rootSubdirName));
    } else {
      console.log('No subdirectories found.');
    }

  } catch (error) {
    console.error('Error during download/extract:', error);
  }
}

main();
