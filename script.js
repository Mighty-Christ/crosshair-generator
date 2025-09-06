/**
 * Crosshair Generator - Modular Implementation
 * A tool for creating and customizing crosshair designs with export functionality
 */

class CrosshairGenerator {
    constructor() {
        // Default settings
        this.defaultSettings = {
            shape: 'cross',
            color: '#ffffff',
            size: 50,
            thickness: 2
        };

        // Current settings
        this.settings = { ...this.defaultSettings };

        // DOM elements
        this.elements = this.initializeElements();
        
        // Initialize the application
        this.init();
    }

    /**
     * Initialize DOM element references
     */
    initializeElements() {
        return {
            crosshair: document.getElementById('crosshair'),
            crosshairHorizontal: document.querySelector('.crosshair-horizontal'),
            crosshairVertical: document.querySelector('.crosshair-vertical'),
            crosshairDiagonal1: document.querySelector('.crosshair-diagonal-1'),
            crosshairDiagonal2: document.querySelector('.crosshair-diagonal-2'),
            shapeButtons: document.querySelectorAll('.shape-btn'),
            colorPicker: document.getElementById('colorPicker'),
            hexInput: document.getElementById('hexInput'),
            sizeSlider: document.getElementById('sizeSlider'),
            thicknessSlider: document.getElementById('thicknessSlider'),
            sizeValue: document.getElementById('sizeValue'),
            thicknessValue: document.getElementById('thicknessValue'),
            resetButton: document.getElementById('resetBtn'),
            downloadSettingsButton: document.getElementById('downloadSettingsBtn')
        };
    }

    /**
     * Initialize the application
     */
    init() {
        this.loadSettings();
        this.setupEventListeners();
        this.updateCrosshair();
        this.updateDisplayValues();
        this.updateHexInput();
    }

    /**
     * Load settings from localStorage or use defaults
     */
    loadSettings() {
        const savedSettings = localStorage.getItem('crosshairSettings');
        if (savedSettings) {
            try {
                const parsed = JSON.parse(savedSettings);
                this.settings = { ...this.defaultSettings, ...parsed };
            } catch (error) {
                console.warn('Failed to load saved settings:', error);
                this.settings = { ...this.defaultSettings };
            }
        }
    }

    /**
     * Save current settings to localStorage
     */
    saveSettings() {
        try {
            localStorage.setItem('crosshairSettings', JSON.stringify(this.settings));
        } catch (error) {
            console.warn('Failed to save settings:', error);
        }
    }

    /**
     * Update crosshair appearance based on current settings
     */
    updateCrosshair() {
        this.clearCrosshairElements();
        this.updateCrosshairColor();
        this.updateCrosshairSize();
        this.renderCrosshairShape();
        this.saveSettings();
    }

    /**
     * Clear all crosshair elements and reset styles
     */
    clearCrosshairElements() {
        const { crosshair, crosshairHorizontal, crosshairVertical, crosshairDiagonal1, crosshairDiagonal2 } = this.elements;
        
        // Hide all elements
        [crosshairHorizontal, crosshairVertical, crosshairDiagonal1, crosshairDiagonal2].forEach(el => {
            el.style.display = 'none';
        });
        
        // Reset crosshair container styles
        crosshair.style.border = 'none';
        crosshair.style.borderRadius = '0';
        crosshair.style.background = 'transparent';
        
        // Reset transforms
        [crosshairHorizontal, crosshairVertical, crosshairDiagonal1, crosshairDiagonal2].forEach(el => {
            el.style.transform = 'translate(-50%, -50%)';
        });
    }

    /**
     * Update crosshair color across all elements
     */
    updateCrosshairColor() {
        const { crosshair, crosshairHorizontal, crosshairVertical, crosshairDiagonal1, crosshairDiagonal2 } = this.elements;
        
        crosshair.style.color = this.settings.color;
        [crosshairHorizontal, crosshairVertical, crosshairDiagonal1, crosshairDiagonal2].forEach(el => {
            el.style.background = this.settings.color;
        });
    }

