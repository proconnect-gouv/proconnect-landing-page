type userType = {
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  siret: string | null;
  isIdentityProviderPCI: boolean | null;
};

type pageContextType = {
  user: userType | undefined;
  path: string;
};

export type { userType, pageContextType };
