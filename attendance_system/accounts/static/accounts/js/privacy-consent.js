/**
 * Privacy Consent Modal
 * Handles user consent for biometric data collection with clear transparency
 */

class PrivacyConsent {
    constructor(options = {}) {
        this.onAccept = options.onAccept;
        this.onDecline = options.onDecline;
        this.required = options.required !== false; // Default true

        this.modal = null;
        this.backdrop = null;
        this.consentCheckbox = null;
        this.continueButton = null;

        this.init();
    }

    init() {
        this.createModal();
        this.setupEventListeners();
        this.checkPreviousConsent();
    }

    checkPreviousConsent() {
        // Check if user has already given consent
        const previousConsent = localStorage.getItem('biometric_consent');

        if (previousConsent === 'accepted') {
            // Don't show modal if already accepted
            if (this.onAccept) {
                this.onAccept();
            }
        } else {
            // Show modal for first-time or declined users
            this.show();
        }
    }

    createModal() {
        // Create modal backdrop
        this.backdrop = document.createElement('div');
        this.backdrop.className = 'modal-backdrop';
        this.backdrop.setAttribute('data-consent-backdrop', 'true');

        // Create modal
        this.modal = document.createElement('div');
        this.modal.className = 'modal';
        this.modal.setAttribute('role', 'dialog');
        this.modal.setAttribute('aria-labelledby', 'privacy-modal-title');
        this.modal.setAttribute('aria-describedby', 'privacy-modal-description');
        this.modal.setAttribute('aria-modal', 'true');

        this.modal.innerHTML = `
            <div class="modal-header">
                <h2 id="privacy-modal-title" class="modal-title">Your Privacy & Data Protection</h2>
                ${!this.required ? `
                    <button type="button" class="modal-close" aria-label="Close privacy information">
                        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                ` : ''}
            </div>

            <div class="modal-body">
                <div id="privacy-modal-description">
                    <p class="text-lg" style="margin-bottom: 1.5rem;">
                        We use facial recognition technology to make attendance tracking quick and secure.
                        Here's how we protect your privacy:
                    </p>

                    <div class="privacy-explainer-grid">
                        <div class="privacy-explainer-item">
                            <div class="explainer-icon-wrapper">
                                <svg class="explainer-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            </div>
                            <h3 class="explainer-title">Facial Recognition</h3>
                            <p class="explainer-description">
                                Your photo is converted into a unique mathematical code (facial encoding).
                                The original photo is <strong>immediately deleted</strong> after processing.
                            </p>
                        </div>

                        <div class="privacy-explainer-item">
                            <div class="explainer-icon-wrapper">
                                <svg class="explainer-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <h3 class="explainer-title">Secure Storage</h3>
                            <p class="explainer-description">
                                Your facial encoding is encrypted and stored securely on our servers.
                                Only authorized course instructors can verify your attendance.
                            </p>
                        </div>

                        <div class="privacy-explainer-item">
                            <div class="explainer-icon-wrapper">
                                <svg class="explainer-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                          d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                                </svg>
                            </div>
                            <h3 class="explainer-title">Your Control</h3>
                            <p class="explainer-description">
                                You have the right to view, update, or delete your biometric data at any time
                                from your profile settings. You can also export your data.
                            </p>
                        </div>

                        <div class="privacy-explainer-item">
                            <div class="explainer-icon-wrapper">
                                <svg class="explainer-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <h3 class="explainer-title">Limited Purpose</h3>
                            <p class="explainer-description">
                                Your facial data is <strong>only used for attendance verification</strong>.
                                We never share it with third parties or use it for any other purpose.
                            </p>
                        </div>

                        <div class="privacy-explainer-item">
                            <div class="explainer-icon-wrapper">
                                <svg class="explainer-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </div>
                            <h3 class="explainer-title">Data Retention</h3>
                            <p class="explainer-description">
                                Your data is kept only while you're enrolled in courses.
                                When you graduate or leave, your data is permanently deleted within 30 days.
                            </p>
                        </div>

                        <div class="privacy-explainer-item">
                            <div class="explainer-icon-wrapper">
                                <svg class="explainer-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 class="explainer-title">Compliance</h3>
                            <p class="explainer-description">
                                We comply with GDPR, CCPA, and BIPA biometric privacy laws.
                                Your data is never sold, and you receive full transparency about its use.
                            </p>
                        </div>
                    </div>

                    <div class="privacy-info-box">
                        <svg class="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div>
                            <strong>Questions about your privacy?</strong>
                            <p>
                                Read our full <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
                                or contact us at <a href="mailto:privacy@attendance.edu">privacy@attendance.edu</a>
                            </p>
                        </div>
                    </div>
                </div>

                <div class="privacy-consent-checkbox">
                    <label class="checkbox-container">
                        <input
                            type="checkbox"
                            id="consent-checkbox"
                            class="checkbox"
                            required
                            aria-required="true"
                            aria-describedby="consent-text"
                        />
                        <span id="consent-text" class="consent-text">
                            I have read and understand the above information.
                            I <strong>consent to the collection and processing</strong> of my facial biometric data
                            for the sole purpose of attendance verification.
                        </span>
                    </label>
                </div>
            </div>

            <div class="modal-footer">
                ${!this.required ? `
                    <button type="button" class="btn btn-ghost" data-action="decline">
                        Decline
                    </button>
                ` : ''}
                <button
                    type="button"
                    class="btn btn-primary"
                    id="continue-btn"
                    disabled
                    data-action="accept"
                >
                    I Consent - Continue
                </button>
            </div>
        `;

        // Append to body
        document.body.appendChild(this.backdrop);
        document.body.appendChild(this.modal);

        // Get references
        this.consentCheckbox = this.modal.querySelector('#consent-checkbox');
        this.continueButton = this.modal.querySelector('#continue-btn');
    }

