import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(
    private _snackbar : MatSnackBar
  ) { }

  open(msg:string){
    this._snackbar.open(msg,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration : 2000
    })
  }
}
