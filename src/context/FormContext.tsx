import React, {
  createContext,
  useReducer,
  useContext,
  type ReactNode,
} from "react";

// --- Types ---
export interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  street: string;
  city: string;
  zip: string;
}

interface FormState {
  step: number;
  data: FormData;
}

type FormAction =
  | { type: "NEXT_STEP" }
  | { type: "PREVIOUS_STEP" }
  | { type: "UPDATE_FIELD"; payload: { field: keyof FormData; value: string } }
  | { type: "RESET" };

interface FormContextType {
  state: FormState;
  dispatch: React.Dispatch<FormAction>;
}

// --- Initial State & Reducer ---
const initialData: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  street: "",
  city: "",
  zip: "",
};

const initialState: FormState = {
  step: 0,
  data: initialData,
};

const formReducer = (state: FormState, action: FormAction): FormState => {
  switch (action.type) {
    case "NEXT_STEP":
      return { ...state, step: state.step + 1 };
    case "PREVIOUS_STEP":
      return { ...state, step: state.step - 1 };
    case "UPDATE_FIELD":
      return {
        ...state,
        data: { ...state.data, [action.payload.field]: action.payload.value },
      };
    case "RESET":
      return initialState;
    default:
      return state;
  }
};

// --- Context & Provider ---
const FormContext = createContext<FormContextType | undefined>(undefined);

export const FormProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  return (
    <FormContext.Provider value={{ state, dispatch }}>
      {children}
    </FormContext.Provider>
  );
};

// Custom hook
export const useWizardForm = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useWizardForm must be used within a FormProvider");
  }
  return context;
};
