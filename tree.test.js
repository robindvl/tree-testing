import test, { describe, it } from 'node:test';
import assert from 'node:assert';

import { printTree } from './tree.js';

test('Простой пример' , () => {
  const data = {
    name: 1,
    items: [
      {
        name: 2,
        items: [{ name: 3 }, { name: 4 }]
      },
      {
        name: 5,
        items: [{ name: 6 }]
      }
    ]
  };
  
  const expectedOutput = `└── 1\n ├── 2\n │ ├── 3\n │ └── 4\n └── 5\n  └── 6\n`;

  assert.strictEqual(printTree(data), expectedOutput);
});

test('Пустой входной объект' , () => {
  const data = {};
  
  const expectedOutput = ``;

  assert.strictEqual(printTree(data), expectedOutput);
});

test('Глубоко вложенное дерево', () => {
  const data = {
    name: 'level1',
    items: [
      {
        name: 'level2_a',
        items: [
          {
            name: 'level3_a1',
            items: [
              { name: 'level4_a1_leaf1' },
              { name: 'level4_a1_leaf2' }
            ]
          }
        ]
      },
      {
        name: 'level2_b',
        items: [
          { name: 'level3_b1' }
        ]
      }
    ]
  };

  const expectedOutput = `└── level1\n ├── level2_a\n │ └── level3_a1\n │  ├── level4_a1_leaf1\n │  └── level4_a1_leaf2\n └── level2_b\n  └── level3_b1\n`;

  assert.strictEqual(printTree(data), expectedOutput);
});

describe('С префиксом два пробела', () => {
  it('Базовый пример', () => {
    const data = { name: 'root' };
    const prefix = '  ';
    const expectedOutput = `  └── root\n`;
    
    assert.strictEqual(printTree(data, prefix), expectedOutput);
  });

  it('С вложенными элементами', () => {
    const data = {
      name: 'root',
      items: [{ name: 'child' }]
    };
    const prefix = '  ';
    const expectedOutput = `  └── root\n   └── child\n`;

    assert.strictEqual(printTree(data, prefix), expectedOutput);
  });
});

describe('Проверка некорректного типа данных', () => {
  it('number', () => {
    assert.strictEqual(printTree(123), '');
  });

  it('string', () => {
    assert.strictEqual(printTree('строка'), '');
  });

  it('null', () => {
    assert.strictEqual(printTree(null), '');
  });

  it('undefined', () => {
    assert.strictEqual(printTree(undefined), '');
  });

  it('array', () => {
    assert.strictEqual(printTree([]), '');
  });
});

describe('Проверка отсутствующих свойств', () => {
  it('Нет name у корня', () => {
    const data = { items: [{ name: 'child' }] };
    const expectedOutput = '└── \n └── child\n';

    assert.strictEqual(printTree(data), expectedOutput);
  });

  it('Нет name у дочернего', () => {
    const data = { name: 'root', items: [{}] };
    const expectedOutput = '└── root\n └── \n';

    assert.strictEqual(printTree(data), expectedOutput);
  });

  it('Некорректный элемент', () => {
    const data = { name: 'root', items: [123] };
    const expectedOutput = '└── root\n';

    assert.strictEqual(printTree(data), expectedOutput);
  });

  it('С пустым массивом элементов', () => {
    const data = {
      name: 'root',
      items: []
    };
    const expectedOutput = `└── root\n`;

    assert.strictEqual(printTree(data), expectedOutput);
  });

  it('С элементами, но это пустые объекты', () => {
    const data = {
      name: 'root',
      items: [{}, { name: 'child' }]
    };
    const expectedOutput = `└── root\n ├── \n └── child\n`;

    assert.strictEqual(printTree(data), expectedOutput);
  });

  it('Только name без items', () => {
    const data = { name: 'root' };
    const expectedOutput = `└── root\n`;

    assert.strictEqual(printTree(data), expectedOutput);
  });
});

describe('Граничные случаи', () => {
  it('Один элемент в items', () => {
    const data = {
      name: 'root',
      items: [{ name: 'onlyChild' }]
    };
    const expectedOutput = `└── root\n └── onlyChild\n`;
    assert.strictEqual(printTree(data), expectedOutput);
  });

  it('Множество элементов в items', () => {
    const data = {
      name: 'root',
      items: [
        { name: 'child1' },
        { name: 'child2' },
        { name: 'child3' },
        { name: 'child4' }
      ]
    };
    const expectedOutput = `└── root\n ├── child1\n ├── child2\n ├── child3\n └── child4\n`;
    assert.strictEqual(printTree(data), expectedOutput);
  });
});

describe('Особые случаи', () => {
  it('Вложенные пустые объекты', () => {
    const data = {
      name: 'root',
      items: [
        { name: 'child1', items: [{}] },
        { name: 'child2', items: [{ name: 'grandchild' }] }
      ]
    };
    const expectedOutput = `└── root\n ├── child1\n │ └── \n └── child2\n  └── grandchild\n`;

    assert.strictEqual(printTree(data), expectedOutput);
  });
});
