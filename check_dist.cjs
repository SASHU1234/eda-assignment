const fs = require('fs');
const c = fs.readFileSync('src/data.ts', 'utf8');

// Extract all rating+category pairs per sector
const sectorPattern = /"([^"]+)":\s*\[/g;
const reviewPattern = /"rating":\s*(\d),[\s\S]*?"issueCategory":\s*"([^"]+)"/g;

// Simple approach: find E-Commerce section and count
const reviews = [];
let m;
while ((m = reviewPattern.exec(c)) !== null) {
  reviews.push({ rating: parseInt(m[1]), cat: m[2] });
}

// Group by category, then count ratings
const byCat = {};
reviews.forEach(r => {
  if (!byCat[r.cat]) byCat[r.cat] = {1:0,2:0,3:0,4:0,5:0};
  byCat[r.cat][r.rating]++;
});

console.log('Category Rating Distribution (all sectors):');
Object.entries(byCat).forEach(([cat, ratings]) => {
  console.log(`  ${cat}: 1★=${ratings[1]} 2★=${ratings[2]} 3★=${ratings[3]} 4★=${ratings[4]} 5★=${ratings[5]}`);
});
console.log('\nTotal reviews:', reviews.length);
