import {
  fetchPublishedCustomer,
  fetchPublishedCustomers,
} from '@/services/customer/customerService';
import { customerLogoSrc, customerProductName } from '@/utils/customers';

const CUSTOMER = {
  slug: 'steedgo',
  name: 'SteedGo',
  industry: 'Mobility & vehicle rental',
  productSlug: 'mobility-management-platform',
  outcome: 'Bookings, fleet and hub ops on one platform.',
  summary: 'SteedGo moved bookings and fleet tracking onto one platform.',
  challenge: ['Bookings were tracked in spreadsheets.'],
  delivered: ['Online booking and payments'],
  results: [{ title: 'One source of truth', description: 'Everyone sees the same.', icon: 'eye' }],
  logoVersion: '1764000000000',
};

const fetchMock = vi.fn();
beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});
afterAll(() => {
  vi.unstubAllGlobals();
});

const reply = (status: number, body: unknown) =>
  fetchMock.mockResolvedValueOnce(
    new Response(JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json' },
    })
  );
const replyItems = (items: unknown[]) =>
  reply(200, { success: true, message: 'ok', data: { items } });

describe('fetchPublishedCustomers', () => {
  it('reads the published customers and asks Next.js to refresh them every 60 seconds', async () => {
    replyItems([CUSTOMER]);
    expect(await fetchPublishedCustomers()).toEqual([CUSTOMER]);
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe('http://localhost:5000/api/v1/customers/list_published_customers');
    expect(init).toMatchObject({ next: { revalidate: 60 } });
  });

  it('shows a neutral icon for a result icon this website does not know', async () => {
    replyItems([{ ...CUSTOMER, results: [{ ...CUSTOMER.results[0], icon: 'rocket-ship' }] }]);
    const [customer] = await fetchPublishedCustomers();
    expect(customer?.results[0]?.icon).toBe('circleCheck');
  });

  it.each([
    ['a server error', () => reply(500, { success: false, message: 'boom' })],
    ['an unexpected shape', () => replyItems([{ name: 'x' }])],
    ['no connection', () => fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'))],
  ])('returns an empty list on %s (the page then shows its message)', async (_label, arrange) => {
    arrange();
    expect(await fetchPublishedCustomers()).toEqual([]);
  });

  it('finds one customer by slug', async () => {
    replyItems([CUSTOMER]);
    expect(await fetchPublishedCustomer('steedgo')).toEqual(CUSTOMER);
    replyItems([CUSTOMER]);
    expect(await fetchPublishedCustomer('nobody')).toBeUndefined();
  });
});

describe('customer helpers', () => {
  it('builds the logo URL on this website, with its version', () => {
    expect(customerLogoSrc(CUSTOMER)).toBe('/customer-logos/steedgo?v=1764000000000');
    expect(customerLogoSrc({ ...CUSTOMER, logoVersion: null })).toBeNull();
  });

  it('names the product, or falls back to its slug', () => {
    expect(customerProductName(CUSTOMER)).toBe('Mobility Management Platform');
    expect(customerProductName({ productSlug: 'retired-product' })).toBe('retired-product');
  });
});
