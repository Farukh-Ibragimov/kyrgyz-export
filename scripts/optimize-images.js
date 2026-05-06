const fs = require('fs');
const path = require('path');

// Путь к папке с изображениями
const imagesDir = path.join(__dirname, '../src/shared/assets/images');
const benefitsDir = path.join(__dirname, '../src/modules/main-hero-block/benefits-block/assets');

// Создаем WebP версии для больших изображений
const imagesToOptimize = [
  'MainBgStart.jpg',
  'VendorsPageHero.png', 
  'RexPageHero.jpg',
  'ExportCaravanHeroBackground.jpg',
  'StepsToExportHeroBG.jpg',
  'AnalyticsHeroBackground.jpg',
  'ServicesBackground.jpg'
];

const benefitsImages = ['benefit1.jpg', 'benefit2.jpg', 'benefit3.jpg'];

// Функция для создания оптимизированных версий
function createOptimizedVersions() {
  console.log('Creating optimized image versions...');
  
  // Для hero изображений
  imagesToOptimize.forEach(img => {
    const originalPath = path.join(imagesDir, img);
    if (fs.existsSync(originalPath)) {
      const webpPath = originalPath.replace(/\.(jpg|png)$/, '.webp');
      const smallPath = originalPath.replace(/\.(jpg|png)$/, '-small.webp');
      
      console.log(`Need to optimize: ${img}`);
      console.log(`  Original: ${originalPath}`);
      console.log(`  WebP version: ${webpPath}`);
      console.log(`  Small version: ${smallPath}`);
    }
  });
  
  // Для benefits изображений
  benefitsImages.forEach(img => {
    const originalPath = path.join(benefitsDir, img);
    if (fs.existsSync(originalPath)) {
      const webpPath = originalPath.replace(/\.jpg$/, '.webp');
      console.log(`Need to optimize: ${img}`);
      console.log(`  Original: ${originalPath}`);
      console.log(`  WebP version: ${webpPath}`);
    }
  });
}

createOptimizedVersions();
