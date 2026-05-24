export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}

function required(value: unknown, field: string, label: string): ValidationError | null {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return { field, message: `${label} est obligatoire` };
  }
  return null;
}

function email(value: string, field: string): ValidationError | null {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(value)) {
    return { field, message: 'Adresse email invalide' };
  }
  return null;
}

function minLength(value: string, min: number, field: string, label: string): ValidationError | null {
  if (value.trim().length < min) {
    return { field, message: `${label} doit contenir au moins ${min} caractères` };
  }
  return null;
}

function positiveNumber(value: unknown, field: string, label: string): ValidationError | null {
  const num = Number(value);
  if (isNaN(num) || num <= 0) {
    return { field, message: `${label} doit être un nombre positif` };
  }
  return null;
}

// ─── Validators ──────────────────────────────────────────────────────────────

export function validateOrder(data: {
  customerName?: string;
  phone?: string;
  address?: string;
  quantity?: number;
}): ValidationResult {
  const errors: ValidationError[] = [];

  const e1 = required(data.customerName, 'customerName', 'Le nom');
  if (e1) errors.push(e1);
  else {
    const e = minLength(data.customerName!, 3, 'customerName', 'Le nom');
    if (e) errors.push(e);
  }

  const e2 = required(data.phone, 'phone', 'Le numéro de téléphone');
  if (e2) errors.push(e2);

  const e3 = required(data.address, 'address', "L'adresse de livraison");
  if (e3) errors.push(e3);

  const e4 = positiveNumber(data.quantity, 'quantity', 'La quantité');
  if (e4) errors.push(e4);

  return { valid: errors.length === 0, errors };
}

export function validateContact(data: {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}): ValidationResult {
  const errors: ValidationError[] = [];

  const e1 = required(data.name, 'name', 'Le nom');
  if (e1) errors.push(e1);

  const e2 = required(data.email, 'email', "L'email");
  if (e2) errors.push(e2);
  else {
    const e = email(data.email!, 'email');
    if (e) errors.push(e);
  }

  const e3 = required(data.subject, 'subject', 'Le sujet');
  if (e3) errors.push(e3);

  const e4 = required(data.message, 'message', 'Le message');
  if (e4) errors.push(e4);
  else {
    const e = minLength(data.message!, 10, 'message', 'Le message');
    if (e) errors.push(e);
  }

  return { valid: errors.length === 0, errors };
}

export function validateProduct(data: {
  name?: string;
  description?: string;
  price?: number;
  category?: string;
  brand?: string;
}): ValidationResult {
  const errors: ValidationError[] = [];

  const e1 = required(data.name, 'name', 'Le nom du produit');
  if (e1) errors.push(e1);

  const e2 = required(data.description, 'description', 'La description');
  if (e2) errors.push(e2);

  const e3 = positiveNumber(data.price, 'price', 'Le prix');
  if (e3) errors.push(e3);

  const e4 = required(data.category, 'category', 'La catégorie');
  if (e4) errors.push(e4);

  const e5 = required(data.brand, 'brand', 'La marque');
  if (e5) errors.push(e5);

  return { valid: errors.length === 0, errors };
}

export function validateLogin(data: {
  email?: string;
  password?: string;
}): ValidationResult {
  const errors: ValidationError[] = [];

  const e1 = required(data.email, 'email', "L'email");
  if (e1) errors.push(e1);
  else {
    const e = email(data.email!, 'email');
    if (e) errors.push(e);
  }

  const e2 = required(data.password, 'password', 'Le mot de passe');
  if (e2) errors.push(e2);

  return { valid: errors.length === 0, errors };
}
