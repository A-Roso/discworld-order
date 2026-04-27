import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { DWHttpClient } from './http-client';

describe('DWHttpClient', () => {
  let service: DWHttpClient;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(DWHttpClient);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('get()', () => {
    it('sends a GET request to baseUrl + path', () => {
      service.get('user/1').subscribe();
      const req = httpTesting.expectOne('http://localhost:3000/user/1');
      expect(req.request.method).toBe('GET');
      req.flush({});
    });

    it('returns the response body on success', () => {
      const body: User = { id: 1, books: [2, 3] };
      let result: User | null | undefined;
      service.get<User>('user/1').subscribe(v => (result = v));
      httpTesting.expectOne('http://localhost:3000/user/1').flush(body);
      expect(result).toEqual(body);
    });

    it('returns null on server error', () => {
      service.numberRetries = 0;
      let result: unknown = 'pending';
      service.get('user/999').subscribe(v => (result = v));
      httpTesting
        .expectOne('http://localhost:3000/user/999')
        .flush('Not Found', { status: 404, statusText: 'Not Found' });
      expect(result).toBeNull();
    });

    it('retries the configured number of times before returning null', () => {
      service.numberRetries = 1;
      let result: unknown = 'pending';
      service.get('user/flaky').subscribe(v => (result = v));
      for (let i = 0; i <= service.numberRetries; i++) {
        httpTesting
          .expectOne('http://localhost:3000/user/flaky')
          .flush('err', { status: 500, statusText: 'Error' });
      }
      expect(result).toBeNull();
    });

    it('succeeds on the retry when the first attempt fails', () => {
      service.numberRetries = 1;
      const body: User = { id: 7, books: [] };
      let result: unknown;
      service.get<User>('user/7').subscribe(v => (result = v));
      httpTesting
        .expectOne('http://localhost:3000/user/7')
        .flush('err', { status: 500, statusText: 'Error' });
      httpTesting.expectOne('http://localhost:3000/user/7').flush(body);
      expect(result).toEqual(body);
    });
  });

  describe('post()', () => {
    it('sends a POST request to baseUrl + path', () => {
      service.post('items/new').subscribe();
      const req = httpTesting.expectOne('http://localhost:3000/items/new');
      expect(req.request.method).toBe('POST');
      req.flush({});
    });

    it('returns the response body on success', () => {
      const body: User = { id: 5, books: [1] };
      let result: User | null | undefined;
      service.post<User>('user/new').subscribe(v => (result = v));
      httpTesting.expectOne('http://localhost:3000/user/new').flush(body);
      expect(result).toEqual(body);
    });

    it('returns null on server error', () => {
      service.numberRetries = 0;
      let result: unknown = 'pending';
      service.post('bad/endpoint').subscribe(v => (result = v));
      httpTesting
        .expectOne('http://localhost:3000/bad/endpoint')
        .flush('error', { status: 500, statusText: 'Server Error' });
      expect(result).toBeNull();
    });
  });

  describe('put()', () => {
    it('sends a PUT request to baseUrl + path', fakeAsync(() => {
      service.put('user/1/2,3').subscribe();
      const req = httpTesting.expectOne('http://localhost:3000/user/1/2,3');
      expect(req.request.method).toBe('PUT');
      req.flush({});
      tick(service.debounceTimeMs);
    }));

    it('delays result emission until debounceTime has elapsed', fakeAsync(() => {
      const body: User = { id: 1, books: [2, 3] };
      let result: unknown;
      service.put<User>('user/1/2,3').subscribe(v => (result = v));
      httpTesting.expectOne('http://localhost:3000/user/1/2,3').flush(body);
      expect(result).toBeUndefined();
      tick(service.debounceTimeMs);
      expect(result).toEqual(body);
    }));

    it('returns null on server error without waiting for debounce', () => {
      service.numberRetries = 0;
      let result: unknown = 'pending';
      service.put('bad/endpoint').subscribe(v => (result = v));
      httpTesting
        .expectOne('http://localhost:3000/bad/endpoint')
        .flush('error', { status: 500, statusText: 'Server Error' });
      expect(result).toBeNull();
    });

    it('retries on error and returns null after all attempts fail', () => {
      service.numberRetries = 1;
      let result: unknown = 'pending';
      service.put('flaky/endpoint').subscribe(v => (result = v));
      for (let i = 0; i <= service.numberRetries; i++) {
        httpTesting
          .expectOne('http://localhost:3000/flaky/endpoint')
          .flush('err', { status: 500, statusText: 'Error' });
      }
      expect(result).toBeNull();
    });
  });
});
