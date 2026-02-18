import { Component, OnInit } from '@angular/core';
import { Ipost } from 'src/app/model/post';
import { PostService } from 'src/app/services/post.service';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
postArr : Ipost[] = []
  constructor(
    private _postservice: PostService,
    private _snackbar: SnackbarService
  ) { }

  trackById(id:number, post : Ipost){
    return post.id
  }

  ngOnInit(): void {
    this._postservice.fetchallcards().subscribe({
      next: data=>{
        this.postArr = data
        console.log(data);
        
      }
    })

    this.addpostcard()
    this.onremovepostcard()
    this.onupdatepost()
    
  }

  addpostcard(){
    this._postservice.addpostObs$.subscribe(post =>{
      if(post){
        this.postArr.unshift(post)
        this._snackbar.open(`The card with id ${post.id} is updated successfully`)
      }
    })
  }

  onremovepostcard(){
    this._postservice.removeObs.subscribe(res => {
      if(res){
        let getIndex = this.postArr.findIndex(t =>t.id === res)
        this.postArr.splice(getIndex, 1)
        this._snackbar.open(`The card with id ${res} is removed successfully`)
      }
    })
  }

  onupdatepost(){
    this._postservice.updatecardObs$.subscribe(res =>{
      if(res){
        let getIndex = this.postArr.findIndex(t=>t.id === res.id)
        this.postArr[getIndex] = res
        this._snackbar.open(`The card with id ${res.id} is updated successfully`)
        }
    })
  }

}
