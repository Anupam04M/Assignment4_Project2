import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import { PersonalInfo, AddressInfo, ReviewSubmit } from "./FormSteps";
import { useWizardForm, type FormData } from "../context/FormContext";

const steps = ["Personal Information", "Address Details", "Review & Submit"];

// Switch statement to render the correct component
const getStepContent = (step: number) => {
  switch (step) {
    case 0:
      return <PersonalInfo />;
    case 1:
      return <AddressInfo />;
    case 2:
      return <ReviewSubmit />;
    default:
      return "Unknown step";
  }
};

const WizardForm: React.FC = () => {
  const { state, dispatch } = useWizardForm();

  // State to hold all submitted forms
  const [submissions, setSubmissions] = useState<FormData[]>([]);

  // We will pass this function down to the ReviewSubmit component
  // so it can trigger the final save.
  const handleFinalSubmit = () => {
    // 1. Add current form data to our submissions array
    setSubmissions((prev) => [...prev, state.data]);

    // 2. Reset the form back to step 0
    dispatch({ type: "RESET" });
  };

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", mt: 4, mb: 8 }}>
      {/* --- THE WIZARD FORM --- */}
      <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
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

        <Box>
          {/* If we are on the final step, we clone the component to pass our custom submit handler */}
          {state.step === 2 ? (
            <ReviewSubmit onFinalSubmit={handleFinalSubmit} />
          ) : (
            getStepContent(state.step)
          )}
        </Box>
      </Paper>

      {/* --- THE SUBMISSIONS TABLE (Appears below the form) --- */}
      {submissions.length > 0 && (
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h5" gutterBottom>
            Submitted Data History
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                  <TableCell>
                    <strong>Name</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Email</strong>
                  </TableCell>
                  <TableCell>
                    <strong>City</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Zip Code</strong>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {submissions.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      {row.firstName} {row.lastName}
                    </TableCell>
                    <TableCell>{row.email}</TableCell>
                    <TableCell>{row.city}</TableCell>
                    <TableCell>{row.zip}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}
    </Box>
  );
};

export default WizardForm;
