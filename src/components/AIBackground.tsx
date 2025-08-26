import React, { useEffect, useRef } from 'react';

const AIBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Programming-themed elements

    // Neural network nodes representing code connections
    const nodes: Array<{ x: number; y: number; vx: number; vy: number; connections: number[]; type: string }> = [];
    const nodeCount = 20;

    // Initialize nodes with programming themes
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        connections: [],
        type: ['function', 'class', 'variable', 'method'][Math.floor(Math.random() * 4)]
      });
    }

    // Create connections between nearby nodes
    nodes.forEach((node, i) => {
      nodes.forEach((otherNode, j) => {
        if (i !== j) {
          const distance = Math.sqrt(
            Math.pow(node.x - otherNode.x, 2) + Math.pow(node.y - otherNode.y, 2)
          );
          if (distance < 250) {
            node.connections.push(j);
          }
        }
      });
    });

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update node positions
      nodes.forEach(node => {
        node.x += node.vx;
        node.y += node.vy;

        // Bounce off edges
        if (node.x <= 0 || node.x >= canvas.width) node.vx *= -1;
        if (node.y <= 0 || node.y >= canvas.height) node.vy *= -1;

        // Keep nodes in bounds
        node.x = Math.max(0, Math.min(canvas.width, node.x));
        node.y = Math.max(0, Math.min(canvas.height, node.y));
      });

      // Draw connections (code dependencies)
      nodes.forEach((node, i) => {
        node.connections.forEach(connectionIndex => {
          const connectedNode = nodes[connectionIndex];
          const distance = Math.sqrt(
            Math.pow(node.x - connectedNode.x, 2) + Math.pow(node.y - connectedNode.y, 2)
          );
          
          if (distance < 250) {
            const opacity = 1 - (distance / 250);
            ctx.strokeStyle = `rgba(34, 211, 238, ${opacity * 0.4})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(connectedNode.x, connectedNode.y);
            ctx.stroke();
          }
        });
      });

      // Draw nodes (code elements)
      nodes.forEach(node => {
        // Different colors for different code elements
        let color = '#22d3ee';
        let size = 4;
        
        switch(node.type) {
          case 'function':
            color = '#3b82f6';
            size = 5;
            break;
          case 'class':
            color = '#8b5cf6';
            size = 6;
            break;
          case 'variable':
            color = '#10b981';
            size = 3;
            break;
          case 'method':
            color = '#f59e0b';
            size = 4;
            break;
        }

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(node.x, node.y, size, 0, Math.PI * 2);
        ctx.fill();

        // Enhanced glow effect
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 25);
        gradient.addColorStop(0, `${color}40`);
        gradient.addColorStop(1, `${color}00`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 25, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="ai-background">
      <canvas
        ref={canvasRef}
        className="neural-network"
        style={{ position: 'absolute', top: 0, left: 0, zIndex: -1 }}
      />
      
      {/* Floating code snippets */}
      <div className="floating-particles">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${10 + Math.random() * 6}s`
            }}
          />
        ))}
      </div>

      {/* Code streams */}
      <div className="data-streams">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="data-stream"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${8 + Math.random() * 5}s`
            }}
          >
            {['const', 'let', 'var', 'function', 'class', 'async', 'await', 'return', 'import', 'export'][Math.floor(Math.random() * 10)]}
          </div>
        ))}
      </div>

      {/* Programming icons floating */}
      <div className="programming-icons">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="programming-icon"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 12}s`,
              animationDuration: `${12 + Math.random() * 8}s`
            }}
          >
            {['⚛️', '📘', '🟨', '🌐', '🎨', '🎯', '🐘', '🗄️', '🟢', '🍃', '🔌', '💻'][i]}
          </div>
        ))}
      </div>

      {/* Circuit pattern overlay */}
      <div className="circuit-pattern" />
    </div>
  );
};

export default AIBackground;
