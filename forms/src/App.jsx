
import { useState } from 'react';

import StepIndicator from './components/StepIndicator';
import PersonalDetails from './components/PersonalDetails';
import AccountDetails from './components/AccountDetails';
import AdditionalDetails from './components/AdditionalDetails';
import ReviewDetails from './components/ReviewDetails';

import './App.css';

function App() {
  const [currentStep, setCurrentStep] = useState(1);

  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    username: '',
    password: '',
    confirmPassword: '',
    gender: '',
    dob: '',
    address: ''
  });

  const [errors, setErrors] = useState({});

  function validateStep() {
    let newErrors = {};

    if (currentStep === 1) {
      if (!formData.name.trim()) {
        newErrors.name = 'Name is required';
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Enter a valid email';
      }

      if (!/^\+?[0-9\s()-]{10,15}$/.test(formData.phone.trim())) {
        newErrors.phone = 'Enter a valid phone number';
      }
    }

    if (currentStep === 2) {
      if (!formData.username.trim()) {
        newErrors.username = 'Username is required';
      }

      if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }

      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    if (currentStep === 3) {
      if (!formData.gender) {
        newErrors.gender = 'Please select your gender';
      }

      if (!formData.dob) {
        newErrors.dob = 'Date of birth is required';
      }

      if (!formData.address.trim()) {
        newErrors.address = 'Address is required';
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function nextStep() {
    if (validateStep()) {
      setCurrentStep((prev) => prev + 1);
      setErrors({});
    }
  }

  function previousStep() {
    setCurrentStep((prev) => prev - 1);
    setErrors({});
  }

  function handleSubmit() {
    console.log('Form submitted:', formData);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="success-container">
        <h1>🎉 Registration Successful!</h1>
        <p>Your form has been submitted successfully.</p>
        <button onClick={() => window.location.reload()}>
          Start Again
        </button>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="form-container">

        <h1>Registration Form</h1>

        <StepIndicator currentStep={currentStep} />

        {currentStep === 1 && (
          <PersonalDetails
            formData={formData}
            setFormData={setFormData}
            errors={errors}
          />
        )}

        {currentStep === 2 && (
          <AccountDetails
            formData={formData}
            setFormData={setFormData}
            errors={errors}
          />
        )}

        {currentStep === 3 && (
          <AdditionalDetails
            formData={formData}
            setFormData={setFormData}
            errors={errors}
          />
        )}

        {currentStep === 4 && (
          <ReviewDetails formData={formData} />
        )}

        <div className="form-navigation">

          {currentStep > 1 && (
            <button
              className="previous-btn"
              onClick={previousStep}
            >
              Previous
            </button>
          )}

          {currentStep < 4 ? (
            <button
              className="next-btn"
              onClick={nextStep}
            >
              Next
            </button>
          ) : (
            <button
              className="submit-btn"
              onClick={handleSubmit}
            >
              Submit
            </button>
          )}

        </div>

      </div>
    </div>
  );
}

export default App;
