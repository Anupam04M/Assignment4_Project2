import React from "react";
import {
  TextField,
  Typography,
  List,
  ListItem,
  ListItemText,
  Divider,
  Grid,
} from "@mui/material";

import { useWizardForm, type FormData } from "../context/FormContext";

// Helper function to handle input changes
const useFieldUpdater = () => {
  const { dispatch } = useWizardForm();
  return (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      dispatch({
        type: "UPDATE_FIELD",
        payload: { field, value: e.target.value },
      });
    };
};

export const PersonalInfo: React.FC = () => {
  const { state } = useWizardForm();
  const handleChange = useFieldUpdater();

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="First Name"
          value={state.data.firstName}
          onChange={handleChange("firstName")}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="Last Name"
          value={state.data.lastName}
          onChange={handleChange("lastName")}
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          label="Email"
          type="email"
          value={state.data.email}
          onChange={handleChange("email")}
        />
      </Grid>
    </Grid>
  );
};

export const AddressInfo: React.FC = () => {
  const { state } = useWizardForm();
  const handleChange = useFieldUpdater();

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <TextField
          fullWidth
          label="Street Address"
          value={state.data.street}
          onChange={handleChange("street")}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="City"
          value={state.data.city}
          onChange={handleChange("city")}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="Zip Code"
          value={state.data.zip}
          onChange={handleChange("zip")}
        />
      </Grid>
    </Grid>
  );
};

export const ReviewSubmit: React.FC = () => {
  const { state } = useWizardForm();
  const { data } = state;

  return (
    <div>
      <Typography variant="h6" gutterBottom>
        Review Your Information
      </Typography>
      <List disablePadding>
        <ListItem>
          <ListItemText
            primary="Name"
            secondary={`${data.firstName} ${data.lastName}`}
          />
        </ListItem>
        <Divider />
        <ListItem>
          <ListItemText primary="Email" secondary={data.email} />
        </ListItem>
        <Divider />
        <ListItem>
          <ListItemText
            primary="Address"
            secondary={`${data.street}, ${data.city}, ${data.zip}`}
          />
        </ListItem>
      </List>
    </div>
  );
};
