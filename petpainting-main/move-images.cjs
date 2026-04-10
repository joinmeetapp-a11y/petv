const fs = require('fs');
const path = require('path');

const sourceDir = '/home/antonio/Dog Breed Pics';
const targetBaseDir = '/home/antonio/PetV1/petpainting-main/public/seo/dogs';

console.log(`Reading from ${sourceDir}`);

// Ensure source exists
if (!fs.existsSync(sourceDir)) {
    console.error(`Source directory not found: ${sourceDir}`);
    process.exit(1);
}

// Get all files
try {
    const files = fs.readdirSync(sourceDir);
    console.log(`Found ${files.length} files`);

    files.forEach(file => {
        if (!file.match(/\.(jpeg|jpg)$/i)) {
            return;
        }

        const slug = toSlug(file);
        const targetDir = path.join(targetBaseDir, slug);
        const targetFilename = `watercolor-${slug}-dog-painting.jpeg`;
        const targetPath = path.join(targetDir, targetFilename);

        console.log(`Processing ${file} -> ${slug}`);

        // Create directory
        if (!fs.existsSync(targetDir)) {
            fs.mkdirSync(targetDir, { recursive: true });
        }

        // Copy file
        fs.copyFileSync(path.join(sourceDir, file), targetPath);
        console.log(`  Copied to ${targetPath}`);
    });
} catch (e) {
    console.error("Error:", e);
}

// Function to normalize filename to slug
function toSlug(filename) {
    const nameWithoutExt = path.parse(filename).name;
    return nameWithoutExt
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '-');
}
