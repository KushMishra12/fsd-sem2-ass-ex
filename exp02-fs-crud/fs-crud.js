// Experiment 2: Perform CRUD operations on files using the fs module
const fs = require('fs').promises;
const path = require('path');

const filePath = path.join(__dirname, 'sample.txt');
const renamedPath = path.join(__dirname, 'sample-renamed.txt');

async function runFileCRUD() {
  console.log('--- Experiment 2: File CRUD Operations (fs module) ---\n');

  try {
    // 1. CREATE
    await fs.writeFile(filePath, 'Hello! This file was created using Node.js fs module.\n', 'utf8');
    console.log('[CREATE] File created:', path.basename(filePath));

    // 2. READ
    let content = await fs.readFile(filePath, 'utf8');
    console.log('[READ]   Initial content:\n' + content.trim());

    // 3. UPDATE (append + verify)
    await fs.appendFile(filePath, 'Updated line: Appended via fs.appendFile().\n', 'utf8');
    content = await fs.readFile(filePath, 'utf8');
    console.log('\n[UPDATE] Content after append:\n' + content.trim());

    // 3b. RENAME (optional extra update step)
    await fs.rename(filePath, renamedPath);
    console.log(`\n[RENAME] Renamed ${path.basename(filePath)} -> ${path.basename(renamedPath)}`);

    // Verify renamed file still reads properly
    content = await fs.readFile(renamedPath, 'utf8');
    console.log('[READ]   Renamed file bytes:', Buffer.byteLength(content, 'utf8'));

    // 4. DELETE
    await fs.unlink(renamedPath);
    console.log('[DELETE] Deleted:', path.basename(renamedPath));

    console.log('\nAll fs CRUD operations completed successfully.');
  } catch (err) {
    console.error('Error during fs CRUD operations:', err.message);
    process.exitCode = 1;
  }
}

runFileCRUD();
