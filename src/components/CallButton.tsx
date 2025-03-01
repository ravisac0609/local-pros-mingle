
import React from 'react';
import { Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface CallButtonProps {
  phone: string;
  className?: string;
  showPhoneNumber?: boolean;
}

const CallButton: React.FC<CallButtonProps> = ({ 
  phone, 
  className,
  showPhoneNumber = true 
}) => {
  const handleCall = () => {
    if (!showPhoneNumber) {
      toast.info('This professional prefers messages at this time');
      return;
    }
    window.location.href = `tel:${phone}`;
  };
  
  return (
    <button
      onClick={handleCall}
      className={cn(
        "w-full flex items-center justify-center gap-2 px-4 py-2 rounded-full",
        showPhoneNumber 
          ? "bg-primary text-white hover:bg-primary/80" 
          : "bg-gray-200 text-gray-600 hover:bg-gray-300",
        "font-medium transition-colors duration-200",
        "active:bg-primary/90 btn-scale",
        className
      )}
    >
      <Phone size={16} />
      <span>Call</span>
    </button>
  );
};

export default CallButton;
