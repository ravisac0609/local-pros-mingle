
import React, { useState } from 'react';
import { Phone, MessageSquare, Ban, Unlock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import { UserProfile, ProfessionalProfile } from '@/types/auth';

interface CommunicationProps {
  professional: ProfessionalProfile;
}

const Communication: React.FC<CommunicationProps> = ({ professional }) => {
  const { currentUser, updateProfile, blockUser, unblockUser } = useAuth();
  const [isMessaging, setIsMessaging] = useState(false);
  const [message, setMessage] = useState('');

  if (!currentUser) {
    return null;
  }

  const isBlocked = currentUser.blockedUsers?.includes(professional.id);
  const isProfessionalBlockedUser = professional.blockedUsers?.includes(currentUser.id);

  const handleCall = () => {
    if (isBlocked) {
      toast.error('You need to unblock this professional first');
      return;
    }

    if (isProfessionalBlockedUser) {
      toast.error('This professional has blocked you');
      return;
    }

    // In a real app, this would initiate a call
    toast.success(`Calling ${professional.name}...`);
    
    // Record this call in user's lastContacted list
    if (currentUser.role === 'user') {
      const lastContacted = currentUser.lastContacted || [];
      if (!lastContacted.includes(professional.id)) {
        updateProfile({
          lastContacted: [professional.id, ...lastContacted].slice(0, 10) // Keep last 10
        });
      }
    }
  };

  const handleMessage = () => {
    if (isBlocked) {
      toast.error('You need to unblock this professional first');
      return;
    }

    if (isProfessionalBlockedUser) {
      toast.error('This professional has blocked you');
      return;
    }

    setIsMessaging(!isMessaging);
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;
    
    // In a real app, this would send a message to the professional
    toast.success(`Message sent to ${professional.name}`);
    
    // Record this interaction in user's lastContacted list
    if (currentUser.role === 'user') {
      const lastContacted = currentUser.lastContacted || [];
      if (!lastContacted.includes(professional.id)) {
        updateProfile({
          lastContacted: [professional.id, ...lastContacted].slice(0, 10) // Keep last 10
        });
      }
    }
    
    setMessage('');
    setIsMessaging(false);
  };

  const handleToggleBlock = () => {
    if (isBlocked) {
      unblockUser(professional.id);
      toast.success(`Unblocked ${professional.name}`);
    } else {
      blockUser(professional.id);
      toast.success(`Blocked ${professional.name}`);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={handleCall}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-yellow-400 text-black hover:bg-yellow-500 transition-colors"
          disabled={isProfessionalBlockedUser}
        >
          <Phone className="w-5 h-5" />
          <span>Call</span>
        </button>
        
        <button
          onClick={handleMessage}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-yellow-200 border border-yellow-400 text-black hover:bg-yellow-300 transition-colors"
          disabled={isProfessionalBlockedUser}
        >
          <MessageSquare className="w-5 h-5" />
          <span>Message</span>
        </button>
        
        <button
          onClick={handleToggleBlock}
          className={`flex items-center justify-center p-3 rounded-full transition-colors ${
            isBlocked 
              ? 'bg-green-100 text-green-600 hover:bg-green-200' 
              : 'bg-red-100 text-red-600 hover:bg-red-200'
          }`}
        >
          {isBlocked ? <Unlock className="w-5 h-5" /> : <Ban className="w-5 h-5" />}
        </button>
      </div>
      
      {isMessaging && (
        <div className="flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 p-3 border rounded-full"
            placeholder={`Message to ${professional.name}...`}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSendMessage();
              }
            }}
          />
          <button
            onClick={handleSendMessage}
            className="px-4 py-2 rounded-full bg-yellow-400 text-black hover:bg-yellow-500 transition-colors"
          >
            Send
          </button>
        </div>
      )}
      
      {isProfessionalBlockedUser && (
        <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm text-center">
          This professional has blocked you
        </div>
      )}
    </div>
  );
};

export default Communication;
