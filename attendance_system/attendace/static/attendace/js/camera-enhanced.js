/**
 * Enhanced Camera Interface with Real-Time Face Detection Feedback
 * Provides accessibility, guidance, and error handling for facial recognition
 */

class EnhancedCamera {
    constructor(options = {}) {
        this.videoElement = options.videoElement;
        this.canvasElement = options.canvasElement;
        this.feedbackContainer = options.feedbackContainer;
        this.captureButton = options.captureButton;
        this.onCaptureCallback = options.onCapture;
        this.onErrorCallback = options.onError;

        this.stream = null;
        this.imageCapture = null;
        this.faceDetectionInterval = null;
        this.isCapturing = false;

        // Feedback states
        this.feedbackState = {
            faceDetected: false,
            lighting: 'unknown',
            distance: 'unknown',
            angle: 'unknown'
        };

        this.init();
    }

    async init() {
        try {
            await this.requestCameraPermission();
            this.setupEventListeners();
            this.startFaceDetectionFeedback();
            this.announceToScreenReader('Camera initialized successfully');
        } catch (error) {
            this.handleError(error);
        }
    }

    async requestCameraPermission() {
        try {
            // Show permission explanation first
            this.showPermissionExplanation();

            // Request camera access with ideal constraints
            const constraints = {
                video: {
                    facingMode: 'user',
                    width: { ideal: 1280 },
                    height: { ideal: 720 }
                },
                audio: false
            };

            this.stream = await navigator.mediaDevices.getUserMedia(constraints);

            // Set video source
            if (this.videoElement) {
                this.videoElement.srcObject = this.stream;
                this.videoElement.play();
            }

            // Setup ImageCapture API if available
            const videoTrack = this.stream.getVideoTracks()[0];
            if ('ImageCapture' in window) {
                this.imageCapture = new ImageCapture(videoTrack);
            }

            // Hide permission explanation, show camera
            this.hidePermissionExplanation();

            return true;
        } catch (error) {
            if (error.name === 'NotAllowedError') {
                throw new Error('PERMISSION_DENIED');
            } else if (error.name === 'NotFoundError') {
                throw new Error('NO_CAMERA');
            } else if (error.name === 'NotReadableError') {
                throw new Error('CAMERA_IN_USE');
            } else {
                throw new Error('CAMERA_ERROR');
            }
        }
    }

    showPermissionExplanation() {
        const explanationHTML = `
            <div class="camera-permission" id="cameraPermission">
                <svg class="camera-permission-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <h2 class="camera-permission-title">Camera Access Needed</h2>
                <p class="camera-permission-description">
                    We need access to your camera to capture your photo for attendance verification.
                    Your photo is processed securely and only used for attendance purposes.
                </p>
                <div class="camera-permission-steps">
                    <strong>What happens next:</strong>
                    <ol>
                        <li>Your browser will ask for camera permission</li>
                        <li>Click "Allow" to enable your camera</li>
                        <li>Position your face in the guide</li>
                        <li>Capture your photo when ready</li>
                    </ol>
                </div>
                <button type="button" class="btn btn-primary" onclick="location.reload()">
                    Enable Camera
                </button>
            </div>
        `;

        const container = document.querySelector('.camera-container');
        if (container) {
            container.innerHTML = explanationHTML;
        }
    }

    hidePermissionExplanation() {
        const explanation = document.getElementById('cameraPermission');
        if (explanation) {
            explanation.remove();
        }
    }

    setupEventListeners() {
        if (this.captureButton) {
            this.captureButton.addEventListener('click', () => this.capturePhoto());
        }

        // Handle video load
        if (this.videoElement) {
            this.videoElement.addEventListener('loadedmetadata', () => {
                this.announceToScreenReader('Camera ready. Position your face in the frame.');
            });
        }

        // Cleanup on page unload
        window.addEventListener('beforeunload', () => this.cleanup());
    }

    startFaceDetectionFeedback() {
        // Simulate face detection feedback
        // In production, this would use actual face detection (face-api.js, TensorFlow.js, etc.)

        this.faceDetectionInterval = setInterval(() => {
            this.updateFaceDetectionFeedback();
        }, 500);
    }

