import React, { useState } from 'react';

const API_BASE = "http://192.168.12.198:8084";

function ContactForm() {

    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [error, setError] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState('');

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
        if (!formData.message.trim()) newErrors.message = 'Message is required';
        return newErrors;
    }

    const handleClick = async (e) => {
        e.preventDefault();
        const validateForm = validate();
        if (Object.keys(validateForm).length > 0) {
            setError(validateForm);
            return;
        }

        setLoading(true);
        setApiError('');

        try {
            const response = await fetch(`${API_BASE}/v2/kyc/udyam/auth`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const data = await response.json();
            console.log('Success:', data);

            setSubmitted(true);
            setError({});
            setFormData({ name: "", email: "", message: "" });

        } catch (err) {
            console.error('API Error:', err);
            setApiError('Failed to submit. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', flexDirection: 'column' }}>

            {submitted ? (<h2>Form Submitted! Thank you, {formData.name}!</h2>) : (

                <form onSubmit={handleClick}>
                    <div>
                        <label htmlFor='name'>Name:</label>
                        <input id='name' type='text' name='name'
                            onChange={handleChange} value={formData.name} />
                        {error.name && <p style={{ color: 'red' }}>{error.name}</p>}
                    </div>
                    <div>
                        <label htmlFor='email'>Email:</label>
                        <input id='email' type='email' name='email'
                            onChange={handleChange} value={formData.email} />
                        {error.email && <p style={{ color: 'red' }}>{error.email}</p>}
                    </div>
                    <div>
                        <label htmlFor='message'>Message:</label>
                        <textarea id='message' name='message'
                            onChange={handleChange} value={formData.message} />
                        {error.message && <p style={{ color: 'red' }}>{error.message}</p>}
                    </div>

                    {apiError && <p style={{ color: 'red' }}>{apiError}</p>}

                    <button type='submit' disabled={loading}>
                        {loading ? 'Submitting...' : 'Submit'}
                    </button>
                </form>
            )}
        </div>
    )
}

export default ContactForm;