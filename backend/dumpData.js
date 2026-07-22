const fs = require('fs');
const path = require('path');

const frontendMockDataPath = path.join(__dirname, '../frontend/reactproj/src/data/mockData.js');
let mockDataContent = fs.readFileSync(frontendMockDataPath, 'utf8');

// Replace export const with const
mockDataContent = mockDataContent.replace(/export const/g, 'const');

// Append module.exports
mockDataContent += `\n\nmodule.exports = { products, brands, categories };\n`;

fs.writeFileSync(path.join(__dirname, 'data', 'mockDataCJS.js'), mockDataContent);
console.log('Done generating mockDataCJS.js');
