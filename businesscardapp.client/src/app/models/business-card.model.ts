export interface BusinessCardReadDto {
  id: string;
  name: string;
  gender: 'Male' | 'Female' | string;
  dateOfBirth?: string;
  email?: string;
  phone?: string;
  photoBase64?: string | null;
  address?: string;
}

export interface BusinessCardCreateDto {
  name: string;
  gender: 'Male' | 'Female' | string;
  dateOfBirth?: string;
  email?: string;
  phone?: string;
  photoBase64?: string | null;
  address?: string;
}
