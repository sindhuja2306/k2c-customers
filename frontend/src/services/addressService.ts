import { Address, AddressFormData } from '../types/address';
import { mockAddresses } from '../data/mockAddresses';
import { storageService } from './storageService';

const ADDRESS_STORAGE_KEY = 'k2c_customer_saved_addresses';

class AddressService {
  async getAddresses(): Promise<Address[]> {
    const saved = await storageService.getItem<Address[]>(ADDRESS_STORAGE_KEY);
    if (!saved || saved.length === 0) {
      await storageService.setItem(ADDRESS_STORAGE_KEY, mockAddresses);
      return mockAddresses;
    }
    return saved;
  }

  async saveAddress(data: AddressFormData): Promise<Address> {
    const list = await this.getAddresses();
    const newId = `addr-${Date.now()}`;
    
    // If set as default or first address, unset others
    const shouldBeDefault = data.isDefault || list.length === 0;
    const updatedList = list.map((a) => (shouldBeDefault ? { ...a, isDefault: false } : a));

    const newAddress: Address = {
      ...data,
      id: newId,
      isDefault: shouldBeDefault,
    };

    updatedList.unshift(newAddress);
    await storageService.setItem(ADDRESS_STORAGE_KEY, updatedList);
    return newAddress;
  }

  async updateAddress(id: string, updates: Partial<AddressFormData>): Promise<Address | null> {
    const list = await this.getAddresses();
    const index = list.findIndex((a) => a.id === id);
    if (index === -1) return null;

    if (updates.isDefault) {
      list.forEach((a) => {
        a.isDefault = false;
      });
    }

    list[index] = {
      ...list[index],
      ...updates,
    };

    await storageService.setItem(ADDRESS_STORAGE_KEY, list);
    return list[index];
  }

  async deleteAddress(id: string): Promise<boolean> {
    const list = await this.getAddresses();
    const filtered = list.filter((a) => a.id !== id);
    if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
      filtered[0].isDefault = true;
    }
    await storageService.setItem(ADDRESS_STORAGE_KEY, filtered);
    return true;
  }

  async setDefault(id: string): Promise<Address[]> {
    const list = await this.getAddresses();
    const updated = list.map((a) => ({
      ...a,
      isDefault: a.id === id,
    }));
    await storageService.setItem(ADDRESS_STORAGE_KEY, updated);
    return updated;
  }

  validateIndianPincode(pincode: string): { isValid: boolean; message?: string } {
    const clean = pincode.trim();
    if (!/^[1-9][0-9]{5}$/.test(clean)) {
      return {
        isValid: false,
        message: 'Please enter a valid 6-digit Indian PIN code',
      };
    }
    return { isValid: true };
  }
}

export const addressService = new AddressService();
