import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { SpinnerService } from 'src/app/services/spinner.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(
    private _spinner : SpinnerService

  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this._spinner.setspinnerstatus$.next(true)
    const modify = request.clone({
      setHeaders :{
        "Auth": 'jwt token from local storage'
      }
    })
      
    
    
    
    
    return next.handle(request).pipe(
      finalize(()=>{
        this._spinner.setspinnerstatus$.next(false)
      })
    )
  }
}
