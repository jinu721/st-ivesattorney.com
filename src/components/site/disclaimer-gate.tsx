"use client";

import { useState, useSyncExternalStore } from "react";
import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const STORAGE_KEY = "stives-disclaimer-ack-v1";

function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function readAcknowledged() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

// Assume acknowledged during SSR and the first client render so the gate
// never flashes open before hydration settles on the real stored value.
function readAcknowledgedOnServer() {
  return true;
}

const acknowledgments = [
  "You are seeking information about St. Ives Attorneys & Solicitors on your own accord, and there has been no advertisement, personal communication, solicitation, invitation or inducement of any sort from the firm or its members.",
  "The information on this website is provided for your understanding of the firm and its practice, and does not amount to advertising or solicitation.",
  "Nothing on this website is legal advice, and using it — including sending a message through the contact form — does not create an advocate-client relationship.",
  "The firm is not responsible for any decision taken by relying solely on the information available on this website.",
];

export function DisclaimerGate() {
  const acknowledged = useSyncExternalStore(
    subscribeToStorage,
    readAcknowledged,
    readAcknowledgedOnServer
  );
  const [justAgreed, setJustAgreed] = useState(false);
  const [declined, setDeclined] = useState(false);
  const open = !acknowledged && !justAgreed;

  function handleAgree() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // localStorage unavailable — the notice will simply show again next visit
    }
    setJustAgreed(true);
  }

  return (
    <AlertDialog open={open} onOpenChange={() => {}}>
      <AlertDialogContent className="!max-w-2xl !w-[calc(100%-2rem)] !max-h-[85vh] flex !flex-col !gap-0 !p-0 overflow-hidden text-left">
        {declined ? (
          <div className="p-7 sm:p-9">
            <AlertDialogTitle className="text-xl">
              No problem.
            </AlertDialogTitle>
            <AlertDialogDescription className="mt-3 text-left">
              You&apos;re welcome to close this tab. If you&apos;d like to
              take another look at the notice first, you can go back below.
            </AlertDialogDescription>
            <div className="mt-6 flex justify-end">
              <Button variant="outline" onClick={() => setDeclined(false)}>
                Back to Notice
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-7 pb-2 sm:p-9 sm:pb-3">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-primary uppercase">
                <span className="h-px w-5 bg-primary" />
                Disclaimer
              </div>
              <AlertDialogTitle className="text-xl sm:text-2xl">
                Before you continue
              </AlertDialogTitle>
              <AlertDialogDescription className="mt-3 text-left text-base">
                The rules of the Bar Council of India do not permit
                advocates to advertise or solicit work. This website is
                meant only to provide information about the firm. By
                clicking &ldquo;I Agree,&rdquo; you acknowledge that:
              </AlertDialogDescription>

              <ul className="mt-5 flex flex-col gap-3">
                {acknowledgments.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                    <CircleCheck
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      strokeWidth={1.8}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-sm text-muted-foreground">
                If you decline, you should not continue to browse this
                website.
              </p>
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-border bg-muted/40 p-5 sm:flex-row sm:justify-end sm:p-6">
              <Button variant="outline" onClick={() => setDeclined(true)}>
                I Decline
              </Button>
              <AlertDialogAction onClick={handleAgree}>
                I Agree
              </AlertDialogAction>
            </div>
          </>
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
}
