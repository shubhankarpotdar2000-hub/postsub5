import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Ipost } from 'src/app/model/post';
import { PostService } from 'src/app/services/post.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

  isInEditMode :boolean = false
  editid !: string

  postForm !: FormGroup

  constructor(
    private _postservice : PostService
  ) { }

  ngOnInit(): void {
    this.createpostForm()
    this.oneditpost()
  }

  createpostForm(){
    this.postForm = new FormGroup({
      title : new FormControl(null, [Validators.required]),
      body : new FormControl(null, [Validators.required]),
      userId : new FormControl(null, [Validators.required]),

    })
  }

  onAddpost(){
    if(this.postForm.valid){
      let addObj = this.postForm.value

      this._postservice.addpostcard(addObj).subscribe({
        next: data =>{
          this.postForm.reset()
          this._postservice.setaddpostcard({
            ...addObj,
            id: data.name

          })
          
          

        }
      })
    }
  }

  oneditpost(){
    this._postservice.editObs$.subscribe(resp =>{
      if(resp){
        this.isInEditMode = true
        this.editid = resp.id
        this.postForm.patchValue(resp)
      }
    })
  }

  onUpdatecard(){
    if(this.postForm.valid){
      let UPDATED_OBJ :Ipost ={
        ...this.postForm.value,
        id: this.editid
      }
      this._postservice.updatepostcard(UPDATED_OBJ).subscribe({
        next:data =>{
          this.postForm.reset()
          this.isInEditMode = false
          

          this._postservice.setupdatepost(UPDATED_OBJ)
        },
        error: err=>{
          console.log(err);
          
        }
      })
    }
  }

}