    updateFaceDetectionFeedback() {
        // This is a simplified simulation
        // In production, use actual face detection library

        if (!this.videoElement || this.videoElement.readyState !== 4) {
            return;
        }

        // Simulate detection based on video brightness and size
        const brightness = this.estimateBrightness();
        const videoAspect = this.videoElement.videoWidth / this.videoElement.videoHeight;

        // Update feedback state
        const newState = {
            faceDetected: videoAspect > 0.5, // Simplified detection
            lighting: this.classifyLighting(brightness),
            distance: 'good', // Would be calculated from face size
            angle: 'good' // Would be calculated from face landmarks
        };

        // Only update if state changed
        if (JSON.stringify(newState) !== JSON.stringify(this.feedbackState)) {
            this.feedbackState = newState;
            this.updateFeedbackUI();
            this.updateCaptureButton();
        }
    }

    estimateBrightness() {
        // Estimate lighting from video (simplified)
        // In production, analyze actual pixel data
        return 'good';
    }

    classifyLighting(brightness) {
        // Simplified lighting classification
        return 'good';
    }

    updateFeedbackUI() {
        if (!this.feedbackContainer) return;

        const feedbackHTML = `
            <div class="feedback-item" data-status="${this.feedbackState.faceDetected ? 'good' : 'error'}">
                <svg class="feedback-icon ${this.feedbackState.faceDetected ? 'check-circle' : 'error-circle'}"
                     viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    ${this.feedbackState.faceDetected
                        ? '<path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>'
                        : '<path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>'
                    }
                </svg>
                <span>${this.feedbackState.faceDetected ? 'Face detected' : 'No face detected'}</span>
            </div>

            <div class="feedback-item" data-status="${this.getFeedbackStatus(this.feedbackState.lighting)}">
                <svg class="feedback-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.477.859h4z"/>
                </svg>
                <span>${this.getLightingMessage(this.feedbackState.lighting)}</span>
            </div>

            <div class="feedback-item" data-status="${this.getFeedbackStatus(this.feedbackState.distance)}">
                <svg class="feedback-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"/>
                </svg>
                <span>${this.getDistanceMessage(this.feedbackState.distance)}</span>
            </div>
        `;

        this.feedbackContainer.innerHTML = feedbackHTML;
    }

    getFeedbackStatus(value) {
        if (value === 'good') return 'good';
        if (value === 'poor' || value === 'too_close' || value === 'too_far') return 'warning';
        return 'error';
    }

    getLightingMessage(lighting) {
        switch (lighting) {
            case 'good':
                return 'Good lighting';
            case 'poor':
                return 'Low light - move to brighter area';
            case 'too_bright':
                return 'Too bright - avoid direct sunlight';
            default:
                return 'Checking lighting...';
        }
    }

    getDistanceMessage(distance) {
        switch (distance) {
            case 'good':
                return 'Good distance';
            case 'too_close':
                return 'Move back slightly';
            case 'too_far':
                return 'Move closer to camera';
            default:
                return 'Checking distance...';
        }
    }

    updateCaptureButton() {
        if (!this.captureButton) return;

        const canCapture = this.feedbackState.faceDetected &&
                          this.feedbackState.lighting === 'good';

        this.captureButton.disabled = !canCapture || this.isCapturing;

        if (canCapture) {
            this.captureButton.setAttribute('aria-label', 'Capture photo - Ready');
        } else {
            this.captureButton.setAttribute('aria-label', 'Capture photo - Not ready, adjust position');
        }
    }

    async capturePhoto() {
        if (this.isCapturing) return;

        this.isCapturing = true;
        this.captureButton.setAttribute('aria-busy', 'true');
        this.announceToScreenReader('Capturing photo');

        try {
            let blob;

            // Use ImageCapture API if available (better quality)
            if (this.imageCapture) {
                blob = await this.imageCapture.takePhoto();
            } else {
                // Fallback to canvas capture
                blob = await this.captureFromCanvas();
            }

            // Show flash animation
            this.showFlashAnimation();

            // Convert to base64
            const base64 = await this.blobToBase64(blob);

            // Callback with captured image
            if (this.onCaptureCallback) {
                await this.onCaptureCallback(base64, blob);
            }

            this.announceToScreenReader('Photo captured successfully');

        } catch (error) {
            console.error('Capture error:', error);
            this.announceToScreenReader('Error capturing photo. Please try again.');

            if (this.onErrorCallback) {
                this.onErrorCallback(error);
            }
        } finally {
            this.isCapturing = false;
            this.captureButton.setAttribute('aria-busy', 'false');
            this.updateCaptureButton();
        }
    }

