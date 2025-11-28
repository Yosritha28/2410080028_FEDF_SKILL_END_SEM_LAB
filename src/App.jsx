// App.jsx
import React, { useState } from 'react';

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Student Registration</h1>

      {step === 1 && (
        <div>
          <h2>Step 1: Enter Details</h2>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            style={{ display: 'block', margin: '10px 0', padding: '8px', width: '100%' }}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            style={{ display: 'block', margin: '10px 0', padding: '8px', width: '100%' }}
          />
          <button onClick={nextStep} style={{ padding: '8px 16px' }}>Next</button>
        </div>
      )}

      {step === 2 && (
        <div>
          <h2>Step 2: Summary</h2>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <button onClick={prevStep} style={{ padding: '8px 16px' }}>Back</button>
        </div>
      )}
    </div>
  );
}

export default App;