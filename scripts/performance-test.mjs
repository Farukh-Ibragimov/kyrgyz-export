#!/usr/bin/env node

/**
 * Performance testing script
 * Tests various performance metrics and generates a report
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Performance thresholds
const THRESHOLDS = {
  FCP: 1800, // First Contentful Paint (ms)
  LCP: 2500, // Largest Contentful Paint (ms)
  FID: 100,  // First Input Delay (ms)
  CLS: 0.1,  // Cumulative Layout Shift
  TTFB: 800, // Time to First Byte (ms)
  BUNDLE_SIZE: 250000, // Max bundle size (bytes)
  API_RESPONSE: 3000, // Max API response time (ms)
};

function runPerformanceTests() {
  console.log('Running performance tests...\n');

  const results = {
    timestamp: new Date().toISOString(),
    tests: [],
    summary: {
      passed: 0,
      failed: 0,
      warnings: 0
    }
  };

  // Test 1: Check bundle sizes
  console.log('1. Checking bundle sizes...');
  const distPath = path.join(__dirname, '../dist');
  if (fs.existsSync(distPath)) {
    const bundleSizeTest = checkBundleSizes(distPath);
    results.tests.push(bundleSizeTest);
    if (bundleSizeTest.passed) {
      results.summary.passed++;
    } else {
      results.summary.failed++;
    }
  } else {
    console.log('   Skip: Build directory not found. Run `npm run build` first.');
    results.tests.push({
      name: 'Bundle Size Check',
      passed: false,
      message: 'Build directory not found'
    });
    results.summary.failed++;
  }

  // Test 2: Check package.json for performance optimizations
  console.log('2. Checking package.json optimizations...');
  const packageJsonTest = checkPackageJson();
  results.tests.push(packageJsonTest);
  if (packageJsonTest.passed) {
    results.summary.passed++;
  } else {
    results.summary.warnings++;
  }

  // Test 3: Check vite config optimizations
  console.log('3. Checking Vite configuration...');
  const viteConfigTest = checkViteConfig();
  results.tests.push(viteConfigTest);
  if (viteConfigTest.passed) {
    results.summary.passed++;
  } else {
    results.summary.warnings++;
  }

  // Test 4: Check for lazy loading implementation
  console.log('4. Checking lazy loading implementation...');
  const lazyLoadingTest = checkLazyLoading();
  results.tests.push(lazyLoadingTest);
  if (lazyLoadingTest.passed) {
    results.summary.passed++;
  } else {
    results.summary.warnings++;
  }

  // Generate report
  generateReport(results);

  console.log('\nPerformance tests completed!');
  console.log(`Results: ${results.summary.passed} passed, ${results.summary.warnings} warnings, ${results.summary.failed} failed`);

  return results.summary.failed === 0;
}

function checkBundleSizes(distPath) {
  const bundles = [];
  let totalSize = 0;

  function scanDirectory(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        scanDirectory(filePath);
      } else if (file.endsWith('.js') || file.endsWith('.css')) {
        const size = stat.size;
        bundles.push({
          name: file,
          size: size,
          path: filePath
        });
        totalSize += size;
      }
    });
  }

  scanDirectory(distPath);

  const largestBundle = bundles.reduce((max, bundle) => 
    bundle.size > max.size ? bundle : max, bundles[0]);

  const passed = totalSize < THRESHOLDS.BUNDLE_SIZE;
  
  console.log(`   Total bundle size: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`   Largest bundle: ${largestBundle.name} (${(largestBundle.size / 1024).toFixed(2)} KB)`);
  
  return {
    name: 'Bundle Size Check',
    passed: passed,
    message: passed ? 
      `Total size: ${(totalSize / 1024 / 1024).toFixed(2)} MB` :
      `Bundle too large: ${(totalSize / 1024 / 1024).toFixed(2)} MB > ${THRESHOLDS.BUNDLE_SIZE / 1024 / 1024} MB`,
    details: {
      totalSize,
      bundles: bundles.sort((a, b) => b.size - a.size).slice(0, 5)
    }
  };
}

function checkPackageJson() {
  const packageJsonPath = path.join(__dirname, '../package.json');
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  
  const optimizations = [];
  
  // Check for terser
  if (packageJson.devDependencies?.terser) {
    optimizations.push('terser for minification');
  }
  
  // Check for React Query
  if (packageJson.dependencies?.['@tanstack/react-query']) {
    optimizations.push('React Query for caching');
  }
  
  // Check for modern React
  if (packageJson.dependencies?.react && packageJson.dependencies.react.startsWith('^19')) {
    optimizations.push('modern React version');
  }

  const passed = optimizations.length >= 2;
  
  console.log(`   Found optimizations: ${optimizations.join(', ')}`);
  
  return {
    name: 'Package.json Optimizations',
    passed: passed,
    message: passed ? 
      `Good optimization setup: ${optimizations.length} optimizations found` :
      'Consider adding more performance optimizations',
    details: { optimizations }
  };
}

function checkViteConfig() {
  const viteConfigPath = path.join(__dirname, '../vite.config.ts');
  
  if (!fs.existsSync(viteConfigPath)) {
    return {
      name: 'Vite Configuration',
      passed: false,
      message: 'vite.config.ts not found'
    };
  }

  const config = fs.readFileSync(viteConfigPath, 'utf8');
  
  const optimizations = [];
  
  if (config.includes('manualChunks')) {
    optimizations.push('code splitting');
  }
  
  if (config.includes('terserOptions')) {
    optimizations.push('production optimizations');
  }
  
  if (config.includes('target:')) {
    optimizations.push('build target configuration');
  }

  const passed = optimizations.length >= 2;
  
  console.log(`   Found optimizations: ${optimizations.join(', ')}`);
  
  return {
    name: 'Vite Configuration',
    passed: passed,
    message: passed ? 
      `Good Vite setup: ${optimizations.length} optimizations found` :
      'Consider adding more Vite optimizations',
    details: { optimizations }
  };
}

function checkLazyLoading() {
  const srcPath = path.join(__dirname, '../src');
  let lazyLoadingFound = false;
  let lazyImageFound = false;
  let lazyComponentFound = false;

  function scanDirectory(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        scanDirectory(filePath);
      } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
        const content = fs.readFileSync(filePath, 'utf8');
        
        if (content.includes('lazy(') || content.includes('React.lazy')) {
          lazyComponentFound = true;
        }
        
        if (content.includes('loading="lazy"') || content.includes('IntersectionObserver')) {
          lazyImageFound = true;
        }
        
        if (content.includes('LazyImage') || content.includes('LazyComponent')) {
          lazyLoadingFound = true;
        }
      }
    });
  }

  scanDirectory(srcPath);

  const optimizations = [];
  if (lazyComponentFound) optimizations.push('lazy components');
  if (lazyImageFound) optimizations.push('lazy images');
  if (lazyLoadingFound) optimizations.push('custom lazy loading');

  const passed = optimizations.length >= 1;
  
  console.log(`   Found optimizations: ${optimizations.join(', ')}`);
  
  return {
    name: 'Lazy Loading Implementation',
    passed: passed,
    message: passed ? 
      `Good lazy loading: ${optimizations.join(', ')}` :
      'Consider implementing lazy loading for better performance',
    details: { optimizations }
  };
}

function generateReport(results) {
  const reportPath = path.join(__dirname, '../performance-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(results, null, 2));
  console.log(`\nDetailed report saved to: ${reportPath}`);
}

// Run tests
runPerformanceTests();
