# Todos for the Next.js example exercise

The places in this project that you have to complete. The steps follow the slides in the script.
("Next.js Example"). 

## Step 1: Start server and NextJS client

- Start ACME server from `03-rest/acme-server-solution`: execute `npm start`
- The server should be available and listen to port 8080
- Start client: execute `pnpm install && pnpm run dev`
- Open http://localhost:3000 in a browser

## Step 2: Displaying the invoice table

File: `app/dashboard/invoices/page.tsx` (all imports are already there)

- [ ] **First todo: search field and create button.** Below `{/* TODO: Place search text ... */}`, add
      the `Search` component (with a placeholder such as `"Search invoices..."`) and the `CreateInvoice` button.
- [ ] **Second todo: invoice table.** Below `{ /* TODO: place Table surrounded by Suspense here */ }`, render
      `<Table query={query} currentPage={currentPage} />` inside a `<Suspense>` with
      `InvoicesTableSkeleton` as fallback. Give the `Suspense` the key `query + currentPage`, so the
      skeleton is shown again whenever the search or the page changes.
- [ ] **Third todo: pagination.** Below `{/* TODO: paginator goes here */}`, add
      `<Pagination totalPages={totalPages} />`, centred in a `<div>`.

## Step 3: Creating invoices

File: `app/dashboard/invoices/create/page.tsx`

- [ ] Import the default export `Form` from `@/app/ui/invoices/create-form`.
- [ ] Below the `Breadcrumbs`, render `<Form customers={customers} />`.

## Step 4: Editing an invoice

File: `app/dashboard/invoices/[id]/edit/page.tsx`

- [ ] Import the default export `Form` from `@/app/ui/invoices/edit-form`.
- [ ] Below the `Breadcrumbs`, render `<Form invoice={invoice} customers={customers} />`.

## Step 5: Deleting an invoice

File: `app/lib/actions.tsx`, function `deleteInvoice(id)`

- [ ] Delete the invoice on the REST server with `removeInvoice(id)` from `data.ts` (inside `try`/`catch`;
      log the error and return if it fails).
- [ ] Call `revalidatePath('/dashboard/invoices')`, so the invoices page shows the updated list.

## Exercise 2: Optimized user experience for the dashboard

File: `app/dashboard/(overview)/page.tsx` (`Suspense` and the skeletons are already imported)

- [ ] Wrap `<CardWrapper />` in `<Suspense fallback={<CardsSkeleton />}>`.
- [ ] Wrap `<RevenueChart />` in `<Suspense fallback={<RevenueChartSkeleton />}>`.
- [ ] Wrap `<LatestInvoices />` in `<Suspense fallback={<LatestInvoicesSkeleton />}>`.

## Optional: Customer management

File: `app/dashboard/customers/page.tsx`

- [ ] The page only shows "Customers page". Implementing it is the separate exercise
      "Exercise 2: Customer Management for ACME App" in the slides `nextjs/exercises.md`; the solution
      project does not include it either.
