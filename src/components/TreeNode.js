import React, { useState, useRef, useEffect } from 'react';
import './TreeNode.css';
import { generateId, addNode, deleteNode, renameNode } from '../treeUtils';

function TreeNode({ node, depth, onUpdate, onDelete }) {
  const [isOpen, setIsOpen] = useState(true);
  const [isRenaming, setIsRenaming] = useState(false);
  const [renameValue, setRenameValue] = useState(node.name);
  const [hovered, setHovered] = useState(false);
  const [addingType, setAddingType] = useState(null); // 'file' | 'folder' | null
  const [newItemName, setNewItemName] = useState('');
  const renameInputRef = useRef(null);
  const addInputRef = useRef(null);

  useEffect(() => {
    if (isRenaming && renameInputRef.current) {
      renameInputRef.current.focus();
      renameInputRef.current.select();
    }
  }, [isRenaming]);

  useEffect(() => {
    if (addingType && addInputRef.current) {
      addInputRef.current.focus();
    }
  }, [addingType]);

  const handleRenameSubmit = () => {
    const trimmed = renameValue.trim();
    if (trimmed && trimmed !== node.name) {
      onUpdate((prev) => renameNode(prev, node.id, trimmed));
    }
    setIsRenaming(false);
  };

  const handleRenameKeyDown = (e) => {
    if (e.key === 'Enter') handleRenameSubmit();
    if (e.key === 'Escape') {
      setRenameValue(node.name);
      setIsRenaming(false);
    }
  };

  const handleAddItem = () => {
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
    onUpdate((prev) => addNode(prev, node.id, newNode));
    setAddingType(null);
    setNewItemName('');
    setIsOpen(true);
  };

  const handleAddKeyDown = (e) => {
    if (e.key === 'Enter') handleAddItem();
    if (e.key === 'Escape') {
      setAddingType(null);
      setNewItemName('');
    }
  };

  const indentPx = depth * 16;

  return (
    <div className="tree-node-wrapper">
      {/* Row */}
      <div
        className={`tree-row ${hovered ? 'hovered' : ''}`}
        style={{ paddingLeft: `${indentPx + 8}px` }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Toggle / spacer */}
        <span
          className={`toggle-icon ${node.type === 'folder' ? 'folder-toggle' : 'file-spacer'}`}
          onClick={() => node.type === 'folder' && setIsOpen((o) => !o)}
        >
          {node.type === 'folder' ? (isOpen ? '▾' : '▸') : ''}
        </span>

        {/* Icon */}
        <span className="node-icon">
          {node.type === 'folder' ? (isOpen ? '📂' : '📁') : '📄'}
        </span>

        {/* Name / rename input */}
        {isRenaming ? (
          <input
            ref={renameInputRef}
            className="rename-input"
            value={renameValue}
            onChange={(e) => setRenameValue(e.target.value)}
            onBlur={handleRenameSubmit}
            onKeyDown={handleRenameKeyDown}
          />
        ) : (
          <span
            className="node-name"
            onDoubleClick={() => setIsRenaming(true)}
          >
            {node.name}
          </span>
        )}

        {/* Action buttons */}
        {hovered && !isRenaming && (
          <span className="row-actions">
            {node.type === 'folder' && (
              <>
                <button
                  className="action-btn"
                  title="New File inside"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAddingType('file');
                    setIsOpen(true);
                  }}
                >
                  + File
                </button>
                <button
                  className="action-btn"
                  title="New Folder inside"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAddingType('folder');
                    setIsOpen(true);
                  }}
                >
                  + Folder
                </button>
              </>
            )}
            <button
              className="action-btn rename-btn"
              onClick={(e) => {
                e.stopPropagation();
                setRenameValue(node.name);
                setIsRenaming(true);
              }}
            >
              Rename
            </button>
            <button
              className="action-btn delete-btn"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(node.id);
              }}
            >
              Delete
            </button>
          </span>
        )}
      </div>

      {/* Children */}
      {node.type === 'folder' && isOpen && (
        <div className="children">
          {(node.children || []).map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              depth={depth + 1}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))}

          {/* Inline add input */}
          {addingType && (
            <div
              className="add-item-row"
              style={{ paddingLeft: `${(depth + 1) * 16 + 8}px` }}
            >
              <span className="node-icon">{addingType === 'folder' ? '📁' : '📄'}</span>
              <input
                ref={addInputRef}
                className="add-input"
                placeholder={addingType === 'folder' ? 'Folder name...' : 'File name...'}
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                onBlur={handleAddItem}
                onKeyDown={handleAddKeyDown}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default TreeNode;
