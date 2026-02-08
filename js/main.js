// JavaScript Mastery - Main JavaScript File

// Night Mode Toggle
const themeToggle = document.getElementById('themeToggle');

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        
        if (isDark) {
            document.body.setAttribute('data-theme', 'light');
            themeToggle.textContent = 'Night Mode';
            localStorage.setItem('theme', 'light');
        } else {
            document.body.setAttribute('data-theme', 'dark');
            themeToggle.textContent = 'Day Mode';
            localStorage.setItem('theme', 'dark');
        }
    });
}

// Load saved theme on page load
const savedTheme = localStorage.getItem('theme') || 'light';
document.body.setAttribute('data-theme', savedTheme);
if (themeToggle && savedTheme === 'dark') {
    themeToggle.textContent = 'Day Mode';
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Console welcome message
console.log('%c Welcome to JavaScript Mastery!', 'color: #f7df1e; font-size: 20px; font-weight: bold;');
console.log('%cStart your journey to master JavaScript today!', 'color: #61dafb; font-size: 14px;');

// Copy code functionality
function copyCode(button) {
    const codeBlock = button.closest('.code-block');
    // Get text content without HTML tags
    const code = codeBlock.innerText;
    
    navigator.clipboard.writeText(code).then(() => {
        const originalText = button.textContent;
        button.textContent = 'Copied!';
        setTimeout(() => {
            button.textContent = originalText;
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Add copy buttons
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.code-block').forEach(block => {
        // Skip if already has copy button
        if (block.querySelector('.copy-btn')) return;
        
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.textContent = 'Copy';
        
        copyBtn.addEventListener('click', () => copyCode(copyBtn));
        
        block.style.position = 'relative';
        block.appendChild(copyBtn);
    });
});

/**
 * Code Block Formatter
 * Fixes code formatting issues by:
 * - Wrapping each statement on a new line
 * - Ensuring proper spacing between tokens
 * - Preserving syntax highlighting
 */
function formatCodeBlocks() {
    const codeBlocks = document.querySelectorAll('.code-block');
    
    codeBlocks.forEach(block => {
        // Skip if already formatted
        if (block.dataset.formatted === 'true') return;
        
        // Get all child nodes (including text nodes)
        const childNodes = Array.from(block.childNodes);
        
        if (childNodes.length === 0) return;
        
        // Collect all text content and HTML structure
        let content = '';
        
        childNodes.forEach(node => {
            if (node.nodeType === Node.TEXT_NODE) {
                content += node.textContent;
            } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'SPAN') {
                // Preserve span elements with their classes
                const className = node.className || '';
                const text = node.textContent;
                if (className) {
                    content += `<span class="${className}">${text}</span>`;
                } else {
                    content += text;
                }
            } else if (node.nodeType === Node.ELEMENT_NODE) {
                content += node.outerHTML;
            }
        });
        
        // Split into statements based on semicolons and braces
        // Preserve the structure while adding proper line breaks
        const statements = [];
        let currentStatement = '';
        let braceCount = 0;
        let parenCount = 0;
        let inString = false;
        let stringChar = '';
        let i = 0;
        
        while (i < content.length) {
            const char = content[i];
            const prevChar = i > 0 ? content[i - 1] : '';
            
            // Handle string literals
            if (!inString && (char === '"' || char === "'" || char === '`')) {
                inString = true;
                stringChar = char;
                currentStatement += char;
                i++;
                continue;
            }
            
            if (inString) {
                if (char === stringChar && prevChar !== '\\') {
                    inString = false;
                }
                currentStatement += char;
                i++;
                continue;
            }
            
            // Track parentheses and braces
            if (char === '{') braceCount++;
            if (char === '}') braceCount--;
            if (char === '(') parenCount++;
            if (char === ')') parenCount--;
            
            currentStatement += char;
            
            // End of statement: semicolon with balanced braces/parentheses
            if (char === ';' && braceCount === 0 && parenCount === 0) {
                statements.push(currentStatement.trim());
                currentStatement = '';
            } else if (char === '}' && braceCount === 0 && parenCount === 0 && currentStatement.trim().length > 0) {
                statements.push(currentStatement.trim());
                currentStatement = '';
            }
            
            i++;
        }
        
        // Add remaining content
        if (currentStatement.trim()) {
            statements.push(currentStatement.trim());
        }
        
        // If no statements detected, try simpler approach
        if (statements.length === 0) {
            statements.push(content);
        }
        
        // Rebuild the block with proper formatting
        block.innerHTML = '';
        
        statements.forEach(stmt => {
            if (stmt.trim()) {
                const lineDiv = document.createElement('span');
                lineDiv.className = 'code-line';
                lineDiv.innerHTML = stmt;
                block.appendChild(lineDiv);
            }
        });
        
        // Mark as formatted
        block.dataset.formatted = 'true';
    });
}

// Enhanced copy function that handles formatted code blocks
function copyCode(button) {
    const codeBlock = button.closest('.code-block');
    
    // Get text content from code lines
    let code = '';
    const lines = codeBlock.querySelectorAll('.code-line');
    
    if (lines.length > 0) {
        lines.forEach(line => {
            // Get text content but preserve the formatting intent
            code += line.textContent + '\n';
        });
    } else {
        code = codeBlock.innerText;
    }
    
    navigator.clipboard.writeText(code).then(() => {
        const originalText = button.textContent;
        button.textContent = 'Copied!';
        setTimeout(() => {
            button.textContent = originalText;
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Initialize formatter on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    // Format code blocks
    formatCodeBlocks();
    
    // Re-attach copy button event listeners
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.removeEventListener('click', () => {});
        btn.addEventListener('click', () => copyCode(btn));
    });
});

