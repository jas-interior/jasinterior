export function generateBillSlug(customerName?: string, invoiceNumber?: string, id?: string): string {
  const cleanCustomer = (customerName || 'customer')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
    
  const cleanNum = (invoiceNumber || id || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return `jas-interior-bill-to-${cleanCustomer}-${cleanNum}`;
}

export function generateBillTitle(customerName?: string, invoiceNumber?: string): string {
  const cleanCustomer = (customerName || 'Customer')
    .trim()
    .replace(/\s+/g, ' ');
  const cleanNum = (invoiceNumber || '').trim();
  return `jas interior bill to ${cleanCustomer}${cleanNum ? ` - ${cleanNum}` : ''}`;
}
