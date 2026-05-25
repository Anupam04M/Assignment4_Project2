import React from "react";
import { Box, Button, Typography, List, ListItem, ListItemText, Divider } from "@mui/material";
// Added FieldValues here
import { useForm, type Path, type FieldValues } from "react-hook-form"; 
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";



import { useWizardForm,type FormData } from "../context/FormContext";
import DynamicInput from "./DynamicInput";
import type { FieldType } from "../typescript/type/component.type";

// ==========================================
// FIX 1: Make FieldConfig accept a specific form type <T>
// ==========================================
interface FieldConfig<T extends FieldValues> {
  name: Path<T>;
  label: string;
  type: FieldType;
  required: boolean;
  halfWidth: boolean;
}

// ==========================================
// FIX 2: Define strict types for EACH step
// ==========================================
type PersonalInfoType = { firstName: string; lastName: string; email: string; };

const personalInfoSchema = yup.object({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
}).required();

// Tell the array it ONLY contains PersonalInfoType fields
const personalInfoFields: FieldConfig<PersonalInfoType>[] = [
  { name: "firstName", label: "First Name", type: "text", required: true, halfWidth: true },
  { name: "lastName", label: "Last Name", type: "text", required: true, halfWidth: true },
  { name: "email", label: "Email Address", type: "email", required: true, halfWidth: false },
];


type AddressInfoType = { street: string; city: string; zip: string; };

const addressInfoSchema = yup.object({
  street: yup.string().required("Street address is required"),
  city: yup.string().required("City is required"),
  zip: yup.string().required("Zip code is required"),
}).required();

// Tell the array it ONLY contains AddressInfoType fields
const addressInfoFields: FieldConfig<AddressInfoType>[] = [
  { name: "street", label: "Street Address", type: "text", required: true, halfWidth: false },
  { name: "city", label: "City", type: "text", required: true, halfWidth: true },
  { name: "zip", label: "Zip Code", type: "text", required: true, halfWidth: true },
];

// ==========================================
// COMPONENTS
// ==========================================

export const PersonalInfo: React.FC = () => {
  const { state, dispatch } = useWizardForm();

  // FIX 3: Pass <PersonalInfoType> into useForm
  const { register, handleSubmit, formState: { errors } } = useForm<PersonalInfoType>({
    resolver: yupResolver(personalInfoSchema),
    defaultValues: {
      firstName: state.data.firstName,
      lastName: state.data.lastName,
      email: state.data.email,
    },
  });

  const onSubmit = (data: Partial<FormData>) => {
    (Object.keys(data) as Array<keyof FormData>).forEach((key) => {
      dispatch({ type: "UPDATE_FIELD", payload: { field: key, value: data[key] as string } });
    });
    dispatch({ type: "NEXT_STEP" });
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
        {personalInfoFields.map((int) => (
          <Box key={int.name} sx={{ gridColumn: int.halfWidth ? 'auto' : '1 / -1' }}>
            <DynamicInput
              name={int.name}
              label={int.label}
              type={int.type}
              required={int.required}
              register={register}
              errors={errors}
            />
          </Box>
        ))}
      </Box>
      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 4 }}>
        <Button type="submit" variant="contained" color="primary">
          Next
        </Button>
      </Box>
    </Box>
  );
};

export const AddressInfo: React.FC = () => {
  const { state, dispatch } = useWizardForm();

  // FIX 3: Pass <AddressInfoType> into useForm
  const { register, handleSubmit, formState: { errors } } = useForm<AddressInfoType>({
    resolver: yupResolver(addressInfoSchema),
    defaultValues: {
      street: state.data.street,
      city: state.data.city,
      zip: state.data.zip,
    },
  });

  const onSubmit = (data: Partial<FormData>) => {
    (Object.keys(data) as Array<keyof FormData>).forEach((key) => {
      dispatch({ type: "UPDATE_FIELD", payload: { field: key, value: data[key] as string } });
    });
    dispatch({ type: "NEXT_STEP" });
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
        {addressInfoFields.map((int) => (
          <Box key={int.name} sx={{ gridColumn: int.halfWidth ? 'auto' : '1 / -1' }}>
            <DynamicInput
              name={int.name}
              label={int.label}
              type={int.type}
              required={int.required}
              register={register}
              errors={errors}
            />
          </Box>
        ))}
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>
        <Button variant="outlined" onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
          Back
        </Button>
        <Button type="submit" variant="contained" color="primary">
          Next
        </Button>
      </Box>
    </Box>
  );
};


interface ReviewSubmitProps {
  onFinalSubmit?: () => void; 
}

export const ReviewSubmit: React.FC<ReviewSubmitProps> = ({ onFinalSubmit }) => {
  const { state, dispatch } = useWizardForm();
  const { data } = state;

  const handleFinalSubmit = () => {
    if (onFinalSubmit) {
      onFinalSubmit(); 
    }
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h6" gutterBottom>
        Review Your Information
      </Typography>
      <List disablePadding>
        <ListItem>
          <ListItemText primary="Name" secondary={`${data.firstName} ${data.lastName}`} />
        </ListItem>
        <Divider />
        <ListItem>
          <ListItemText primary="Email" secondary={data.email} />
        </ListItem>
        <Divider />
        <ListItem>
          <ListItemText primary="Address" secondary={`${data.street}, ${data.city}, ${data.zip}`} />
        </ListItem>
      </List>
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>
        <Button variant="outlined" onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
          Back
        </Button>
        <Button variant="contained" color="success" onClick={handleFinalSubmit}>
          Submit
        </Button>
      </Box>
    </Box>
  );
};