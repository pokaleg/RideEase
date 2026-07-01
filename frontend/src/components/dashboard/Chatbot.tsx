// src/components/dashboard/ChatbotButton.tsx
"use client";

import {
  Button,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  useDisclosure,
} from "@nextui-org/react";
import { MessageCircle } from "lucide-react";

export function ChatbotButton() {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <Button
        isIconOnly
        aria-label="Chat with us"
        className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-lg shadow-primary/30 bg-gradient-accent text-white animate-glow"
        onClick={onOpen}>
        <MessageCircle className="w-6 h-6" />
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={onClose}
        size="lg"
        scrollBehavior="inside"
        classNames={{ base: "glass-strong" }}>
        <ModalContent>
          <ModalHeader className="text-white">Chat with RideEase</ModalHeader>
          <ModalBody className="h-[500px]">
            <div className="flex items-center justify-center h-full">
              <p className="text-slate-400">Chatbot coming soon!</p>
            </div>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
}
