// Crosshair Generator - Basic Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const crosshair = document.getElementById('crosshair');
    const crosshairHorizontal = document.querySelector('.crosshair-horizontal');
    const crosshairVertical = document.querySelector('.crosshair-vertical');
    const crosshairDiagonal1 = document.querySelector('.crosshair-diagonal-1');
    const crosshairDiagonal2 = document.querySelector('.crosshair-diagonal-2');
    const shapeButtons = document.querySelectorAll('.shape-btn');
    const colorPicker = document.getElementById('colorPicker');
    const hexInput = document.getElementById('hexInput');
    const sizeSlider = document.getElementById('sizeSlider');
    const thicknessSlider = document.getElementById('thicknessSlider');
    const sizeValue = document.getElementById('sizeValue');
    const thicknessValue = document.getElementById('thicknessValue');

    // Current crosshair state
    let currentShape = 'cross';
    let currentColor = '#ffffff';
    let currentSize = 50;
    let currentThickness = 2;

    // Initialize crosshair
    function initCrosshair() {
        updateCrosshair();
        updateDisplayValues();
        // Initialize hex input with current color
        hexInput.value = currentColor.toUpperCase();
    }

    // Update crosshair appearance based on current state
    function updateCrosshair() {
        // Clear all previous shapes first
        crosshairHorizontal.style.display = 'none';
        crosshairVertical.style.display = 'none';
        crosshairDiagonal1.style.display = 'none';
        crosshairDiagonal2.style.display = 'none';
        crosshair.style.border = 'none';
        crosshair.style.borderRadius = '0';
        crosshair.style.background = 'transparent';
        
        // Reset transforms
        crosshairHorizontal.style.transform = 'translate(-50%, -50%)';
        crosshairVertical.style.transform = 'translate(-50%, -50%)';
        crosshairDiagonal1.style.transform = 'translate(-50%, -50%)';
        crosshairDiagonal2.style.transform = 'translate(-50%, -50%)';
        
        // Update color
        crosshair.style.color = currentColor;
        crosshairHorizontal.style.background = currentColor;
        crosshairVertical.style.background = currentColor;
        crosshairDiagonal1.style.background = currentColor;
        crosshairDiagonal2.style.background = currentColor;

        // Update size
        const size = currentSize;
        crosshair.style.width = size + 'px';
        crosshair.style.height = size + 'px';

        // Update shape and thickness
        switch(currentShape) {
            case 'cross':
                crosshairHorizontal.style.display = 'block';
                crosshairVertical.style.display = 'block';
                crosshairHorizontal.style.width = size + 'px';
                crosshairVertical.style.height = size + 'px';
                crosshairHorizontal.style.height = currentThickness + 'px';
                crosshairVertical.style.width = currentThickness + 'px';
                break;
            case 'x':
                // Create diagonal lines for X shape
                crosshairDiagonal1.style.display = 'block';
                crosshairDiagonal2.style.display = 'block';
                crosshairDiagonal1.style.width = size * 0.707 + 'px'; // size * cos(45°)
                crosshairDiagonal2.style.width = size * 0.707 + 'px';
                crosshairDiagonal1.style.height = currentThickness + 'px';
                crosshairDiagonal2.style.height = currentThickness + 'px';
                crosshairDiagonal1.style.transform = 'translate(-50%, -50%) rotate(45deg)';
                crosshairDiagonal2.style.transform = 'translate(-50%, -50%) rotate(-45deg)';
                break;
            case 'circle':
                crosshair.style.border = `${currentThickness}px solid ${currentColor}`;
                crosshair.style.borderRadius = '50%';
                break;
            case 'square':
                crosshair.style.border = `${currentThickness}px solid ${currentColor}`;
                break;
            case 'dot':
                crosshair.style.background = currentColor;
                crosshair.style.borderRadius = '50%';
                break;
        }
    }

    // Update display values
    function updateDisplayValues() {
        sizeValue.textContent = currentSize;
        thicknessValue.textContent = currentThickness;
    }

    // Shape button event listeners
    shapeButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            shapeButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            // Update current shape
            currentShape = this.dataset.shape;
            // Update crosshair
            updateCrosshair();
        });
    });

    // Color picker event listener
    colorPicker.addEventListener('input', function() {
        currentColor = this.value;
        hexInput.value = this.value.toUpperCase();
        updateCrosshair();
    });

    // Hex input event listener
    hexInput.addEventListener('input', function() {
        let hexValue = this.value;
        
        // Add # if missing
        if (hexValue.length > 0 && hexValue[0] !== '#') {
            hexValue = '#' + hexValue;
        }
        
        // Validate hex color format
        if (/^#[0-9A-Fa-f]{6}$/.test(hexValue)) {
            currentColor = hexValue;
            colorPicker.value = hexValue;
            updateCrosshair();
        }
    });

    // Hex input focus/blur handling
    hexInput.addEventListener('focus', function() {
        this.select();
    });

    hexInput.addEventListener('blur', function() {
        // Ensure valid hex value on blur
        if (!/^#[0-9A-Fa-f]{6}$/.test(this.value)) {
            this.value = currentColor.toUpperCase();
        }
    });

    // Size slider event listener
    sizeSlider.addEventListener('input', function() {
        currentSize = parseInt(this.value);
        updateCrosshair();
        updateDisplayValues();
    });

    // Thickness slider event listener
    thicknessSlider.addEventListener('input', function() {
        currentThickness = parseInt(this.value);
        updateCrosshair();
        updateDisplayValues();
    });

    // Save button event listener - Export crosshair as PNG
    document.getElementById('saveBtn').addEventListener('click', function() {
        exportCrosshairAsPNG();
    });

    // Overlay button event listener (placeholder)
    document.getElementById('overlayBtn').addEventListener('click', function() {
        // Placeholder for overlay functionality
        console.log('Enable Overlay clicked');
        alert('Overlay functionality will be implemented later!');
    });

    // Initialize the app
    initCrosshair();

    // Add some visual feedback for interactions
    document.querySelectorAll('button, input').forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        element.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Export crosshair as PNG function
    function exportCrosshairAsPNG() {
        // Create a canvas element
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Set canvas size (make it larger for better quality)
        const canvasSize = Math.max(currentSize * 3, 200);
        canvas.width = canvasSize;
        canvas.height = canvasSize;
        
        // Clear canvas with transparent background
        ctx.clearRect(0, 0, canvasSize, canvasSize);
        
        // Calculate center position
        const centerX = canvasSize / 2;
        const centerY = canvasSize / 2;
        
        // Set the color
        ctx.strokeStyle = currentColor;
        ctx.fillStyle = currentColor;
        ctx.lineWidth = currentThickness;
        
        // Draw the crosshair based on current shape
        switch(currentShape) {
            case 'cross':
                // Draw horizontal line
                ctx.beginPath();
                ctx.moveTo(centerX - currentSize / 2, centerY);
                ctx.lineTo(centerX + currentSize / 2, centerY);
                ctx.stroke();
                
                // Draw vertical line
                ctx.beginPath();
                ctx.moveTo(centerX, centerY - currentSize / 2);
                ctx.lineTo(centerX, centerY + currentSize / 2);
                ctx.stroke();
                break;
                
            case 'x':
                // Draw diagonal lines for X shape
                const diagonalLength = currentSize * 0.707; // size * cos(45°)
                ctx.save();
                ctx.translate(centerX, centerY);
                ctx.rotate(Math.PI / 4); // 45 degrees
                
                // Draw horizontal line (will be rotated to become diagonal)
                ctx.beginPath();
                ctx.moveTo(-diagonalLength / 2, 0);
                ctx.lineTo(diagonalLength / 2, 0);
                ctx.stroke();
                
                ctx.rotate(Math.PI / 2); // 90 degrees
                ctx.beginPath();
                ctx.moveTo(-diagonalLength / 2, 0);
                ctx.lineTo(diagonalLength / 2, 0);
                ctx.stroke();
                
                ctx.restore();
                break;
                
            case 'circle':
                ctx.beginPath();
                ctx.arc(centerX, centerY, currentSize / 2, 0, 2 * Math.PI);
                ctx.stroke();
                break;
                
            case 'square':
                const halfSize = currentSize / 2;
                ctx.strokeRect(
                    centerX - halfSize,
                    centerY - halfSize,
                    currentSize,
                    currentSize
                );
                break;
                
            case 'dot':
                ctx.beginPath();
                ctx.arc(centerX, centerY, currentSize / 2, 0, 2 * Math.PI);
                ctx.fill();
                break;
        }
        
        // Convert canvas to blob and download
        canvas.toBlob(function(blob) {
            // Create download link
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `crosshair_${currentShape}_${currentSize}px_${currentThickness}px.png`;
            
            // Trigger download
            document.body.appendChild(a);
            a.click();
            
            // Cleanup
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 'image/png');
    }
});