    setupEventListeners() {
        // Checkbox change
        if (this.consentCheckbox) {
            this.consentCheckbox.addEventListener('change', (e) => {
                this.continueButton.disabled = !e.target.checked;

                if (e.target.checked) {
                    this.announceToScreenReader('Consent checkbox checked. You can now continue.');
                } else {
                    this.announceToScreenReader('Consent checkbox unchecked.');
                }
            });
        }

        // Accept button
        const acceptBtn = this.modal.querySelector('[data-action="accept"]');
        if (acceptBtn) {
            acceptBtn.addEventListener('click', () => this.accept());
        }

        // Decline button
        const declineBtn = this.modal.querySelector('[data-action="decline"]');
        if (declineBtn) {
            declineBtn.addEventListener('click', () => this.decline());
        }

        // Close button (if not required)
        const closeBtn = this.modal.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.decline());
        }

        // Escape key (if not required)
        if (!this.required) {
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.isVisible()) {
                    this.decline();
                }
            });
        }

        // Trap focus within modal
        this.trapFocus();
    }

    trapFocus() {
        const focusableElements = this.modal.querySelectorAll(
            'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        this.modal.addEventListener('keydown', (e) => {
            if (e.key !== 'Tab') return;

            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    lastElement.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastElement) {
                    firstElement.focus();
                    e.preventDefault();
                }
            }
        });
    }

    show() {
        // Show modal
        this.backdrop.style.display = 'block';
        this.modal.style.display = 'block';

        // Prevent body scroll
        document.body.style.overflow = 'hidden';

        // Focus first interactive element
        setTimeout(() => {
            const firstCheckbox = this.modal.querySelector('#consent-checkbox');
            if (firstCheckbox) {
                firstCheckbox.focus();
            }
        }, 100);

        // Announce to screen readers
        this.announceToScreenReader('Privacy consent dialog opened. Please review the information and provide your consent.');
    }

    hide() {
        this.backdrop.style.display = 'none';
        this.modal.style.display = 'none';
        document.body.style.overflow = '';
    }

    accept() {
        if (!this.consentCheckbox || !this.consentCheckbox.checked) {
            alert('Please check the consent checkbox to continue.');
            return;
        }

        // Store consent
        localStorage.setItem('biometric_consent', 'accepted');
        localStorage.setItem('biometric_consent_date', new Date().toISOString());

        // Hide modal
        this.hide();

        // Callback
        if (this.onAccept) {
            this.onAccept();
        }

        this.announceToScreenReader('Consent accepted. Continuing with registration.');
    }

    decline() {
        // Store decline
        localStorage.setItem('biometric_consent', 'declined');

        // Hide modal
        this.hide();

        // Callback
        if (this.onDecline) {
            this.onDecline();
        } else {
            // Default: redirect to home
            window.location.href = '/';
        }

        this.announceToScreenReader('Consent declined. Returning to previous page.');
    }

    isVisible() {
        return this.modal.style.display === 'block';
    }

    announceToScreenReader(message) {
        let liveRegion = document.getElementById('privacy-sr-announcements');

        if (!liveRegion) {
            liveRegion = document.createElement('div');
            liveRegion.id = 'privacy-sr-announcements';
            liveRegion.className = 'visually-hidden';
            liveRegion.setAttribute('role', 'status');
            liveRegion.setAttribute('aria-live', 'polite');
            liveRegion.setAttribute('aria-atomic', 'true');
            document.body.appendChild(liveRegion);
        }

        liveRegion.textContent = message;
    }

    destroy() {
        if (this.backdrop) {
            this.backdrop.remove();
        }
        if (this.modal) {
            this.modal.remove();
        }
        document.body.style.overflow = '';
    }
}

// Auto-initialize if data attribute present
document.addEventListener('DOMContentLoaded', () => {
    const trigger = document.querySelector('[data-privacy-consent]');

    if (trigger) {
        const consent = new PrivacyConsent({
            required: trigger.getAttribute('data-required') !== 'false',
            onAccept: () => {
                // Enable signup form
                const signupForm = document.querySelector('form[name="signup"]');
                if (signupForm) {
                    signupForm.style.display = 'block';
                }
            },
            onDecline: () => {
                window.location.href = '/';
            }
        });
    }
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PrivacyConsent;
}
