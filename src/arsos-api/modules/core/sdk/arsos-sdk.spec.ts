import { mock } from 'jest-mock-extended';
import { ArsosSdk } from './arsos-sdk';
import type { HttpService } from '../types/http.service';

describe('ArsosSdk', () => {
  it('should create an instance of ArsosSdk', () => {
    const httpService = mock<HttpService>();
    const actual = ArsosSdk.configure({ httpService });
    expect(actual).toBeInstanceOf(ArsosSdk);
  });

  it('should throw an error if httpService is not provided', () => {
    expect(() =>
      ArsosSdk.configure({ httpService: undefined as unknown as HttpService }),
    ).toThrow('HttpService is required to configure ArsosSdk');
  });

  it('should offer a client interface for accessing repositories', () => {
    const httpService = mock<HttpService>();
    const sdk = ArsosSdk.configure({ httpService });
    expect(sdk.client).toBeDefined();
  });

  it('should throw an error if an invalid storage option is provided', () => {
    const httpService = mock<HttpService>();
    expect(() =>
      ArsosSdk.configure({ httpService, storage: 'invalid' as never }),
    ).toThrow(
      "Invalid storage option provided: invalid. Use 'localStorage' or 'sessionStorage'.",
    );
  });

  it('should configure the SDK with localStorage', () => {
    const httpService = mock<HttpService>();
    const sdk = ArsosSdk.configure({ httpService, storage: 'localStorage' });
    expect(sdk.client).toBeDefined();
  });

  it('should configure the SDK with sessionStorage', () => {
    const httpService = mock<HttpService>();
    const sdk = ArsosSdk.configure({ httpService, storage: 'sessionStorage' });
    expect(sdk.client).toBeDefined();
  });
});
