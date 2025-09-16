import { useEffect, useState } from "react";
import { encodeEmail, decodeEmail } from "@/lib/email-utils";

interface ProtectedEmailProps {
  email: string;
  className?: string;
  onClick?: () => void;
  'data-testid'?: string;
}

export function ProtectedEmail({ 
  email, 
  className = "", 
  onClick, 
  'data-testid': testId 
}: ProtectedEmailProps) {
  const [displayEmail, setDisplayEmail] = useState('');
  const encodedEmail = encodeEmail(email);
  
  useEffect(() => {
    // Decode and display email after component mounts (client-side only)
    setDisplayEmail(decodeEmail(encodedEmail));
  }, [encodedEmail]);
  
  const handleClick = () => {
    // Copy real email to clipboard when clicked
    navigator.clipboard.writeText(email).catch(() => {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = email;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    });
    
    if (onClick) {
      onClick();
    }
  };
  
  return (
    <span 
      className={`cursor-pointer hover:underline ${className}`}
      onClick={handleClick}
      title="Klicken zum Kopieren der E-Mail-Adresse"
      data-testid={testId}
      data-encoded={encodedEmail}
    >
      {displayEmail || 'E-Mail laden...'}
    </span>
  );
}