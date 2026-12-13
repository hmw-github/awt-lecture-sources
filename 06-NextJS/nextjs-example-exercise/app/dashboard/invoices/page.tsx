// Slides: nextjs/nextjs-example.md ("Next.js Example")
// Step 2, "Displaying the invoice table": Page component of route "/dashboard/invoices".
import Pagination from '@/app/ui/invoices/pagination';
import Search from '@/app/ui/search';
import Table from '@/app/ui/invoices/table';
import { CreateInvoice } from '@/app/ui/invoices/buttons';

import { InvoicesTableSkeleton } from '@/app/ui/skeletons';
import { Suspense } from 'react';
import { fetchInvoicesPages } from '@/app/lib/data';
 
export default async function Page(
  props: {
    searchParams?: Promise<{
      query?: string;
      page?: string;
    }>;
  }
) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = await fetchInvoicesPages(query);
  console.log(`totalPages: ${totalPages}`);

  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`text-2xl`}>Invoices</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
        {/* Slides, Step 2: "First Todo: Search Field and Create Button" */}
        {/* TODO: Place search text and button for creating invoice here */}
        
      </div>
      {/* Slides, Step 2: "Second Todo: Invoice Table" */}
      { /* TODO: place Table surrounded by Suspense here */  
      }
      
      {/* Slides, Step 2: "Third Todo: Pagination for Invoice Table" */}
      {/* TODO: paginator goes here */}
      
    </div>
  );
}