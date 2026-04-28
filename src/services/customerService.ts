import type { Customer } from '../types/customer';

// Mock service - replace with actual API calls
const STORAGE_KEY = 'oficina_customers';

export async function getCustomers(): Promise<Customer[]> {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return [];
}

export async function getCustomerById(id: string): Promise<Customer | null> {
  const customers = await getCustomers();
  return customers.find(c => c.pf?.cpf === id || c.pj?.cnpj === id) || null;
}

export async function createCustomer(customer: Customer): Promise<Customer> {
  const customers = await getCustomers();
  customers.push(customer);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  return customer;
}

export async function updateCustomer(id: string, customer: Partial<Customer>): Promise<Customer> {
  const customers = await getCustomers();
  const index = customers.findIndex(c => c.pf?.cpf === id || c.pj?.cnpj === id);
  if (index === -1) {
    throw new Error('Customer not found');
  }
  customers[index] = { ...customers[index], ...customer };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  return customers[index];
}

export async function deleteCustomer(id: string): Promise<void> {
  const customers = await getCustomers();
  const filtered = customers.filter(c => c.pf?.cpf !== id && c.pj?.cnpj !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}
