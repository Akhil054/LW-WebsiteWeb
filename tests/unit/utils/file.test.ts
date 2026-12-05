import { getResumeError } from '@/schemas/jobApplicationSchema';
import { VALIDATION_MESSAGES as MSG } from '@/constants/validationConstants';
import { fileExtension, fileToBase64, formatFileSize } from '@/utils/file';

describe('file utils', () => {
  it('reads the lowercase extension', () => {
    expect(fileExtension('My.CV.DOCX')).toBe('.docx');
    expect(fileExtension('README')).toBe('');
  });

  it('formats sizes for people', () => {
    expect(formatFileSize(200)).toBe('1 KB');
    expect(formatFileSize(1536)).toBe('2 KB');
    expect(formatFileSize(2_621_440)).toBe('2.5 MB');
  });

  it('encodes a file to Base64', async () => {
    const encoded = await fileToBase64(new Blob(['%PDF-1.4']));
    expect(atob(encoded)).toBe('%PDF-1.4');
  });
});

describe('getResumeError', () => {
  const file = (name: string, size: number) => new File([new Uint8Array(size)], name);

  it.each([
    [null, MSG.RESUME_REQUIRED],
    [file('CV.pdf', 0), MSG.RESUME_REQUIRED],
    [file('CV.exe', 10), MSG.RESUME_TYPE],
    [file('CV.pdf', 5_242_881), MSG.RESUME_TOO_LARGE],
    [file('CV.PDF', 10), undefined],
    [file('CV.doc', 10), undefined],
    [file('CV.docx', 5_242_880), undefined],
  ])('%#', (input, expected) => {
    expect(getResumeError(input)).toBe(expected);
  });
});
