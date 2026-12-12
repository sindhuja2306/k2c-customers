import { Address } from '../types/address';

export const mockAddresses: Address[] = [
  {
    id: 'addr-01',
    recipientName: 'Vamshi Krishna',
    mobileNumber: '9876543210',
    houseBuilding: 'Flat 402, Green Meadows Apts',
    streetLocality: 'Road No. 12, Banjara Hills',
    villageTownCity: 'Hyderabad',
    district: 'Hyderabad',
    state: 'Telangana',
    pincode: '500034',
    landmark: 'Near City Center Mall',
    type: 'HOME',
    isDefault: true,
  },
  {
    id: 'addr-02',
    recipientName: 'Vamshi Krishna',
    mobileNumber: '9876543210',
    houseBuilding: 'Tower B, 6th Floor, Cyber Gateway',
    streetLocality: 'Hitec City, Madhapur',
    villageTownCity: 'Hyderabad',
    district: 'Hyderabad',
    state: 'Telangana',
    pincode: '500081',
    landmark: 'Opposite Cyber Towers',
    type: 'WORK',
    isDefault: false,
  },
];
