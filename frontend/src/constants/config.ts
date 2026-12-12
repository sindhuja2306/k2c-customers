export const APP_CONFIG = {
  appName: 'K2C Customer',
  companyName: 'K2C Agro Tech India Pvt. Ltd.',
  tagline: 'Connecting Farmers to Customers',
  version: '1.0.0',
  
  // API Configuration
  // Points to shared K2C FastAPI backend
  apiBaseUrl: process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:8000/api/v1',
  apiTimeoutMs: 12000,
  
  // Mock vs API Mode Toggle
  // In development, if backend is offline or for demonstration, mocks provide a full realistic experience
  useMockMode: true,
  
  // E-commerce defaults
  currencySymbol: '₹',
  freeDeliveryThreshold: 499,
  defaultDeliveryFee: 40,
  estimatedDeliveryDays: '1-2 Days',
  gstPercentage: 0, // Fresh agricultural produce is largely GST exempt in India

  // Support Contacts
  supportPhone: '+91 94940 55667',
  supportEmail: 'support@k2cagrotech.com',
  workingHours: '8:00 AM - 8:00 PM, All Days',
  
  // Default delivery city/pincode
  defaultCity: 'Hyderabad',
  defaultPincode: '500081',
};
