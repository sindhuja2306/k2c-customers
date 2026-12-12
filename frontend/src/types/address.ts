export type AddressType = 'HOME' | 'WORK' | 'OTHER';

export interface Address {
  id: string;
  recipientName: string;
  mobileNumber: string;
  houseBuilding: string;
  streetLocality: string;
  villageTownCity: string;
  mandal?: string;
  district: string;
  state: string;
  pincode: string; // 6-digit Indian PIN code
  landmark?: string;
  type: AddressType;
  isDefault: boolean;
}

export type AddressFormData = Omit<Address, 'id'>;
