type Field = {
  label: string;
  placeholder: string;
  validation?: {
    required: string;
    invalid: string;
  };

};

export type Translations = {
  hero: {
    title?: string; 
    menu?: string;
    about?: string;
    contact?: string;
    login?: string;
    signup?: string;
    logout?: string;
    cart?:string;
    profile?: string;
    admin?: string;
  };
  experience: {
    title: string;
    description: string;
  };
  buttons: {
    orderNow: string;
    moreInfo: string;
  };
  bestSeller: {
    title: string;
    subtitle: string;
    description: string;
    noProducts: string;
    adjustSearch: string;
    viewAllMenu: string;
  };
  ourHistory: {
    title: string;
    description: string;
  };
  artOfTaco: {
    title: string;
    description: string;
    details: string;
  };
  award: {
    title: string;
  };
  ourValues: {
    title: string;
    description: string;
    values: {
      passion: string;
      quality: string;
      community: string;
    };
  };
  ourTeam: {
    title: string;
    description: string;
    teamMembers: {
      name: string;
      role: string;
      experience?: string;
      expertise?: string;
    }[];
  };
  footer: {
    brand: string;
    slogan: string;
    location: string;
    contact: string;
    links: {
      home: string;
      menu: string;
      about: string;
      contact: string;
    };
    copyright: string;
    legal: string;
  };
  about: {
    heroTitle: string;
    heroSubtitle: string;
    storyTitle: string;
    storyParagraph1: string;
    storyParagraph2: string;
    award: string;
    valuesTitle: string;
    valuesSubtitle: string;
    passionTitle: string;
    passionText: string;
    qualityTitle: string;
    qualityText: string;
    communityTitle: string;
    communityText: string;
    teamTitle: string;
    teamSubtitle: string;
    chefName: string;
    chefRole: string;
    team: {
      name: string;
      role: string;
      description: string;
    }[];
  };
  contact: {
    title: string;
    intro: string;
    contactInfoTitle: string;
    address: string;
    phone: string;
    email: string;
    openingHoursTitle: string;
    openingHours: {
      mondayThursday: string;
      fridaySaturday: string;
      sunday: string;
    };
    findUsTitle: string;
    findUs: string;
    faqTitle: string;
    faqDescription: string;
    faq: {
      question: string;
      answer: string;
    }[];
    callToActionTitle: string;
    callToActionText: string;
    buttons: {
      orderNow: string;
      learnMore: string;
    };
    form: {
      title: string;
      description: string;
      labels: {
        firstname: string;
        lastName: string;
        phone: string;
        email: string;
        subject: string;
        message: string;
      };
      placeholders: {
        fullName: string;
        phone: string;
        email: string;
        subject: string;
      };
      button: string;
    };
  };
  auth: {
    login: {
      title: string;
      name: Field;
      email: Field;
      password: Field;
      submit: string;
      authPrompt: {
      message: string;
      signUpLinkText: string;
      };
    };
    register: {
      title: string;
      name: Field;
      email: Field;
      password: Field;
      confirmPassword: Field;
      submit: string;
      authPrompt: {
        message: string;
        loginLinkText: string;
      };
    };
  };
  validation: {
    nameRequired: string;
    validEmail: string;
    passwordMinLength: string;
    passwordMaxLength: string;
    confirmPasswordRequired: string;
    passwordMismatch: string;
  };
  menuItem: {
    addToCart: string;
  };
  messages: {
    userNotFound: string;
    incorrectPassword: string;
    loginSuccessful: string;
    unexpectedError: string;
    userAlreadyExists: string;
    accountCreated: string;
    updateProfileSuccess: string;
    categoryAdded: string;
    updateCategorySuccess: string;
    deleteCategorySuccess: string;
    productAdded: string;
    updateProductSuccess: string;
    deleteProductSuccess: string;
    updateUserSuccess: string;
    deleteUserSuccess: string;
    updateOrderSuccess:string,
    deleteOrderSuccess: string;

  };
  cart: {
    title: string;
    noItemsInCart: string;
  };
  profile: {
    title: string;
    form: {
      name: Field;
      email: Field;
      phone: Field;
      address: Field;
      postalCode: Field;
      city: Field;
      country: Field;
    };
  };
  admin: {
    tabs: {
      profile: string;
      categories: string;
      menuItems: string;
      users: string;
      orders: string;
    };
    categories: {
      form: {
        editName: string;
        name: Field;
      };
    };
    menuItems: {
      addItemSize: string;
      createNewMenuItem: string;
      addExtraItem: string;
      menuOption: {
        name: string;
        extraPrice: string;
      };
      form: {
        name: Field;
        description: Field;
        basePrice: Field;
        category: {
          validation: {
            required: string;
          };
        };
        image: {
          validation: {
            required: string;
          };
        };
      };
    };
  };
  sizes: string;
  extrasIngredients: string;
  delete: string;
  cancel: string;
  create: string;
  save: string;
  category: string;
  copyRight: string;
  noProductsFound: string;
};
