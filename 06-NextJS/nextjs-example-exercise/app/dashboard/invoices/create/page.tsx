// Slides: nextjs/nextjs-example.md ("Next.js Example")
// Step 3, "Creating Invoices": route "/dashboard/invoices/create".
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
import { fetchCustomers } from '@/app/lib/data';
 
export default async function Page() {
  const customers = await fetchCustomers();
 
  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Invoices', href: '/dashboard/invoices' },
          {
            label: 'Create Invoice',
            href: '/dashboard/invoices/create',
            active: true,
          },
        ]}
      />
      
      {/* Slides, Step 3: add the Form component from ui/invoices/create-form.tsx and pass the customers */}
    </main>
  );
}