import { Injectable } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Injectable()
export class CustomersService {
  private readonly customers = [
    {
      id: 'cust_001',
      fullName: 'Ahmed Al-Sayed',
      email: 'ahmed@example.com',
      phone: '+966500000001',
      tier: 'Gold',
      status: 'active',
      points: 1240,
      totalSpend: 5020,
      visitCount: 18,
    },
    {
      id: 'cust_002',
      fullName: 'Sara Hassan',
      email: 'sara@example.com',
      phone: '+966500000002',
      tier: 'Platinum',
      status: 'active',
      points: 4200,
      totalSpend: 9800,
      visitCount: 31,
    },
  ];

  findAll() {
    return this.customers;
  }

  findOne(id: string) {
    return this.customers.find((customer) => customer.id === id) ?? null;
  }

  create(dto: CreateCustomerDto) {
    const newCustomer = {
      id: `cust_${Date.now()}`,
      fullName: dto.fullName,
      email: dto.email,
      phone: dto.phone ?? '',
      country: dto.country ?? '',
      city: dto.city ?? '',
      gender: dto.gender ?? '',
      dateOfBirth: dto.dateOfBirth ?? '',
      tier: 'Free',
      status: 'active',
      points: 0,
      totalSpend: 0,
      visitCount: 0,
    };

    this.customers.push(newCustomer);
    return newCustomer;
  }

  update(id: string, dto: UpdateCustomerDto) {
    const index = this.customers.findIndex((customer) => customer.id === id);
    if (index === -1) {
      return null;
    }

    this.customers[index] = { ...this.customers[index], ...dto };
    return this.customers[index];
  }

  remove(id: string) {
    const index = this.customers.findIndex((customer) => customer.id === id);
    if (index === -1) {
      return null;
    }

    const removed = this.customers.splice(index, 1);
    return removed[0];
  }
}