    /**
     * Update crosshair size
     */
    updateCrosshairSize() {
        const { crosshair } = this.elements;
        crosshair.style.width = `${this.settings.size}px`;
        crosshair.style.height = `${this.settings.size}px`;
    }

    /**
     * Render the appropriate crosshair shape
     */
    renderCrosshairShape() {
        const { crosshair, crosshairHorizontal, crosshairVertical, crosshairDiagonal1, crosshairDiagonal2 } = this.elements;
        const { shape, size, thickness, color } = this.settings;

        switch(shape) {
            case 'cross':
                this.renderCrossShape(crosshairHorizontal, crosshairVertical, size, thickness);
                break;
            case 'x':
                this.renderXShape(crosshairDiagonal1, crosshairDiagonal2, size, thickness);
                break;
            case 'circle':
                this.renderCircleShape(crosshair, thickness, color);
                break;
            case 'square':
                this.renderSquareShape(crosshair, thickness, color);
                break;
            case 'dot':
                this.renderDotShape(crosshair, color);
                break;
        }
    }

    /**
     * Render cross shape (+)
     */
    renderCrossShape(horizontal, vertical, size, thickness) {
        horizontal.style.display = 'block';
        vertical.style.display = 'block';
        horizontal.style.width = `${size}px`;
        vertical.style.height = `${size}px`;
        horizontal.style.height = `${thickness}px`;
        vertical.style.width = `${thickness}px`;
    }

    /**
     * Render X shape (diagonal cross)
     */
    renderXShape(diagonal1, diagonal2, size, thickness) {
        const diagonalLength = size * 0.707; // cos(45°)
        
        [diagonal1, diagonal2].forEach(el => {
            el.style.display = 'block';
            el.style.width = `${diagonalLength}px`;
            el.style.height = `${thickness}px`;
        });
        
        diagonal1.style.transform = 'translate(-50%, -50%) rotate(45deg)';
        diagonal2.style.transform = 'translate(-50%, -50%) rotate(-45deg)';
    }

    /**
     * Render circle shape
     */
    renderCircleShape(crosshair, thickness, color) {
        crosshair.style.border = `${thickness}px solid ${color}`;
        crosshair.style.borderRadius = '50%';
    }

    /**
     * Render square shape
     */
    renderSquareShape(crosshair, thickness, color) {
        crosshair.style.border = `${thickness}px solid ${color}`;
    }

    /**
     * Render dot shape
     */
    renderDotShape(crosshair, color) {
        crosshair.style.background = color;
        crosshair.style.borderRadius = '50%';
    }

    /**
     * Update display values in the UI
     */
    updateDisplayValues() {
        this.elements.sizeValue.textContent = this.settings.size;
        this.elements.thicknessValue.textContent = this.settings.thickness;
    }

    /**
     * Update hex input with current color
     */
    updateHexInput() {
        this.elements.hexInput.value = this.settings.color.toUpperCase();
        this.elements.colorPicker.value = this.settings.color;
    }

    /**
     * Validate hex color format
     */
    validateHexColor(hexValue) {
        return /^#[0-9A-Fa-f]{6}$/.test(hexValue);
    }

    /**
     * Validate size range
     */
    validateSize(size) {
        return size >= 5 && size <= 100;
    }

    /**
     * Validate thickness range
     */
    validateThickness(thickness) {
        return thickness >= 1 && thickness <= 10;
    }

    /**
     * Setup all event listeners
     */
    setupEventListeners() {
        this.setupShapeButtons();
        this.setupColorInputs();
        this.setupSliders();
        this.setupActionButtons();
        this.setupTouchFeedback();
    }

