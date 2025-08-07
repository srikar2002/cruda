export interface User {
  _id?: string; // MongoDB document ID
  name: string;
  email: string;
  age?: number;
} 