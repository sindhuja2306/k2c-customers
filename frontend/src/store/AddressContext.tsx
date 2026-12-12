import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Address, AddressFormData } from '../types/address';
import { addressService } from '../services/addressService';

interface AddressContextType {
  addresses: Address[];
  selectedAddress: Address | null;
  isLoading: boolean;
  selectAddress: (id: string) => void;
  addAddress: (data: AddressFormData) => Promise<Address>;
  updateAddress: (id: string, updates: Partial<AddressFormData>) => Promise<void>;
  deleteAddress: (id: string) => Promise<void>;
  setDefaultAddress: (id: string) => Promise<void>;
}

const AddressContext = createContext<AddressContextType | undefined>(undefined);

export const AddressProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const list = await addressService.getAddresses();
        setAddresses(list);
        const def = list.find((a) => a.isDefault) || list[0] || null;
        setSelectedAddress(def);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  const selectAddress = (id: string) => {
    const found = addresses.find((a) => a.id === id);
    if (found) {
      setSelectedAddress(found);
    }
  };

  const addAddress = async (data: AddressFormData): Promise<Address> => {
    const created = await addressService.saveAddress(data);
    const updated = await addressService.getAddresses();
    setAddresses(updated);
    if (created.isDefault || !selectedAddress) {
      setSelectedAddress(created);
    }
    return created;
  };

  const updateAddress = async (id: string, updates: Partial<AddressFormData>) => {
    await addressService.updateAddress(id, updates);
    const updated = await addressService.getAddresses();
    setAddresses(updated);
    if (selectedAddress?.id === id) {
      const refreshed = updated.find((a) => a.id === id);
      if (refreshed) setSelectedAddress(refreshed);
    }
  };

  const deleteAddress = async (id: string) => {
    await addressService.deleteAddress(id);
    const updated = await addressService.getAddresses();
    setAddresses(updated);
    if (selectedAddress?.id === id) {
      const def = updated.find((a) => a.isDefault) || updated[0] || null;
      setSelectedAddress(def);
    }
  };

  const setDefaultAddress = async (id: string) => {
    const updated = await addressService.setDefault(id);
    setAddresses(updated);
    const def = updated.find((a) => a.id === id);
    if (def) setSelectedAddress(def);
  };

  return (
    <AddressContext.Provider
      value={{
        addresses,
        selectedAddress,
        isLoading,
        selectAddress,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
      }}
    >
      {children}
    </AddressContext.Provider>
  );
};

export const useAddress = () => {
  const context = useContext(AddressContext);
  if (!context) {
    throw new Error('useAddress must be used within an AddressProvider');
  }
  return context;
};
