import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { UserApi } from './user-api';

describe('UserApi', () => {
  let service: UserApi;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(UserApi);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('findUser()', () => {
    it('sends GET to user/{id}', () => {
      service.findUser(1).subscribe();
      const req = httpTesting.expectOne('http://localhost:3000/user/1');
      expect(req.request.method).toBe('GET');
      req.flush({});
    });

    it('encodes the id in the URL', () => {
      service.findUser(42).subscribe();
      httpTesting.expectOne('http://localhost:3000/user/42').flush({});
    });

    it('returns the user on success', () => {
      const user: User = { id: 1, books: [3, 7] };
      let result: User | null | undefined;
      service.findUser(1).subscribe(v => (result = v));
      httpTesting.expectOne('http://localhost:3000/user/1').flush(user);
      expect(result).toEqual(user);
    });

    it('returns null after all retries are exhausted on error', () => {
      let result: unknown = 'pending';
      service.findUser(999).subscribe(v => (result = v));
      // default numberRetries = 2 → 3 total attempts
      for (let i = 0; i < 3; i++) {
        httpTesting
          .expectOne('http://localhost:3000/user/999')
          .flush('Not Found', { status: 404, statusText: 'Not Found' });
      }
      expect(result).toBeNull();
    });
  });

  describe('updateUser()', () => {
    it('sends PUT to user/{id}/{books}', fakeAsync(() => {
      service.updateUser(1, [2, 3]).subscribe();
      const req = httpTesting.expectOne('http://localhost:3000/user/1/2,3');
      expect(req.request.method).toBe('PUT');
      req.flush({});
      tick(200);
    }));

    it('joins the books array as comma-separated values in the URL', fakeAsync(() => {
      service.updateUser(1, [5, 10, 15]).subscribe();
      httpTesting.expectOne('http://localhost:3000/user/1/5,10,15').flush({});
      tick(200);
    }));

    it('sends an empty segment when the books array is empty', fakeAsync(() => {
      service.updateUser(1, []).subscribe();
      httpTesting.expectOne('http://localhost:3000/user/1/').flush({});
      tick(200);
    }));

    it('encodes the user id in the URL', fakeAsync(() => {
      service.updateUser(99, [1]).subscribe();
      httpTesting.expectOne('http://localhost:3000/user/99/1').flush({});
      tick(200);
    }));

    it('returns the updated user on success', fakeAsync(() => {
      const user: User = { id: 1, books: [2, 3] };
      let result: User | null | undefined;
      service.updateUser(1, [2, 3]).subscribe(v => (result = v));
      httpTesting.expectOne('http://localhost:3000/user/1/2,3').flush(user);
      tick(200);
      expect(result).toEqual(user);
    }));

    it('returns null after all retries are exhausted on error', () => {
      let result: unknown = 'pending';
      service.updateUser(1, [1]).subscribe(v => (result = v));
      // default numberRetries = 2 → 3 total attempts; errors bypass debounce
      for (let i = 0; i < 3; i++) {
        httpTesting
          .expectOne('http://localhost:3000/user/1/1')
          .flush('error', { status: 500, statusText: 'Server Error' });
      }
      expect(result).toBeNull();
    });
  });
});
