import React, { useState } from 'react';
import { 
  X, 
  User as UserIcon, 
  MapPin, 
  PackageCheck, 
  Heart, 
  Plus, 
  Trash2, 
  Check, 
  ShieldCheck, 
  Mail, 
  Calendar,
  LogOut
} from 'lucide-react';
import { Address, User } from '../types';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  onUpdateUser: (updated: User) => void;
  onOpenOrders: () => void;
  onOpenWishlist: () => void;
  onLogout: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUpdateUser,
  onOpenOrders,
  onOpenWishlist,
  onLogout
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'addresses'>('profile');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');
  const [showAddAddress, setShowAddAddress] = useState(false);

  const [newAddr, setNewAddr] = useState<Address>({
    fullName: currentUser?.name || '',
    mobile: '9876543210',
    pincode: '110001',
    locality: 'Connaught Place',
    address: '',
    city: 'New Delhi',
    state: 'Delhi',
    addressType: 'HOME',
    isDefault: false
  });

  if (!isOpen || !currentUser) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onUpdateUser({
      ...currentUser,
      name: name.trim()
    });
    setIsEditingProfile(false);
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.address.trim() || !newAddr.pincode.trim()) return;

    const created: Address = {
      ...newAddr,
      id: `addr-${Date.now()}`
    };

    const currentAddresses = currentUser.addresses || [];
    const updatedList = created.isDefault
      ? [...currentAddresses.map(a => ({ ...a, isDefault: false })), created]
      : [...currentAddresses, created];

    onUpdateUser({
      ...currentUser,
      addresses: updatedList
    });

    setShowAddAddress(false);
    setNewAddr({
      fullName: currentUser.name,
      mobile: '9876543210',
      pincode: '110001',
      locality: 'Connaught Place',
      address: '',
      city: 'New Delhi',
      state: 'Delhi',
      addressType: 'HOME',
      isDefault: false
    });
  };

  const handleDeleteAddress = (id?: string) => {
    if (!id) return;
    const currentAddresses = currentUser.addresses || [];
    onUpdateUser({
      ...currentUser,
      addresses: currentAddresses.filter(a => a.id !== id)
    });
  };

  const handleSetDefaultAddress = (id?: string) => {
    if (!id) return;
    const currentAddresses = currentUser.addresses || [];
    onUpdateUser({
      ...currentUser,
      addresses: currentAddresses.map(a => ({
        ...a,
        isDefault: a.id === id
      }))
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-purple-100 shadow-2xl relative animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-5 bg-purple-900 text-white flex items-center justify-between border-b border-purple-800">
          <div className="flex items-center gap-3">
            <img
              src={currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200'}
              alt={currentUser.name}
              className="w-10 h-10 rounded-full border-2 border-purple-300 object-cover"
            />
            <div>
              <h2 className="text-base font-black leading-tight">{currentUser.name}</h2>
              <p className="text-xs text-purple-300">{currentUser.email}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-purple-200 hover:text-white rounded-xl hover:bg-purple-800 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switchers */}
        <div className="grid grid-cols-2 bg-purple-50 p-1.5 border-b border-purple-100 text-xs font-black">
          <button
            onClick={() => setActiveTab('profile')}
            className={`py-2 rounded-xl transition ${activeTab === 'profile' ? 'bg-purple-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Profile Information
          </button>
          <button
            onClick={() => setActiveTab('addresses')}
            className={`py-2 rounded-xl transition ${activeTab === 'addresses' ? 'bg-purple-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Saved Delivery Addresses ({currentUser.addresses?.length || 0})
          </button>
        </div>

        <div className="p-6 space-y-6">

          {/* TAB 1: Profile Information */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-purple-100 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">Account Role:</span>
                  <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                    currentUser.role === 'admin' ? 'bg-purple-200 text-purple-900' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {currentUser.role}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">Member Since:</span>
                  <span className="text-xs font-black text-slate-800 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-purple-600" />
                    {currentUser.createdAt}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">Email Address:</span>
                  <span className="text-xs font-black text-slate-800 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-purple-600" />
                    {currentUser.email}
                  </span>
                </div>
              </div>

              {isEditingProfile ? (
                <form onSubmit={handleSaveProfile} className="space-y-3 bg-purple-50/50 p-4 rounded-2xl border border-purple-200">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Update Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white border border-purple-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none"
                      required
                    />
                  </div>
                  <div className="flex gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => setIsEditingProfile(false)}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold px-4 py-1.5 rounded-xl transition"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsEditingProfile(true)}
                    className="flex-1 bg-purple-100 hover:bg-purple-200 text-purple-950 font-bold text-xs py-2.5 rounded-xl transition"
                  >
                    Edit Profile Name
                  </button>
                  <button
                    onClick={() => { onClose(); onLogout(); }}
                    className="bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Saved Delivery Addresses */}
          {activeTab === 'addresses' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">Your Shipping Destinations</h3>
                <button
                  onClick={() => setShowAddAddress(!showAddAddress)}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-3 py-1.5 rounded-xl transition flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New Address</span>
                </button>
              </div>

              {showAddAddress && (
                <form onSubmit={handleAddAddress} className="bg-slate-50 p-4 rounded-2xl border border-purple-200 space-y-3 text-xs">
                  <h4 className="font-black text-slate-900">New Address Details</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={newAddr.fullName}
                      onChange={(e) => setNewAddr({ ...newAddr, fullName: e.target.value })}
                      className="bg-white border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Mobile Phone"
                      value={newAddr.mobile}
                      onChange={(e) => setNewAddr({ ...newAddr, mobile: e.target.value })}
                      className="bg-white border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Pincode (e.g. 110001)"
                      value={newAddr.pincode}
                      onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                      className="bg-white border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Locality / Area"
                      value={newAddr.locality}
                      onChange={(e) => setNewAddr({ ...newAddr, locality: e.target.value })}
                      className="bg-white border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Flat, House No., Building, Street"
                      value={newAddr.address}
                      onChange={(e) => setNewAddr({ ...newAddr, address: e.target.value })}
                      className="sm:col-span-2 bg-white border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                      required
                    />
                    <input
                      type="text"
                      placeholder="City"
                      value={newAddr.city}
                      onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                      className="bg-white border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                      required
                    />
                    <input
                      type="text"
                      placeholder="State"
                      value={newAddr.state}
                      onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                      className="bg-white border border-purple-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                      required
                    />
                  </div>

                  <div className="flex items-center gap-4 pt-1">
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newAddr.isDefault}
                        onChange={(e) => setNewAddr({ ...newAddr, isDefault: e.target.checked })}
                        className="rounded text-purple-600 focus:ring-purple-500"
                      />
                      <span className="font-semibold text-slate-700">Make Default Shipping Address</span>
                    </label>
                  </div>

                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowAddAddress(false)}
                      className="px-3 py-1.5 rounded-xl font-bold text-slate-500 hover:bg-slate-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-1.5 rounded-xl transition"
                    >
                      Save Address
                    </button>
                  </div>
                </form>
              )}

              <div className="space-y-3">
                {currentUser.addresses && currentUser.addresses.length > 0 ? (
                  currentUser.addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className={`p-4 rounded-2xl border transition ${
                        addr.isDefault ? 'bg-purple-50/50 border-purple-300 ring-1 ring-purple-200' : 'bg-slate-50/60 border-purple-100'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black text-slate-900">{addr.fullName}</span>
                            <span className="text-[10px] bg-purple-100 text-purple-800 font-bold px-2 py-0.2 rounded-full uppercase">
                              {addr.addressType}
                            </span>
                            {addr.isDefault && (
                              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded-full flex items-center gap-0.5">
                                <Check className="w-2.5 h-2.5" /> Default
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {addr.address}, {addr.locality}, {addr.city}, {addr.state} - <strong className="text-slate-900">{addr.pincode}</strong>
                          </p>
                          <div className="text-[11px] text-slate-500 font-semibold">
                            Phone: {addr.mobile}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {!addr.isDefault && (
                            <button
                              onClick={() => handleSetDefaultAddress(addr.id)}
                              className="text-[11px] text-purple-700 hover:underline font-bold"
                            >
                              Set as Default
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteAddress(addr.id)}
                            className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition"
                            title="Delete address"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic">No saved addresses yet.</p>
                )}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
