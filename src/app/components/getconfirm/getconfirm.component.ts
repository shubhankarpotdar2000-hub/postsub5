import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-getconfirm',
  templateUrl: './getconfirm.component.html',
  styleUrls: ['./getconfirm.component.scss']
})
export class GetconfirmComponent implements OnInit {
  data !: string
  constructor(
    private _matdialogref: MatDialogRef<GetconfirmComponent>,
    @Inject(MAT_DIALOG_DATA) data :string
  ) { }

  ngOnInit(): void {
  }

  onclose(flag:boolean){
    this._matdialogref.close(flag)
  }

}
