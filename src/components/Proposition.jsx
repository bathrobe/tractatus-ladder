import { useState } from 'react';

export function Proposition({ node, depth = 0, commentary }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = node.children && node.children.length > 0;
  const isMainProposition = !node.number.includes('.');
  const info = commentary?.[node.number];

  const depthIndent = depth * 24;

  return (
    <div className="proposition-wrapper">
      <div
        className={`proposition ${isMainProposition ? 'main-proposition' : ''} ${isExpanded ? 'expanded' : ''}`}
        style={{
          marginLeft: isMainProposition ? 0 : depthIndent,
          borderLeftColor: info?.color || '#718096'
        }}
      >
        <div
          className="proposition-header"
          onClick={() => hasChildren && setIsExpanded(!isExpanded)}
          style={{ cursor: hasChildren ? 'pointer' : 'default' }}
        >
          <span className="proposition-number">{node.number}</span>

          {hasChildren && (
            <span className="expand-indicator">
              {isExpanded ? '−' : '+'}
              <span className="child-count">{node.children.length}</span>
            </span>
          )}
        </div>

        <div className="proposition-text">{node.text}</div>

        {info && isMainProposition && (
          <div className="proposition-commentary">
            <span className="commentary-insight">{info.insight}</span>
          </div>
        )}
      </div>

      {isExpanded && hasChildren && (
        <div className="proposition-children">
          {node.children.map((child) => (
            <Proposition
              key={child.number}
              node={child}
              depth={depth + 1}
              commentary={commentary}
            />
          ))}
        </div>
      )}
    </div>
  );
}
