import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ipost } from 'src/app/model/post';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { PostService } from 'src/app/services/post.service';

@Component({
  selector: 'app-post-list',
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.scss']
})
export class PostListComponent implements OnInit {
@Input()postInfo !: Ipost
  constructor(
    private _matdialog : MatDialog,
    private _postservice : PostService
  ) { }

  ngOnInit(): void {
  }

  onremovecard(id: string){
    let matconfig = new MatDialogConfig()
    matconfig.data = `Are you sure you want to remove this card with id ${id}??`
    matconfig.width = '400px'

    let matref = this._matdialog.open(GetconfirmComponent, matconfig)

    .afterClosed().subscribe(res =>{
      if(res){
        this._postservice.removepostcard(id).subscribe({
          next:data =>{
            this._postservice.setremovepostcard(id)
          },
          error: err =>{
            console.log(err);
            
          }
        })
      }
    })
  }

  onEditcard(card :Ipost){
    this._postservice.edtpostcard(card)
  }

}
