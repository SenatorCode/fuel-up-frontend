// src/components/BottomSheet.jsx
// Slide-up modal sheet used for Station Details.
// Wraps Radix UI Dialog for accessibility (focus trap, escape key, aria).
// Animated with Framer Motion.
//
// HOW RADIX DIALOG WORKS:
// Dialog.Root     → controls open/close state
// Dialog.Portal   → renders outside the normal DOM (avoids z-index issues)
// Dialog.Overlay  → the dark background behind the sheet
// Dialog.Content  → the actual sheet panel
//
// Props:
//   isOpen    → boolean — controls visibility
//   onClose   → function — called when user dismisses
//   children  → what goes inside the sheet

import * as Dialog from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "framer-motion";

export default function BottomSheet({ isOpen, onClose, children }) {
  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      {/*forceMount on Portal ensures it stays in the DOM for exit animations */}
      <Dialog.Portal forceMount>
        <AnimatePresence>
          {isOpen && (
            <>
              {/*forceMount on Overlay */}
              <Dialog.Overlay asChild forceMount>
                <motion.div
                  key="overlay" // Always use keys inside AnimatePresence
                  className="fixed inset-0 z-40 bg-black/60"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
              </Dialog.Overlay>

              {/*forceMount on Content */}
              {/* The Sheet itself */}
              <Dialog.Content asChild forceMount>
                <motion.div
                  key="content"
                  className="fixed bottom-0 left-0 right-0 z-50 bg-bg-surface rounded-t-(--radius-sheet) max-h-[85vh] overflow-y-auto focus:outline-none"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{ type: "spring", damping: 30, stiffness: 300 }}
                >
                  <div className="flex justify-center pt-3 pb-1">
                    <div className="w-8 h-1 rounded-full bg-border" />
                  </div>
                  {children}
                </motion.div>
              </Dialog.Content>
            </>
          )}
        </AnimatePresence>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
