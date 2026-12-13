'use server';

// Slides: nextjs/nextjs-example.md ("Next.js Example")
// Step 1, "1. Architectural Overview": server side event handling; each action is called via a POST request.

import { z } from 'zod';
import { Invoice } from './definitions';
import { changeInvoice, fetchInvoiceById, removeInvoice, storeInvoice } from './data';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { signIn } from '@/auth';
import { AuthError } from 'next-auth';

// define invoice attributes for reading from form data and for validating values
const FormSchema = z.object({
  id: z.string(),
  customerId: z.string({
    invalid_type_error: 'Please select a customer.',
  }),
  amount: z.coerce
    .number()
    .gt(0, { message: 'Please enter an amount greater than $0.' }),
  status: z.enum(['pending', 'paid'], {
    invalid_type_error: 'Please select an invoice status.',
  }),
  date: z.string(),
});

const CreateInvoice = FormSchema.omit({ id: true, date: true });

export type State = {
  errors?: {
    customerId?: string[];
    amount?: string[];
    status?: string[];
  };
  message?: string | null;
  data?: FormData | null;
};
 
// Slides, Step 3, "Creating Invoices": zod validation, then storeInvoice() in data.ts
export async function createInvoice(prevState: State, formData: FormData) {
  const validatedFields = CreateInvoice.safeParse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });

  // If form validation fails, return errors early. Otherwise, continue.
  if (!validatedFields.success) {
    return {
      data: formData,
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Create Invoice.',
    };
  }

  const { customerId, amount, status } = validatedFields.data;
  const amountInCents = amount * 100;
  const date = new Date().toISOString().split('T')[0];
  const invoice: Invoice = {
    id: '',
    customer_id: customerId,
    amount: amountInCents,
    date: date,
    status: status
  };
  console.log(`invoice: ${JSON.stringify(invoice)}`);

  try {
    // await: otherwise errors are not caught here and the redirect below
    // may show the list before the backend has stored the invoice
    await storeInvoice(invoice);
  } catch (error) {
    return {
      message: 'Error: Failed to Create Invoice.',
    };
  }
  revalidatePath('/dashboard/invoices');
  redirect('/dashboard/invoices');
}

// Use Zod to update the expected types
const UpdateInvoice = FormSchema.omit({ id: true, date: true });

// Slides, Step 4, "Editing an Invoice": zod validation, then changeInvoice() in data.ts
export async function updateInvoice(
  id: string,
  prevState: State,
  formData: FormData,
) {
  const validatedFields = UpdateInvoice.safeParse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
 
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Update Invoice.',
      data: formData
    };
  }
 
  const { customerId, amount, status } = validatedFields.data;
 
  const oldInvoice = await fetchInvoiceById(id);
  const amountInCents = amount * 100;
 
  const invoice: Invoice = {
    id: id,
    customer_id: customerId,
    amount: amountInCents,
    date: oldInvoice!.date,
    status: status
  };
  console.log(`updated invoice: ${JSON.stringify(invoice)}`);

  try {
    await changeInvoice(invoice);
  } catch (err) {
    return {
      message: 'Error: Failed to Update Invoice.',
    }
  }
  revalidatePath('/dashboard/invoices');
  redirect('/dashboard/invoices');
}

export async function deleteInvoice(id: string) {
  // Slides, Step 5, "Deleting an Invoice": delete the invoice on the REST server
  // and go back to the invoices page
  
}

// Slides, Step 6: LoginForm calls authenticate(), which calls signIn() from auth.ts
export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }
}