export type LanguageCode = 'en' | 'te';

export const strings = {
  en: {
    // Brand
    brandName: 'K2C',
    brandTagline: 'Connecting Farmers to Customers',
    companyFullName: 'K2C Agro Tech India Pvt. Ltd.',
    
    // Onboarding
    onboarding: {
      slide1Title: 'Freshness, from the source.',
      slide1Desc: 'Naturally ripened mangoes and garden-fresh produce directly from dedicated growers to your dining table.',
      slide2Title: 'Closer to the farmers who grow it.',
      slide2Desc: 'Eliminate middlemen. Empower rural farmers with fair remuneration while you receive unadulterated harvest.',
      slide3Title: "Know what you're bringing home.",
      slide3Desc: 'Scan package QR codes for verified origin, farmer profiles, harvesting dates, and complete transparency.',
      skip: 'Skip',
      next: 'Next',
      getStarted: 'Explore Harvest',
    },

    // Navigation
    tabs: {
      home: 'Home',
      explore: 'Explore',
      cart: 'Cart',
      orders: 'Orders',
      profile: 'Profile',
    },

    // Home
    home: {
      deliverTo: 'Delivering to',
      searchPlaceholder: 'Search mangoes, fruits, fresh produce...',
      heroTitle: 'A little sunshine, delivered.',
      heroSubtitle: 'Fresh mangoes and farm produce, brought closer to you.',
      heroCta: 'Explore mangoes →',
      mangoFestTitle: 'Mango Season Feature',
      mangoFestSubtitle: 'Naturally matured, GI-tagged varieties direct from orchards',
      categoriesTitle: 'Shop by Category',
      popularVarietiesTitle: 'Popular Mango Varieties',
      freshFromFarmTitle: 'Fresh from the Farm',
      featuredTitle: 'Featured Harvest',
      newArrivalsTitle: 'New Harvest Arrivals',
      farmToHomeTitle: 'Direct Farm-to-Home',
      traceabilityTitle: '100% Traceable Harvest',
      traceabilityDesc: 'Every box carries an authentic QR code revealing the orchard origin, farmer details, and harvest date.',
      traceabilityCta: 'Scan Produce QR',
      storyTitle: 'From the people who grow it, to the people who enjoy it.',
      storyDesc: 'K2C is bringing farmers, fresh produce and customers closer through a more connected agricultural journey.',
      viewAll: 'View All',
    },

    // Explore / Category
    explore: {
      title: 'Explore Catalogue',
      allCategories: 'All Produce',
      filters: 'Filters',
      sortBy: 'Sort By',
      sortPriceLowHigh: 'Price: Low to High',
      sortPriceHighLow: 'Price: High to Low',
      sortNewest: 'Newest Arrivals',
      sortPopular: 'Most Popular',
      priceRange: 'Price Range',
      inStockOnly: 'In Stock Only',
      applyFilters: 'Apply Filters',
      clearFilters: 'Clear All',
      noProductsFound: 'No produce found matching your criteria.',
      outOfStock: 'Out of Stock',
      quickAdd: 'Add',
    },

    // Search
    search: {
      title: 'Search Produce',
      placeholder: 'Search Banginapalli, Alphonso, organic fruits...',
      recentSearches: 'Recent Searches',
      popularSearches: 'Popular Searches',
      clearRecent: 'Clear',
      resultsCount: 'results found',
      emptyTitle: "We couldn't find that.",
      emptyDesc: 'Try searching another product, fruit type, or mango variety.',
    },

    // Product Details
    product: {
      addToCart: 'Add to Basket',
      buyNow: 'Buy Now',
      inStock: 'In Stock & Fresh',
      outOfStock: 'Currently Harvested Out',
      selectPack: 'Select Pack / Quantity',
      originDetails: 'Know its journey',
      farmerName: 'Farmer',
      farmLocation: 'Orchard / Location',
      harvestDate: 'Harvest Date',
      batchNumber: 'Batch ID',
      verificationStatus: 'Verified by K2C',
      storageTip: 'Storage & Ripening Guide',
      deliveryEstimate: 'Standard Delivery',
      returnPolicy: 'Quality Guarantee & Replacement',
      addedToCart: 'Added to basket',
    },

    // QR Verification
    qr: {
      title: 'Produce Traceability',
      subtitle: 'Scan K2C QR code on produce packaging to inspect farm origin.',
      cameraPermissionNeeded: 'Camera permission is required to scan farm QR codes.',
      grantPermission: 'Grant Camera Access',
      manualCodeTitle: 'Or enter verification code manually',
      manualCodePlaceholder: 'e.g. K2C-BGP-2026-01',
      verifyBtn: 'Verify Code',
      verifiedTitle: 'Authentic K2C Farm Produce',
      verifiedSubtitle: 'Origin and harvest details verified from our farmer network.',
      invalidTitle: "We couldn't verify this code.",
      invalidDesc: 'Please check the QR code or contact K2C support if you suspect an error.',
      scanAnother: 'Scan Another Code',
    },

    // Cart
    cart: {
      title: 'Fresh Basket',
      emptyTitle: 'Your basket is waiting for something fresh.',
      emptyDesc: 'Discover sweet seasonal mangoes and orchard-fresh fruits directly from our farmers.',
      exploreCta: 'Explore the harvest',
      billSummary: 'Bill Summary',
      itemTotal: 'Item Total',
      deliveryFee: 'Delivery Fee',
      freeDelivery: 'FREE',
      freeDeliveryNotice: 'Add ₹{amount} more for FREE delivery!',
      totalPayable: 'Total Payable',
      proceedToCheckout: 'Proceed to Checkout',
      removeItem: 'Remove',
    },

    // Auth
    auth: {
      loginTitle: 'Welcome to K2C',
      loginSubtitle: 'Enter your phone number to browse, track, and order fresh farm produce.',
      phonePlaceholder: '10-digit mobile number',
      sendOtp: 'Get Verification Code',
      otpTitle: 'Verify Mobile Number',
      otpSubtitle: 'Enter the 4-digit OTP sent to +91 {phone}',
      verifyOtp: 'Verify & Continue',
      resendOtp: 'Resend OTP',
      resendIn: 'Resend OTP in {sec}s',
      namePlaceholder: 'Full Name',
      emailPlaceholder: 'Email Address (Optional)',
      completeProfile: 'Complete Profile',
      logout: 'Log Out',
      logoutConfirm: 'Are you sure you want to log out of your K2C account?',
    },

    // Addresses
    address: {
      title: 'Delivery Addresses',
      addNew: 'Add New Address',
      edit: 'Edit Address',
      delete: 'Delete',
      defaultTag: 'DEFAULT',
      recipientName: 'Recipient Full Name',
      mobileNumber: 'Contact Phone Number',
      houseBuilding: 'Flat / House No. / Building Name',
      streetLocality: 'Street / Road / Colony',
      villageTownCity: 'City / Town / Village',
      district: 'District',
      state: 'State',
      pincode: '6-digit PIN Code',
      landmark: 'Landmark (Optional)',
      typeHome: 'Home',
      typeWork: 'Work',
      typeOther: 'Other',
      saveAddress: 'Save Address',
      selectAddress: 'Deliver to this Address',
      noAddresses: 'No saved addresses found. Add an address for delivery.',
    },

    // Checkout
    checkout: {
      title: 'Checkout',
      deliveryAddress: 'Delivery Address',
      changeAddress: 'Change',
      orderSummary: 'Order Summary',
      paymentMethod: 'Select Payment Method',
      upi: 'UPI (GPay / PhonePe / Paytm / BHIM)',
      card: 'Credit / Debit Card',
      netBanking: 'Net Banking',
      cod: 'Cash on Delivery',
      placeOrder: 'Place Order • ₹{amount}',
      securePaymentNote: 'Simulated checkout for development/demonstration.',
    },

    // Order Confirmation
    confirmation: {
      title: 'Order Placed Successfully!',
      subtitle: 'Thank you! Your order has been placed with our farmer network.',
      orderNumber: 'Order Number',
      estimatedDelivery: 'Expected Delivery',
      trackOrder: 'Track Order',
      continueShopping: 'Continue Shopping',
    },

    // Orders
    orders: {
      title: 'My Orders',
      tabs: {
        all: 'All',
        active: 'Active',
        delivered: 'Delivered',
        cancelled: 'Cancelled',
      },
      emptyTitle: 'Your first K2C order is waiting.',
      emptyDesc: 'When you place an order for fresh mangoes or farm produce, you can track it here in real-time.',
      startShopping: 'Start Shopping',
      viewDetails: 'Order Details',
      statusPlaced: 'Order Placed',
      statusConfirmed: 'Confirmed',
      statusPacked: 'Packed at Farm',
      statusShipped: 'In Transit',
      statusOutForDelivery: 'Out for Delivery',
      statusDelivered: 'Delivered',
      statusCancelled: 'Cancelled',
    },

    // Order Details & Tracking
    orderDetails: {
      title: 'Order Tracking',
      timelineTitle: 'Delivery Journey',
      itemsTitle: 'Harvest Items',
      paymentInfo: 'Payment & Billing',
      cancelOrder: 'Cancel Order',
      cancelConfirm: 'Are you sure you want to cancel this order?',
      needHelp: 'Need help with this order?',
      contactSupport: 'Contact Support',
    },

    // Profile
    profile: {
      title: 'My Account',
      guestUser: 'Guest Customer',
      loginPrompt: 'Log in to track orders and save addresses',
      sectionAccount: 'My Account',
      editProfile: 'Personal Details',
      addresses: 'Saved Addresses',
      orders: 'Order History',
      sectionSupport: 'Customer Support',
      helpFaq: 'FAQs & Help Center',
      contactUs: 'Contact Support',
      reportIssue: 'Report an Issue',
      sectionInfo: 'About & Policies',
      aboutK2c: 'About K2C Agro Tech',
      privacyPolicy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      cancellationPolicy: 'Refund & Cancellation Policy',
      sectionSettings: 'Settings & Security',
      notifications: 'Notifications',
      logout: 'Sign Out',
      deleteAccount: 'Request Account Deletion',
    },

    // Notifications
    notifications: {
      title: 'Notifications',
      emptyTitle: 'No notifications yet',
      emptyDesc: "We'll notify you when your orders are dispatched or when fresh harvest arrivals land.",
      markAllRead: 'Mark all as read',
    },

    // Support
    support: {
      title: 'Help & Support',
      faqTitle: 'Frequently Asked Questions',
      raiseTicketTitle: 'Raise a Support Request',
      category: 'Issue Category',
      selectCategory: 'Select Category',
      relatedOrder: 'Related Order (Optional)',
      descriptionPlaceholder: 'Please describe your query or problem in detail...',
      submitTicket: 'Submit Request',
      ticketSuccessTitle: 'Request Submitted',
      ticketSuccessDesc: 'Your support ticket #{id} has been registered. Our customer care team will contact you shortly.',
      callUs: 'Call Helpline',
      emailUs: 'Email Support',
    },

    // Common States
    common: {
      loading: 'Harvesting data...',
      errorTitle: 'Looks like we lost connection.',
      errorDesc: 'Unable to reach the farm network right now. Please check your network and try again.',
      retry: 'Try Again',
      save: 'Save',
      cancel: 'Cancel',
      confirm: 'Confirm',
      close: 'Close',
      items: 'items',
      item: 'item',
    },
  },
  
  // Future Telugu Support skeleton
  te: {
    brandName: 'K2C',
    brandTagline: 'రైతులను వినియోగదారులతో అనుసంధానిస్తోంది',
    companyFullName: 'కే2సీ ఆగ్రో టెక్ ఇండియా ప్రైవేట్ లిమిటెడ్',
  },
};

// Current active language getter
export const useStrings = () => strings.en;
