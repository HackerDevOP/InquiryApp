
export const extractUserFromStorage = (token:string): User | null => {
    const userData = sessionStorage.getItem(token);
    return userData ? JSON.parse(userData) : null;
  };

  
  export interface User {
    userId: number;
    fullName: string;
    email: string;
    role: string;
    isActive: boolean;
    inquiriesList:[];
  }