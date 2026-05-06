const fs = require('fs');
const path = require('path');

// Test build performance
async function testBuildPerformance() {
  console.log('🚀 Testing build performance...\n');

  const distPath = path.join(__dirname, '../dist');
  
  if (!fs.existsSync(distPath)) {
    console.log('❌ Build folder not found. Run "npm run build" first.');
    return;
  }

  // Get all JS files
  const jsFiles = [];
  const cssFiles = [];
  const imageFiles = [];

  function scanDirectory(dir) {
    const files = fs.readdirSync(dir);
    
    files.forEach(file => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        scanDirectory(filePath);
      } else {
        const ext = path.extname(file);
        const size = stat.size;
        
        if (ext === '.js') {
          jsFiles.push({ name: file, size, path: filePath });
        } else if (ext === '.css') {
          cssFiles.push({ name: file, size, path: filePath });
        } else if (['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg'].includes(ext)) {
          imageFiles.push({ name: file, size, path: filePath });
        }
      }
    });
  }

  scanDirectory(distPath);

  // Calculate totals
  const totalJSSize = jsFiles.reduce((sum, file) => sum + file.size, 0);
  const totalCSSSize = cssFiles.reduce((sum, file) => sum + file.size, 0);
  const totalImageSize = imageFiles.reduce((sum, file) => sum + file.size, 0);
  const totalSize = totalJSSize + totalCSSSize + totalImageSize;

  console.log('📊 Build Analysis Results:');
  console.log('='.repeat(50));
  
  console.log(`\n📦 Total Bundle Size: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`   JavaScript: ${(totalJSSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`   CSS: ${(totalCSSSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`   Images: ${(totalImageSize / 1024 / 1024).toFixed(2)} MB`);

  console.log('\n📄 Largest JavaScript Files:');
  jsFiles
    .sort((a, b) => b.size - a.size)
    .slice(0, 5)
    .forEach((file, index) => {
      console.log(`   ${index + 1}. ${file.name}: ${(file.size / 1024).toFixed(0)} KB`);
    });

  console.log('\n🖼️  Largest Image Files:');
  imageFiles
    .sort((a, b) => b.size - a.size)
    .slice(0, 5)
    .forEach((file, index) => {
      console.log(`   ${index + 1}. ${file.name}: ${(file.size / 1024).toFixed(0)} KB`);
    });

  // Performance recommendations
  console.log('\n💡 Performance Recommendations:');
  
  if (totalJSSize > 250 * 1024) {
    console.log('   ⚠️  JavaScript bundle is too large (>250KB)');
    console.log('      Consider more aggressive code splitting');
  } else {
    console.log('   ✅ JavaScript bundle size is good');
  }

  if (totalCSSSize > 100 * 1024) {
    console.log('   ⚠️  CSS bundle is large (>100KB)');
    console.log('      Consider CSS code splitting and removing unused styles');
  } else {
    console.log('   ✅ CSS bundle size is good');
  }

  const largeImages = imageFiles.filter(file => file.size > 500 * 1024);
  if (largeImages.length > 0) {
    console.log('   ⚠️  Found large images (>500KB):');
    largeImages.forEach(file => {
      console.log(`      - ${file.name}: ${(file.size / 1024).toFixed(0)} KB`);
    });
    console.log('      Consider WebP conversion and responsive images');
  } else {
    console.log('   ✅ Image sizes are optimized');
  }

  console.log('\n' + '='.repeat(50));
  console.log(`🎯 Overall Performance Score: ${calculatePerformanceScore(totalJSSize, totalCSSSize, totalImageSize)}/100`);
}

function calculatePerformanceScore(jsSize, cssSize, imageSize) {
  let score = 100;
  
  // JS size impact (max 40 points)
  if (jsSize > 1024 * 1024) score -= 40;
  else if (jsSize > 500 * 1024) score -= 25;
  else if (jsSize > 250 * 1024) score -= 10;
  
  // CSS size impact (max 20 points)
  if (cssSize > 200 * 1024) score -= 20;
  else if (cssSize > 100 * 1024) score -= 10;
  
  // Image size impact (max 40 points)
  if (imageSize > 5 * 1024 * 1024) score -= 40;
  else if (imageSize > 2 * 1024 * 1024) score -= 20;
  else if (imageSize > 1024 * 1024) score -= 10;
  
  return Math.max(0, score);
}

testBuildPerformance().catch(console.error);
