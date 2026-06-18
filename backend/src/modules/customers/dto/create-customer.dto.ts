export class CreateCustomerDto {
  fullName!: string;
  email!: string;
  phone?: string;
  country?: string;
  city?: string;
  gender?: string;
  dateOfBirth?: string;
}