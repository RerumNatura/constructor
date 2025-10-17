import React, { createContext, useContext, useState } from "react";

const FormModalContext = createContext();

export const useFormModal = () => {
  const context = useContext(FormModalContext);
  if (!context) {
    throw new Error("useFormModal must be used within FormModalProvider");
  }
  return context;
};

export const FormModalProvider = ({ children }) => {
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDirectorModalOpen, setIsDirectorModalOpen] = useState(false);

  const openFormModal = () => setIsFormModalOpen(true);
  const closeFormModal = () => setIsFormModalOpen(false);

  const openDirectorModal = () => setIsDirectorModalOpen(true);
  const closeDirectorModal = () => setIsDirectorModalOpen(false);

  return (
    <FormModalContext.Provider
      value={{
        isFormModalOpen,
        isDirectorModalOpen,
        openFormModal,
        closeFormModal,
        openDirectorModal,
        closeDirectorModal,
      }}
    >
      {children}
    </FormModalContext.Provider>
  );
};
