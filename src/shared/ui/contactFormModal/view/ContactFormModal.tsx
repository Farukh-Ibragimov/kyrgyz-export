import React, { useState } from 'react';
import { Modal } from '@shared/ui/modal/view/Modal';
import { ContactForm } from '@shared/ui/contactForm/view/ContactForm';
import { SuccessModal } from '@shared/ui';

interface ContactFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactFormModal: React.FC<ContactFormModalProps> = ({ isOpen, onClose }) => {
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const handleContactFormSuccess = () => {
    onClose();
    setTimeout(() => {
      setIsSuccessModalOpen(true);
    }, 300);
  };

  const handleSuccessModalClose = () => {
    setIsSuccessModalOpen(false);
  };

  return (
    <>
      {isOpen && (
        <Modal onClose={onClose}>
          <ContactForm onSuccess={handleContactFormSuccess} />
        </Modal>
      )}
      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={handleSuccessModalClose}
      />
    </>
  );
};