    /**
     * Setup shape button event listeners
     */
    setupShapeButtons() {
        this.elements.shapeButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const shape = e.target.dataset.shape;
                this.setShape(shape);
            });
        });
    }

    /**
     * Set crosshair shape
     */
    setShape(shape) {
        if (this.settings.shape !== shape) {
            this.settings.shape = shape;
            this.updateActiveShapeButton();
            this.updateCrosshair();
        }
    }

    /**
     * Update active shape button
     */
    updateActiveShapeButton() {
        this.elements.shapeButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.shape === this.settings.shape);
        });
    }

    /**
     * Setup color input event listeners
     */
    setupColorInputs() {
        // Color picker event listener
        this.elements.colorPicker.addEventListener('input', (e) => {
            this.setColor(e.target.value);
        });

        // Hex input event listener
        this.elements.hexInput.addEventListener('input', (e) => {
            let hexValue = e.target.value;
            
            // Add # if missing
            if (hexValue.length > 0 && hexValue[0] !== '#') {
                hexValue = '#' + hexValue;
            }
            
            // Validate hex color format
            if (this.validateHexColor(hexValue)) {
                this.setColor(hexValue);
            }
        });

        // Hex input focus/blur handling
        this.elements.hexInput.addEventListener('focus', (e) => {
            e.target.select();
        });

        this.elements.hexInput.addEventListener('blur', (e) => {
            // Ensure valid hex value on blur
            if (!this.validateHexColor(e.target.value)) {
                e.target.value = this.settings.color.toUpperCase();
            }
        });
    }

    /**
     * Set crosshair color
     */
    setColor(color) {
        if (this.settings.color !== color) {
            this.settings.color = color;
            this.elements.hexInput.value = color.toUpperCase();
            this.elements.colorPicker.value = color;
            this.updateCrosshair();
        }
    }

    /**
     * Setup slider event listeners
     */
    setupSliders() {
        // Size slider event listener
        this.elements.sizeSlider.addEventListener('input', (e) => {
            const size = parseInt(e.target.value);
            if (this.validateSize(size)) {
                this.setSize(size);
            }
        });

        // Thickness slider event listener
        this.elements.thicknessSlider.addEventListener('input', (e) => {
            const thickness = parseInt(e.target.value);
            if (this.validateThickness(thickness)) {
                this.setThickness(thickness);
            }
        });
    }

    /**
     * Set crosshair size
     */
    setSize(size) {
        if (this.settings.size !== size) {
            this.settings.size = size;
            this.elements.sizeSlider.value = size;
            this.updateDisplayValues();
            this.updateCrosshair();
        }
    }

    /**
     * Set crosshair thickness
     */
    setThickness(thickness) {
        if (this.settings.thickness !== thickness) {
            this.settings.thickness = thickness;
            this.elements.thicknessSlider.value = thickness;
            this.updateDisplayValues();
            this.updateCrosshair();
        }
    }

    /**
     * Setup action button event listeners
     */
    setupActionButtons() {
        // Save/Export button
        document.getElementById('saveBtn').addEventListener('click', () => {
            this.exportCrosshairAsPNG();
        });

        // Overlay button (placeholder)
        document.getElementById('overlayBtn').addEventListener('click', () => {
            console.log('Enable Overlay clicked');
            alert('Overlay functionality will be implemented later!');
        });

        // Reset button
        if (this.elements.resetButton) {
            this.elements.resetButton.addEventListener('click', () => {
                this.resetToDefaults();
            });
        }

        // Download settings button
        if (this.elements.downloadSettingsButton) {
            this.elements.downloadSettingsButton.addEventListener('click', () => {
                this.downloadSettings();
            });
        }
    }

    /**
     * Reset to default settings
     */
    resetToDefaults() {
        this.settings = { ...this.defaultSettings };
        this.updateUIFromSettings();
        this.updateCrosshair();
    }

    /**
     * Update UI elements from current settings
     */
    updateUIFromSettings() {
        this.elements.sizeSlider.value = this.settings.size;
        this.elements.thicknessSlider.value = this.settings.thickness;
        this.updateDisplayValues();
        this.updateHexInput();
        this.updateActiveShapeButton();
    }

    /**
     * Download settings as JSON file
     */
    downloadSettings() {
        const settingsJson = JSON.stringify(this.settings, null, 2);
        const blob = new Blob([settingsJson], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `crosshair-settings-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    /**
     * Setup touch feedback for mobile devices
     */
    setupTouchFeedback() {
        document.querySelectorAll('button, input').forEach(element => {
            element.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.95)';
            });
            
            element.addEventListener('touchend', function() {
                this.style.transform = 'scale(1)';
            });
        });
    }

    /**
     * Export crosshair as PNG
     */
    exportCrosshairAsPNG() {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Set canvas size (make it larger for better quality)
        const canvasSize = Math.max(this.settings.size * 3, 200);
        canvas.width = canvasSize;
        canvas.height = canvasSize;
        
        // Clear canvas with transparent background
        ctx.clearRect(0, 0, canvasSize, canvasSize);
        
        // Calculate center position
        const centerX = canvasSize / 2;
        const centerY = canvasSize / 2;
        
        // Set the color and line width
        ctx.strokeStyle = this.settings.color;
        ctx.fillStyle = this.settings.color;
        ctx.lineWidth = this.settings.thickness;
        
        // Draw the crosshair based on current shape
        this.drawCrosshairOnCanvas(ctx, centerX, centerY);
        
        // Convert canvas to blob and download
        canvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `crosshair_${this.settings.shape}_${this.settings.size}px_${this.settings.thickness}px.png`;
            
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 'image/png');
    }

    /**
     * Draw crosshair on canvas
     */
    drawCrosshairOnCanvas(ctx, centerX, centerY) {
        const { shape, size, thickness } = this.settings;
        
        switch(shape) {
            case 'cross':
                this.drawCrossOnCanvas(ctx, centerX, centerY, size, thickness);
                break;
            case 'x':
                this.drawXOnCanvas(ctx, centerX, centerY, size, thickness);
                break;
            case 'circle':
                this.drawCircleOnCanvas(ctx, centerX, centerY, size, thickness);
                break;
            case 'square':
                this.drawSquareOnCanvas(ctx, centerX, centerY, size, thickness);
                break;
            case 'dot':
                this.drawDotOnCanvas(ctx, centerX, centerY, size);
                break;
        }
    }

    /**
     * Draw cross shape on canvas
     */
    drawCrossOnCanvas(ctx, centerX, centerY, size, thickness) {
        // Draw horizontal line
        ctx.beginPath();
        ctx.moveTo(centerX - size / 2, centerY);
        ctx.lineTo(centerX + size / 2, centerY);
        ctx.stroke();
        
        // Draw vertical line
        ctx.beginPath();
        ctx.moveTo(centerX, centerY - size / 2);
        ctx.lineTo(centerX, centerY + size / 2);
        ctx.stroke();
    }

    /**
     * Draw X shape on canvas
     */
    drawXOnCanvas(ctx, centerX, centerY, size, thickness) {
        const diagonalLength = size * 0.707; // cos(45°)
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
    }

    /**
     * Draw circle shape on canvas
     */
    drawCircleOnCanvas(ctx, centerX, centerY, size, thickness) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, size / 2, 0, 2 * Math.PI);
        ctx.stroke();
    }

    /**
     * Draw square shape on canvas
     */
    drawSquareOnCanvas(ctx, centerX, centerY, size, thickness) {
        const halfSize = size / 2;
        ctx.strokeRect(
            centerX - halfSize,
            centerY - halfSize,
            size,
            size
        );
    }

    /**
     * Draw dot shape on canvas
     */
    drawDotOnCanvas(ctx, centerX, centerY, size) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, size / 2, 0, 2 * Math.PI);
        ctx.fill();
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CrosshairGenerator();
});