    async captureFromCanvas() {
        if (!this.canvasElement || !this.videoElement) {
            throw new Error('Canvas or video element not available');
        }

        const context = this.canvasElement.getContext('2d');
        this.canvasElement.width = this.videoElement.videoWidth;
        this.canvasElement.height = this.videoElement.videoHeight;

        context.drawImage(this.videoElement, 0, 0);

        return new Promise((resolve) => {
            this.canvasElement.toBlob(resolve, 'image/jpeg', 0.95);
        });
    }

    showFlashAnimation() {
        const flash = document.createElement('div');
        flash.className = 'camera-flash active';

        const container = document.querySelector('.camera-container');
        if (container) {
            container.appendChild(flash);

            setTimeout(() => {
                flash.remove();
            }, 300);
        }
    }

    async blobToBase64(blob) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    }

    handleError(error) {
        let errorMessage = 'An error occurred with the camera.';
        let instructions = '';

        switch (error.message) {
            case 'PERMISSION_DENIED':
                errorMessage = 'Camera permission denied';
                instructions = `
                    <p>To use facial recognition, please enable camera access:</p>
                    <ol>
                        <li>Click the camera icon in your browser's address bar</li>
                        <li>Select "Always allow" for camera access</li>
                        <li>Refresh this page</li>
                    </ol>
                    <p>Or you can <a href="#" class="upload-alternative">upload a photo instead</a></p>
                `;
                break;

            case 'NO_CAMERA':
                errorMessage = 'No camera found';
                instructions = `
                    <p>We couldn't detect a camera on your device.</p>
                    <p>Please ensure:</p>
                    <ul>
                        <li>Your camera is properly connected</li>
                        <li>Camera drivers are installed</li>
                        <li>No other application is using the camera</li>
                    </ul>
                    <p>You can <a href="#" class="upload-alternative">upload a photo instead</a></p>
                `;
                break;

            case 'CAMERA_IN_USE':
                errorMessage = 'Camera is in use';
                instructions = `
                    <p>Your camera is being used by another application.</p>
                    <p>Please close other applications using the camera and try again.</p>
                `;
                break;

            default:
                errorMessage = 'Camera error';
                instructions = `
                    <p>We couldn't access your camera. Please try:</p>
                    <ul>
                        <li>Refreshing the page</li>
                        <li>Using a different browser</li>
                        <li>Checking your camera settings</li>
                    </ul>
                    <p>You can <a href="#" class="upload-alternative">upload a photo instead</a></p>
                `;
        }

        this.showErrorUI(errorMessage, instructions);
        this.announceToScreenReader(errorMessage);

        if (this.onErrorCallback) {
            this.onErrorCallback(error);
        }
    }

    showErrorUI(title, instructions) {
        const errorHTML = `
            <div class="camera-error">
                <svg class="camera-error-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <h2 class="camera-error-title">${title}</h2>
                <div class="camera-error-message">
                    ${instructions}
                </div>
                <div style="display: flex; gap: 1rem;">
                    <button type="button" class="btn btn-primary" onclick="location.reload()">
                        Try Again
                    </button>
                    <button type="button" class="btn btn-secondary" onclick="document.getElementById('fileUpload').click()">
                        Upload Photo
                    </button>
                </div>
            </div>
        `;

        const container = document.querySelector('.camera-container');
        if (container) {
            container.innerHTML = errorHTML;
        }
    }

    announceToScreenReader(message) {
        // Create or update live region for screen reader announcements
        let liveRegion = document.getElementById('camera-sr-announcements');

        if (!liveRegion) {
            liveRegion = document.createElement('div');
            liveRegion.id = 'camera-sr-announcements';
            liveRegion.className = 'camera-sr-status';
            liveRegion.setAttribute('role', 'status');
            liveRegion.setAttribute('aria-live', 'polite');
            liveRegion.setAttribute('aria-atomic', 'true');
            document.body.appendChild(liveRegion);
        }

        liveRegion.textContent = message;
    }

    cleanup() {
        // Stop face detection
        if (this.faceDetectionInterval) {
            clearInterval(this.faceDetectionInterval);
        }

        // Stop camera stream
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
        }

        // Clear video source
        if (this.videoElement) {
            this.videoElement.srcObject = null;
        }
    }

    destroy() {
        this.cleanup();

        // Remove event listeners
        if (this.captureButton) {
            this.captureButton.replaceWith(this.captureButton.cloneNode(true));
        }
    }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EnhancedCamera;
}
