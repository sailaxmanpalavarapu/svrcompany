
        // Calculator functionality
        const amountRange = document.getElementById('amountRange');
        const displayAmount = document.getElementById('displayAmount');
        const displayFee = document.getElementById('displayFee');
        const displayTotal = document.getElementById('displayTotal');
        const amountInput = document.getElementById('amount');
        
        function updateCalculator() {
            if (!amountRange || !displayAmount || !displayFee || !displayTotal || !amountInput) return;
            const amount = parseInt(amountRange.value) || 0;
            const fee = amount * 0.02;
            const total = amount - fee;
            
            displayAmount.textContent = amount.toLocaleString();
            displayFee.textContent = fee.toLocaleString();
            displayTotal.textContent = total.toLocaleString();
            
            // Sync with amount input
            amountInput.value = amount;
        }
        
        if (amountRange && amountInput) {
            amountRange.addEventListener('input', updateCalculator);
            amountInput.addEventListener('input', function() {
                const value = parseInt(this.value) || 0;
                amountRange.value = Math.min(Math.max(value, 1000), 100000);
                updateCalculator();
            });
        }
        
        // Initialize calculator
        updateCalculator();
        
        // Card number formatting
        const cardNumberInput = document.getElementById('cardNumber');
        if (cardNumberInput) {
            cardNumberInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\s+/g, '');
                if (value.length > 16) value = value.substr(0, 16);
                value = value.replace(/(\d{4})/g, '$1 ').trim();
                e.target.value = value;
            });
        }
        
        // Expiry date formatting
        const expiryInput = document.getElementById('expiry');
        if (expiryInput) {
            expiryInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 2) {
                    value = value.substr(0, 2) + '/' + value.substr(2, 2);
                }
                e.target.value = value;
            });
        }
        
        // Form submission
        const paymentForm = document.getElementById('paymentForm');
        if (paymentForm) {
            paymentForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const button = this.querySelector('button');
                const submitText = button ? button.querySelector('.submit-text') : null;
                const spinner = button ? button.querySelector('.spinner-border') : null;
                
                // Show loading state
                if (submitText) submitText.textContent = 'Processing...';
                if (spinner) spinner.classList.remove('d-none');
                if (button) button.disabled = true;
                
                // Simulate API call
                setTimeout(() => {
                    // Reset button
                    if (submitText) submitText.textContent = 'Transfer Now';
                    if (spinner) spinner.classList.add('d-none');
                    if (button) button.disabled = false;
                    
                    // Show success message
                    alert('Transfer completed successfully! ₹' + 
                          (amountInput ? amountInput.value : '0') + 
                          ' has been transferred to your bank account.');
                }, 2000);
            });
        }
 