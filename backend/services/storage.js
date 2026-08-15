const fs = require('fs').promises;
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');

/**
 * Read data from a JSON file in data/ directory
 * @param {string} filename - e.g. 'bookings.json'
 * @returns {Promise<Array|Object>} Parsed JSON content
 */
async function readData(filename) {
  try {
    const filePath = path.join(DATA_DIR, filename);
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filename}:`, error.message);
    return [];
  }
}

/**
 * Write data to a JSON file in data/ directory
 * @param {string} filename - e.g. 'bookings.json'
 * @param {Array|Object} data - Content to write
 */
async function writeData(filename, data) {
  try {
    const filePath = path.join(DATA_DIR, filename);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error(`Error writing to ${filename}:`, error.message);
    return false;
  }
}

module.exports = {
  readData,
  writeData
};
