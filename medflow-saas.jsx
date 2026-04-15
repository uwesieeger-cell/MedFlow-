// MedFlow SAAS Component
import React from 'react';

const MedFlowSaas = () => {
    const email = 'borys-czarnecki@interia.pl';
    const bankRecipient = 'Borys Czarnecki Inwestycyjna 16b Zielona Góra 66-016';
    // Keep bank account as is
    // const bankAccount = 'YOUR_BANK_ACCOUNT';

    // Update ContactSection to submit the form via email
    const handleSubmit = () => {
        // Implement form submission via backend service
    };

    return (
        <div>
            <h1>Contact Section</h1>
            <form onSubmit={handleSubmit}>
                <input type='email' value={email} readOnly />
                <button type='submit'>Submit</button>
            </form>
        </div>
    );
};

export default MedFlowSaas;

// Environment variable for Anthropic API key
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;