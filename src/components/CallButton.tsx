
import React from 'react';
import { Phone } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CallButtonProps {
  phone: string;
  className?: string;
}

const CallButton: React.FC<CallButtonProps> = ({ phone, className }) => {
  const handleCall = () => {
    window.location.href = `tel:${phone}`;
  };
  
  return (
    <button
      onClick={handleCall}
      className={cn(
        "w-full flex items-center justify-center gap-2 px-4 py-2 rounded-full",
        "bg-primary font-medium transition-colors duration-200",
        "hover:bg-primary/70 active:bg-primary/90 btn-scale",
        className
      )}
    >
      <Phone size={16} />
      <span>Call</span>
    </button>
  );
};

export default CallButton;
