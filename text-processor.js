import { Transform } from 'node:stream';

export class TextProcessor extends Transform {
  constructor() {
    super({ writableObjectMode: true });
    this.data = {};
  }

  _transform(chunk, encoding, callback) {
    const array = chunk
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .split(/\s+/)
      .filter(Boolean);

    for (let word of array) {
      const lowerCaseWord = word.toLowerCase(); 
      this.data[lowerCaseWord] = (this.data[lowerCaseWord] || 0) + 1;
    }
    callback(); 
  }
  
  _flush(callback) { 
    const sortedKeys = Object.keys(this.data).sort();
    const result = sortedKeys.map(key => this.data[key]);
    this.push(JSON.stringify(result));
    callback();
  } 
}

const test = () => console.log(3423)
