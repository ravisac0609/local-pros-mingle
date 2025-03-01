import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/Header';
import { toast } from 'sonner';
import { 
  User, Phone, MapPin, Mail, Save, UserCog, 
  Store, Image, Info, MessageSquare, PlusCircle, 
  X, Check, Eye, EyeOff, Briefcase
} from 'lucide-react';
import { ProfessionalProfile, UserProfile as UserProfileType } from '@/types/auth';
import { categories } from '@/data/mockData';

const EditProfile = () => {
  const { currentUser, updateProfile } = useAuth();
  const navigate = useNavigate();
  
  // Common fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [profilePic, setProfilePic] = useState('');
  const [address, setAddress] = useState('');
  
  // User specific fields
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [showPhoneNumber, setShowPhoneNumber] = useState(false);
  const [showRequirements, setShowRequirements] = useState(false);
  const [requirements, setRequirements] = useState<string[]>([]);
  const [newRequirement, setNewRequirement] = useState('');
  
  // Professional specific fields
  const [profession, setProfession] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [shopName, setShopName] = useState('');
  const [location, setLocation] = useState('');
  const [bio, setBio] = useState('');
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [newSpecialty, setNewSpecialty] = useState('');
  const [gallery, setGallery] = useState<string[]>([]);
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  
  const [isSaving, setIsSaving] = useState(false);
  
  useEffect(() => {
    // Redirect if not logged in
    if (!currentUser) {
      navigate('/login');
      return;
    }
    
    // Populate fields with current user data
    setName(currentUser.name || '');
    setPhone(currentUser.phone || '');
    setProfilePic(currentUser.profilePic || '');
    setAddress(currentUser.address || '');
    setShowPhoneNumber(currentUser.showPhoneNumber || false);
    
    if (currentUser.role === 'user') {
      setWhatsappNumber(currentUser.whatsappNumber || '');
      setRequirements(currentUser.requirements || []);
      setShowRequirements(currentUser.showRequirements || false);
    } else if (currentUser.role === 'professional') {
      const prof = currentUser as ProfessionalProfile;
      setProfession(prof.profession || '');
      setCategoryId(prof.categoryId || '');
      setShopName(prof.shopName || '');
      setLocation(prof.location || '');
      setBio(prof.bio || '');
      setSpecialties(prof.specialties || []);
      setGallery(prof.gallery || []);
    }
  }, [currentUser, navigate]);

  const handleAddRequirement = () => {
    if (newRequirement.trim()) {
      setRequirements([...requirements, newRequirement.trim()]);
      setNewRequirement('');
    }
  };

  const handleRemoveRequirement = (index: number) => {
    setRequirements(requirements.filter((_, i) => i !== index));
  };

  const handleAddSpecialty = () => {
    if (newSpecialty.trim()) {
      setSpecialties([...specialties, newSpecialty.trim()]);
      setNewSpecialty('');
    }
  };

  const handleRemoveSpecialty = (index: number) => {
    setSpecialties(specialties.filter((_, i) => i !== index));
  };

  const handleAddGalleryImage = () => {
    if (newGalleryUrl.trim()) {
      setGallery([...gallery, newGalleryUrl.trim()]);
      setNewGalleryUrl('');
    }
  };

  const handleRemoveGalleryImage = (index: number) => {
    setGallery(gallery.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    setIsSaving(true);
    
    try {
      const commonData = {
        name,
        phone,
        profilePic,
        address,
        showPhoneNumber,
      };
      
      if (currentUser?.role === 'user') {
        await updateProfile({
          ...commonData,
          whatsappNumber,
          requirements,
          showRequirements,
        });
        navigate('/profile');
      } else if (currentUser?.role === 'professional') {
        await updateProfile({
          ...commonData,
          profession,
          categoryId,
          shopName,
          location,
          bio,
          specialties,
          gallery,
        });
        navigate('/professional-profile');
      }
      
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  if (!currentUser) {
    return null;
  }

  const isUser = currentUser.role === 'user';

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto pt-28 pb-20">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl p-6 shadow-sm border mb-6">
            <h1 className="text-2xl font-semibold mb-6">
              Edit {isUser ? 'User' : 'Professional'} Profile
            </h1>
            
            <div className="space-y-6">
              {/* Basic Information */}
              <div>
                <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  Basic Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full p-2 border rounded-md"
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full p-2 border rounded-md"
                      placeholder="Your phone number"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">Profile Picture URL</label>
                    <input
                      type="text"
                      value={profilePic}
                      onChange={(e) => setProfilePic(e.target.value)}
                      className="w-full p-2 border rounded-md"
                      placeholder="URL to your profile picture"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">Address</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full p-2 border rounded-md"
                      placeholder="Your address"
                    />
                  </div>
                </div>
              </div>
              
              {/* User-specific fields */}
              {isUser && (
                <>
                  <div>
                    <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
                      <UserCog className="w-5 h-5 text-primary" />
                      User Settings
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">WhatsApp Number</label>
                        <input
                          type="tel"
                          value={whatsappNumber}
                          onChange={(e) => setWhatsappNumber(e.target.value)}
                          className="w-full p-2 border rounded-md"
                          placeholder="Your WhatsApp number"
                        />
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <label className="block text-sm font-medium">Privacy Settings</label>
                        
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setShowPhoneNumber(!showPhoneNumber)}
                            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm ${
                              showPhoneNumber 
                                ? 'bg-green-100 text-green-700' 
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            {showPhoneNumber ? (
                              <>
                                <Eye className="w-4 h-4" />
                                Phone number visible
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-4 h-4" />
                                Phone number hidden
                              </>
                            )}
                          </button>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setShowRequirements(!showRequirements)}
                            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm ${
                              showRequirements 
                                ? 'bg-green-100 text-green-700' 
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            {showRequirements ? (
                              <>
                                <Eye className="w-4 h-4" />
                                Requirements visible
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-4 h-4" />
                                Requirements hidden
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-primary" />
                      Requirements
                    </h2>
                    
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newRequirement}
                          onChange={(e) => setNewRequirement(e.target.value)}
                          className="flex-1 p-2 border rounded-md"
                          placeholder="Add a requirement"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddRequirement();
                            }
                          }}
                        />
                        <button
                          type="button"
                          onClick={handleAddRequirement}
                          className="px-4 py-2 bg-primary text-white rounded-md"
                        >
                          <PlusCircle className="w-5 h-5" />
                        </button>
                      </div>
                      
                      {requirements.length > 0 ? (
                        <ul className="space-y-2">
                          {requirements.map((req, index) => (
                            <li 
                              key={index} 
                              className="flex items-center justify-between p-3 bg-gray-50 rounded-md"
                            >
                              <span>{req}</span>
                              <button
                                type="button"
                                onClick={() => handleRemoveRequirement(index)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <X className="w-5 h-5" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-gray-500 text-sm py-2">No requirements added yet</p>
                      )}
                    </div>
                  </div>
                </>
              )}
              
              {/* Professional-specific fields */}
              {!isUser && (
                <>
                  <div>
                    <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-primary" />
                      Professional Information
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Profession</label>
                        <input
                          type="text"
                          value={profession}
                          onChange={(e) => setProfession(e.target.value)}
                          className="w-full p-2 border rounded-md"
                          placeholder="Your profession"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-1">Category</label>
                        <select
                          value={categoryId}
                          onChange={(e) => setCategoryId(e.target.value)}
                          className="w-full p-2 border rounded-md"
                        >
                          <option value="">Select category</option>
                          {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                              {category.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-1">Shop Name</label>
                        <input
                          type="text"
                          value={shopName}
                          onChange={(e) => setShopName(e.target.value)}
                          className="w-full p-2 border rounded-md"
                          placeholder="Your shop name (if applicable)"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-1">Location</label>
                        <input
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full p-2 border rounded-md"
                          placeholder="Your business location"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
                      <Info className="w-5 h-5 text-primary" />
                      Bio
                    </h2>
                    
                    <textarea
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full p-2 border rounded-md"
                      placeholder="Tell users about yourself and your services"
                      rows={3}
                      maxLength={100}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      {bio.length}/100 characters
                    </p>
                  </div>
                  
                  <div>
                    <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
                      <Check className="w-5 h-5 text-primary" />
                      Specialties
                    </h2>
                    
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newSpecialty}
                          onChange={(e) => setNewSpecialty(e.target.value)}
                          className="flex-1 p-2 border rounded-md"
                          placeholder="Add a specialty"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddSpecialty();
                            }
                          }}
                        />
                        <button
                          type="button"
                          onClick={handleAddSpecialty}
                          className="px-4 py-2 bg-primary text-white rounded-md"
                        >
                          <PlusCircle className="w-5 h-5" />
                        </button>
                      </div>
                      
                      {specialties.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {specialties.map((specialty, index) => (
                            <div 
                              key={index} 
                              className="flex items-center gap-1 px-3 py-1.5 bg-primary/10 rounded-full"
                            >
                              <span className="text-sm">{specialty}</span>
                              <button
                                type="button"
                                onClick={() => handleRemoveSpecialty(index)}
                                className="text-gray-500 hover:text-red-500"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 text-sm py-2">No specialties added yet</p>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
                      <Image className="w-5 h-5 text-primary" />
                      Gallery
                    </h2>
                    
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newGalleryUrl}
                          onChange={(e) => setNewGalleryUrl(e.target.value)}
                          className="flex-1 p-2 border rounded-md"
                          placeholder="Add image URL"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddGalleryImage();
                            }
                          }}
                        />
                        <button
                          type="button"
                          onClick={handleAddGalleryImage}
                          className="px-4 py-2 bg-primary text-white rounded-md"
                        >
                          <PlusCircle className="w-5 h-5" />
                        </button>
                      </div>
                      
                      {gallery.length > 0 ? (
                        <div className="grid grid-cols-3 gap-3">
                          {gallery.map((img, index) => (
                            <div key={index} className="relative group">
                              <div className="aspect-square bg-gray-100 rounded-md overflow-hidden">
                                <img 
                                  src={img} 
                                  alt={`Gallery ${index + 1}`} 
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <button
                                type="button"
                                onClick={() => handleRemoveGalleryImage(index)}
                                className="absolute top-1 right-1 bg-white rounded-full p-1 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <X className="w-4 h-4 text-red-500" />
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 text-sm py-2">No gallery images added yet</p>
                      )}
                    </div>
                  </div>
                </>
              )}
              
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving}
                className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-md hover:bg-primary/90 transition-colors disabled:bg-gray-400"
              >
                {isSaving ? 'Saving...' : (
                  <>
                    <Save className="w-5 h-5" />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
