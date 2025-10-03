export function printTree(node, prefix = "") {
  if (!node || typeof node !== 'object' || (!node.name && !node.items)) {
    return '';
  }

  const printRecursive = (node, prefix, isLast = false) => {
    if (!node || typeof node !== 'object') {
      return '';
    }

    const name = node.name || '';
    let result = isLast
      ? `${prefix}└── ${name}\n`
      : `${prefix}├── ${name}\n`;

    if (node.hasOwnProperty('items')
      && Array.isArray(node.items)
      && node.items.length > 0
    ) {
      result = node.items.reduce((acc, item, index) => {
        return acc + printRecursive(item, `${prefix}${prefix && !isLast ? '│' : ''} `, index === node.items.length - 1);
      }, result)
    }

    return result;
  }

  return printRecursive(node, prefix, true);
}