export interface UserDto {
  id: {
    entityType: 'USER';
    id: string;
  };
  createdTime: number;
  additionalInfo: {
    userCredentialsEnabled: boolean;
    failedLoginAttempts: number;
    lastLoginTs: number;
    lang: string;
  };
  tenantId: {
    entityType: 'TENANT';
    id: string;
  };
  customerId: {
    entityType: 'CUSTOMER';
    id: string;
  };
  email: string;
  authority: string;
  firstName: string | null;
  lastName: string | null;
  name: string;
  ownerId: {
    entityType: 'TENANT';
    id: string;
  };
}
