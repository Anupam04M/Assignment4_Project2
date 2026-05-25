import React from 'react';
import { Box, Button, Typography, Paper, Stepper, Step, StepLabel } from '@mui/material';

import { PersonalInfo, AddressInfo, ReviewSubmit } from './FormSteps';
import { useWizardForm } from '../context/FormContext';

const steps = ['Personal Information', 'Address Details', 'Review & Submit'];

// Switch statement to render the correct component
const getStepContent = (step: number) => {
  switch (step) {
    case 0: return <PersonalInfo />;
    case 1: return <AddressInfo />;
    case 2: return <ReviewSubmit />;
    default: return 'Unknown step';
  }
};

const WizardForm: React.FC = () => {
  const { state, dispatch } = useWizardForm();

  const handleNext = () => {
    if (state.step === steps.length - 1) {
      // Handle Final Submission here
      console.log('Form Submitted with data:', state.data);
      alert('Form Submitted successfully! Check console for data.');
      dispatch({ type: 'RESET' });
    } else {
      dispatch({ type: 'NEXT_STEP' });
    }
  };

  const handleBack = () => {
    dispatch({ type: 'PREVIOUS_STEP' });
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Checkout Wizard
      </Typography>
      
      <Stepper activeStep={state.step} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box sx={{ mb: 4 }}>
        {getStepContent(state.step)}
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Button 
          disabled={state.step === 0} 
          onClick={handleBack} 
          variant="outlined"
        >
          Back
        </Button>
        <Button 
          variant="contained" 
          color="primary" 
          onClick={handleNext}
        >
          {state.step === steps.length - 1 ? 'Submit' : 'Next'}
        </Button>
      </Box>
    </Paper>
  );
};

export default WizardForm;