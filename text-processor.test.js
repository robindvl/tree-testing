import test from 'node:test';
import assert from 'node:assert';
import { Readable, Writable } from 'node:stream';

import { TextProcessor } from './text-processor.js';

async function stream(processor, pushDataFn) {
  const readable = new Readable({
    objectMode: true,
    read() {
      pushDataFn.call(this);
    }
  });

  const chunksReceived = [];
  const writable = new Writable({
    objectMode: true,
    write(chunk, encoding, callback) {
      chunksReceived.push(chunk.toString());
      callback();
    }
  });

  readable.pipe(processor).pipe(writable);

  await new Promise((resolve, reject) => {
    writable.on('finish', resolve);
    writable.on('error', reject);
    readable.on('error', reject);
    processor.on('error', reject);
  });

  return chunksReceived;
}

test('TextProcessor - _transform и _flush - обрабатывает текст и считает слова', async () => {
  const processor = new TextProcessor();

  const chunk1 = "Hello world hello";
  const chunk2 = "test World";

  const chunksReceived = await stream(processor, function() {
    this.push(chunk1);
    this.push(chunk2);
    this.push(null);
  });

  const expectedResultArray = [2, 1, 2];
  const finalOutputString = chunksReceived.join('');
  
  if (!finalOutputString) {
    assert.deepStrictEqual([], expectedResultArray, 'Ожидался результат, но получен пустой выход');
  } else {
    const actualResultArray = JSON.parse(finalOutputString);
    assert.deepStrictEqual(actualResultArray, expectedResultArray, 'Результат обработки слов неверен');
  }
});


test('TextProcessor - _transform - обрабатывает пустой чанк', async () => {
  const processor = new TextProcessor();
  const inputChunk = "";
  
  const chunksReceived = await stream(processor, function() {
    this.push(inputChunk);
    this.push(null);
  });
  
  const expectedResultArray = [];
  const finalOutputString = chunksReceived.join('');

  if (!finalOutputString) {
    assert.deepStrictEqual([], expectedResultArray, 'Ожидался пустой результат для пустого чанка');
  } else {
    const actualResultArray = JSON.parse(finalOutputString);
    assert.deepStrictEqual(actualResultArray, expectedResultArray, 'Результат для пустого чанка неверен');
  }
});

test('TextProcessor - _transform - обрабатывает чанк только с пунктуацией', async () => {
  const processor = new TextProcessor();
  const inputChunk = " , ! ? . ";
  
  const chunksReceived = await stream(processor, function() {
    this.push(inputChunk);
    this.push(null);
  });

  const expectedResultArray = [];
  const finalOutputString = chunksReceived.join('');

  if (!finalOutputString) {
    assert.deepStrictEqual([], expectedResultArray, 'Ожидался пустой результат для чанка с пунктуацией');
  } else {
    const actualResultArray = JSON.parse(finalOutputString);
    assert.deepStrictEqual(actualResultArray, expectedResultArray, 'Результат для чанка с пунктуацией неверен');
  }
});
