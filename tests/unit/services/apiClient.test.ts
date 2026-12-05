import { FORM_MESSAGES } from '@/constants/formConstants';
import { httpClient } from '@/services/api/apiClient';
import { contactEnquiryService } from '@/services/contactEnquiry/contactEnquiryService';
import { demoRequestService } from '@/services/demoRequest/demoRequestService';
import type { ContactEnquiryPayload, DemoRequestPayload } from '@/types/forms';

const fetchMock = vi.fn<typeof fetch>();
const originalAdapter = httpClient.defaults.adapter;
const originalEnv = httpClient.defaults.env;

const respond = (status: number, body: unknown) =>
  fetchMock.mockResolvedValueOnce(
    new Response(JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json' },
    })
  );

const lastRequest = () => fetchMock.mock.calls[0]![0] as Request;

const demoPayload = { fullName: 'Ravi' } as DemoRequestPayload;
const contactPayload = { fullName: 'Ravi' } as ContactEnquiryPayload;

beforeEach(() => {
  fetchMock.mockReset();
  httpClient.defaults.adapter = 'fetch';
  httpClient.defaults.env = { ...originalEnv, fetch: (...args) => fetchMock(...args) };
});

afterEach(() => {
  httpClient.defaults.adapter = originalAdapter;
  httpClient.defaults.env = originalEnv;
  vi.useRealTimers();
});

describe('demoRequestService.create', () => {
  it('POSTs JSON to the demo endpoint and returns the submission', async () => {
    respond(201, {
      success: true,
      message: 'Created',
      data: { id: 7, referenceNo: 'LW-DR-1', createdAt: '2026-12-01T00:00:00Z' },
    });
    await expect(demoRequestService.create(demoPayload)).resolves.toEqual({
      id: '7',
      referenceNo: 'LW-DR-1',
      createdAt: '2026-12-01T00:00:00Z',
      duplicate: false,
    });
    const request = lastRequest();
    expect(request.url).toBe('http://localhost:5000/api/v1/demo-requests');
    expect(request.method).toBe('POST');
    expect(await request.text()).toBe(JSON.stringify(demoPayload));
    expect(request.headers.get('Content-Type')).toBe('application/json');
    expect(request.headers.get('Accept')).toBe('application/json');
  });

  it('maps known server field errors and drops unknown fields', async () => {
    respond(400, {
      success: false,
      message: 'Validation failed',
      errors: [
        { field: 'workEmail', message: 'Already used.' },
        { field: 'workEmail', message: 'Second message ignored.' },
        { field: 'sourcePage', message: 'Not a form field.' },
      ],
    });
    await expect(demoRequestService.create(demoPayload)).rejects.toEqual({
      kind: 'validation',
      status: 400,
      message: FORM_MESSAGES.UNKNOWN_ERROR,
      fieldErrors: { workEmail: 'Already used.' },
    });
  });

  it('treats a 2xx response without a reference number as an error', async () => {
    respond(201, { success: true, data: {} });
    await expect(demoRequestService.create(demoPayload)).rejects.toMatchObject({ kind: 'unknown' });
  });
});

describe('contactEnquiryService.create', () => {
  it.each([
    [429, 'rateLimited', FORM_MESSAGES.RATE_LIMITED],
    [500, 'server', FORM_MESSAGES.SERVER_ERROR],
    [503, 'server', FORM_MESSAGES.SERVER_ERROR],
  ])('maps HTTP %s to %s', async (status, kind, message) => {
    respond(status, { success: false, message: 'x' });
    await expect(contactEnquiryService.create(contactPayload)).rejects.toMatchObject({
      kind,
      status,
      message,
    });
  });

  it('uses the server message for other client errors without field errors', async () => {
    respond(409, { success: false, message: 'Duplicate enquiry.' });
    await expect(contactEnquiryService.create(contactPayload)).rejects.toMatchObject({
      kind: 'unknown',
      message: 'Duplicate enquiry.',
    });
  });

  it('maps a failed fetch to a network error', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    await expect(contactEnquiryService.create(contactPayload)).rejects.toEqual({
      kind: 'network',
      status: 0,
      message: FORM_MESSAGES.NETWORK_ERROR,
      fieldErrors: {},
    });
  });

  it('copes with a non-JSON error body', async () => {
    fetchMock.mockResolvedValueOnce(new Response('<html>Bad gateway</html>', { status: 502 }));
    await expect(contactEnquiryService.create(contactPayload)).rejects.toMatchObject({
      kind: 'server',
    });
  });

  it('aborts a request that exceeds the timeout', async () => {
    vi.useFakeTimers();
    fetchMock.mockImplementationOnce((input, init) => {
      const signal = init?.signal ?? (input instanceof Request ? input.signal : undefined);
      return new Promise((_resolve, reject) => {
        signal?.addEventListener('abort', () => reject(new DOMException('', 'AbortError')));
      });
    });
    const pending = contactEnquiryService.create(contactPayload);
    const assertion = expect(pending).rejects.toMatchObject({ kind: 'network' });
    await vi.advanceTimersByTimeAsync(15000);
    await assertion;
  });
});
