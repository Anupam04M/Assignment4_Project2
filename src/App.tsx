import React from 'react';
import { CssBaseline, Container } from '@mui/material';
import { FormProvider } from './context/FormContext';
import WizardForm from './components/WizardForm';


const App: React.FC = () => {
  return (
    <FormProvider>
      <CssBaseline />
      <Container>
        <WizardForm />
      </Container>
    </FormProvider>
  );
};

export default App;