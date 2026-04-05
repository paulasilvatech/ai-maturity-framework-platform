import { tx } from '@/i18n';
import type { FlowNode, FlowConnection, Lang } from '@/types';

interface FlowDiagramProps {
  nodes: FlowNode[];
  connections: FlowConnection[];
  lang: Lang;
  onNodeClick?: (id: string) => void;
  activeNode?: string | null;
  width?: number;
  height?: number;
}

export function FlowDiagram({
  nodes,
  connections,
  lang,
  onNodeClick,
  activeNode,
  width = 900,
  height = 400,
}: FlowDiagramProps) {
  const nodeMap = Object.fromEntries(nodes.map(n => [n.id, n]));

  return (
    <div className="relative bg-neutral-card border border-neutral-border rounded-card overflow-auto">
      <svg width={width} height={height} className="min-w-full">
        <defs>
          <marker id="flow-arrow" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#605E5C" />
          </marker>
          {/* Colored arrow variants */}
          {['#F25022', '#7FBA00', '#00A4EF', '#FFB900', '#0078D4', '#5C2D91'].map(color => (
            <marker key={color} id={`arrow-${color.slice(1)}`} markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill={color} />
            </marker>
          ))}
        </defs>

        {/* Connections */}
        {connections.map((conn, i) => {
          const from = nodeMap[conn.from];
          const to = nodeMap[conn.to];
          if (!from || !to) return null;
          const arrowColor = conn.color || '#605E5C';
          const markerId = conn.color ? `arrow-${conn.color.slice(1)}` : 'flow-arrow';
          return (
            <g key={i}>
              <line
                x1={from.x + 60} y1={from.y + 20}
                x2={to.x - 10} y2={to.y + 20}
                stroke={arrowColor} strokeWidth="2" markerEnd={`url(#${markerId})`}
              />
              {conn.label && (
                <text
                  x={(from.x + 60 + to.x - 10) / 2}
                  y={(from.y + 20 + to.y + 20) / 2 - 8}
                  textAnchor="middle" fill="#605E5C" fontSize="11"
                >
                  {tx(conn.label, lang)}
                </text>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map(node => {
          const isActive = activeNode === node.id;
          return (
            <g
              key={node.id}
              className="cursor-pointer"
              onClick={() => onNodeClick?.(node.id)}
            >
              <rect
                x={node.x} y={node.y} width={120} height={40} rx={8}
                fill="white" stroke={node.color} strokeWidth={isActive ? 3 : 2}
                filter={isActive ? 'url(#shadow)' : undefined}
              />
              {node.icon && (
                <text x={node.x + 12} y={node.y + 26} fontSize="14">{node.icon}</text>
              )}
              <text
                x={node.icon ? node.x + 32 : node.x + 60}
                y={node.y + 26}
                textAnchor={node.icon ? 'start' : 'middle'}
                fill="#323130" fontSize="12" fontWeight="600"
                fontFamily="Segoe UI, sans-serif"
              >
                {tx(node.label, lang)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
