// Slides: nextjs/nextjs-example.md ("Next.js Example")
// Step 4, "Editing an Invoice": route "/dashboard/invoices/[id]/edit".
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
import { fetchCustomers, fetchInvoiceById } from '@/app/lib/data';
import { notFound } from 'next/navigation';
 
export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  console.log('invoice id = ' + params.id);
  const id = params.id;
  /**
   * call server twice in parallel and wait for call replies to arrive.
   * This approach is faster than calling the server one call after another.
   * We eliminate what is called a request waterfall, see also 
   * https://nextjs.org/learn/dashboard-app/fetching-data#what-are-request-waterfalls
   */
  const [invoice, customers] = await Promise.all([
    fetchInvoiceById(id),
    fetchCustomers(),
  ]);

  if (!invoice) {
    notFound();
  }

  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Invoices', href: '/dashboard/invoices' },
          {
            label: 'Edit Invoice',
            href: `/dashboard/invoices/${id}/edit`,
            active: true,
          },
        ]}
      />
      
      {/* Slides, Step 4: add the Form component from ui/invoices/edit-form.tsx and pass invoice and customers */}
    </main>
  );
}