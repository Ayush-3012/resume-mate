"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type UserData = {
  name: string;
  email: string;
  phonenumber: number;
  position: string;
  description: string;
};

type FormContextType = {
  data: UserData;
  setData: (data: UserData) => void;
};

const defaultData: UserData = {
  name: "",
  email: "",
  phonenumber: 0,
  position: "",
  description: "",
};

const FormContext = createContext<FormContextType | undefined>(undefined);

export const FormProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<UserData>(defaultData);
  return (
    <FormContext.Provider value={{ data, setData }}>
      {children}
    </FormContext.Provider>
  );
};

export const useFormContext = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useFormContext must be used within a FormProvider");
  }
  return context;
};
