import { BehaviorSubject, Observable } from "rxjs";
import { distinctUntilChanged, filter, switchMap } from "rxjs/operators";

export abstract class StoreLocal<T extends object> {
  private readonly state: BehaviorSubject<T>;
  private readonly hasChangedSubject: BehaviorSubject<boolean> =
    new BehaviorSubject<boolean>(false);
  private readonly hasChanged$ = this.hasChangedSubject.asObservable();

  protected constructor(private readonly initialState: T) {
    this.state = new BehaviorSubject<T>(initialState);
  }

  hasChanged(): Observable<boolean> {
    return this.hasChanged$.pipe(distinctUntilChanged());
  }

  get(): Observable<T> {
    return this.state.asObservable();
  }

  getAfterChanged() {
    return this.hasChanged$.pipe(
      filter((x) => x),
      switchMap(() => this.get()),
    );
  }

  set(nextState: T): void {
    this.hasChangedSubject.next(true);
    this.state.next(nextState);
  }

  patch(params: Partial<T>) {
    this.hasChangedSubject.next(true);
    this.set({ ...this.value(), ...params });
  }

  value() {
    return this.state.getValue();
  }

  complete() {
    this.state.complete();
  }

  error(error: Error) {
    this.state.error(error);
  }

  getState() {
    return this.state;
  }

  reset() {
    this.set(this.initialState);
  }
}
