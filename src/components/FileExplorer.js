import React, { useState, useRef, useEffect } from 'react';
import './FileExplorer.css';
import TreeNode from './TreeNode';
import { generateId, addNode, deleteNode } from '../treeUtils';

const INITIAL_TREE = [
  {
    id: generateId(),
    name: 'src',
    type: 'folder',
    children: [
      {
        id: generateId(),
        name: 'components',
        type: 'folder',
        children: [
          { id: generateId(), name: 'Button.jsx', type: 'file' },
          { id: generateId(), name: 'Tree.jsx', type: 'file' },
          { id: generateId(), name: 'TreeNode.jsx', type: 'file' },
        ],
      },
      { id: generateId(), name: 'App.jsx', type: 'file' },
      { id: generateId(), name: 'main.jsx', type: 'file' },
      { id: generateId(), name: 'index.css', type: 'file' },
    ],
  },
  {
    id: generateId(),
    name: 'public',
    type: 'folder',
    children: [],
  },
  { id: generateId(), name: 'package.json', type: 'file' },
  { id: generateId(), name: 'README.md', type: 'file' },
];

function FileExplorer() {
  const [tree, setTree] = useState(INITIAL_TREE);
  const [addingType, setAddingType] = useState(null); // 'file' | 'folder'
  const [newItemName, setNewItemName] = useState('');
  const addInputRef = useRef(null);

  useEffect(() => {
    if (addingType && addInputRef.current) {
      addInputRef.current.focus();
    }
  }, [addingType]);

  const handleDelete = (id) => {
    setTree((prev) => deleteNode(prev, id));
  };

  const handleAddRoot = () => {
    const trimmed = newItemName.trim();
    if (!trimmed) {
      setAddingType(null);
      setNewItemName('');
      return;
    }
    const newNode = {
      id: generateId(),
      name: trimmed,
      type: addingType,
      ...(addingType === 'folder' ? { children: [] } : {}),
    };
    setTree((prev) => addNode(prev, null, newNode));
    setAddingType(null);
    setNewItemName('');
  };

  const handleAddKeyDown = (e) => {
    if (e.key === 'Enter') handleAddRoot();
    if (e.key === 'Escape') {
      setAddingType(null);
      setNewItemName('');
    }
  };

  return (
    <div className="explorer-window">
      {/* Title bar */}
      <div className="title-bar">
        <div className="traffic-lights">
          <span className="light red" />
          <span className="light yellow" />
          <span className="light green" />
        </div>
        <span className="title-text">File Explorer</span>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <button
          className="toolbar-btn"
          onClick={() => {
            setAddingType('file');
            setNewItemName('');
          }}
        >
          <span>＋</span> New File
        </button>
        <button
          className="toolbar-btn"
          onClick={() => {
            setAddingType('folder');
            setNewItemName('');
          }}
        >
          <span>＋</span> New Folder
        </button>
      </div>

      {/* Tree area */}
      <div className="tree-area">
        {tree.map((node) => (
          <TreeNode
            key={node.id}
            node={node}
            depth={0}
            onUpdate={setTree}
            onDelete={handleDelete}
          />
        ))}

        {/* Root-level add input */}
        {addingType && (
          <div className="root-add-row">
            <span className="node-icon">{addingType === 'folder' ? '📁' : '📄'}</span>
            <input
              ref={addInputRef}
              className="root-add-input"
              placeholder={addingType === 'folder' ? 'Folder name...' : 'File name...'}
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              onBlur={handleAddRoot}
              onKeyDown={handleAddKeyDown}
            />
          </div>
        )}

        {tree.length === 0 && !addingType && (
          <div className="empty-hint">No files yet. Click "+ New File" or "+ New Folder" to get started.</div>
        )}
      </div>
    </div>
  );
}

export default FileExplorer;
