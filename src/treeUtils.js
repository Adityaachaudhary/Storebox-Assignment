// Generate unique IDs
export function generateId() {
  return '_' + Math.random().toString(36).substr(2, 9);
}

// Find a node by ID (recursive)
export function findNode(nodes, id) {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children) {
      const found = findNode(node.children, id);
      if (found) return found;
    }
  }
  return null;
}

// Add a node inside a parent (or at root if parentId is null)
export function addNode(nodes, parentId, newNode) {
  if (parentId === null) {
    return [...nodes, newNode];
  }
  return nodes.map((node) => {
    if (node.id === parentId && node.type === 'folder') {
      return { ...node, children: [...(node.children || []), newNode] };
    }
    if (node.children) {
      return { ...node, children: addNode(node.children, parentId, newNode) };
    }
    return node;
  });
}

// Delete a node by ID
export function deleteNode(nodes, id) {
  return nodes
    .filter((node) => node.id !== id)
    .map((node) => {
      if (node.children) {
        return { ...node, children: deleteNode(node.children, id) };
      }
      return node;
    });
}

// Rename a node by ID
export function renameNode(nodes, id, newName) {
  return nodes.map((node) => {
    if (node.id === id) {
      return { ...node, name: newName };
    }
    if (node.children) {
      return { ...node, children: renameNode(node.children, id, newName) };
    }
    return node;
  });
}
