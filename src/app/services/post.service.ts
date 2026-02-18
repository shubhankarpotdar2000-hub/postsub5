import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject, Subscriber } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ipost } from '../model/post';
import { I18nPluralPipe } from '@angular/common';
import { SpinnerService } from './spinner.service';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  constructor(
    private _http: HttpClient,
    private _spinner: SpinnerService
  ) { }

  BASE_URL: string = environment.BASE_URL
  POST_URL: string = `${this.BASE_URL}/post.json`

  private addpostSub$ : Subject<Ipost> = new Subject<Ipost>()
    addpostObs$: Observable<Ipost> = this.addpostSub$.asObservable()

  private removeSub$ : Subject<string> = new Subject<string>()
  removeObs: Observable<string> = this.removeSub$.asObservable()

  private editSub$: Subject<Ipost> = new Subject<Ipost>()
  editObs$: Observable<Ipost> = this.editSub$.asObservable()

  private updatecardSub$: Subject<Ipost> = new Subject<Ipost>()
  updatecardObs$: Observable<Ipost> = this.updatecardSub$.asObservable()
  

  fetchallcards():Observable<Ipost[]>{
    return this._http.get(this.POST_URL).pipe(
      map((obj:any)=>{
        let postArr : Ipost[] = []
        for (const key in obj) {
          postArr.push({
            ...obj[key],
            id :key
          
          })
          
          
        }
        return postArr
      })
    )
  }

  addpostcard(post: Ipost):Observable<any>{
    return this._http.post<any>(this.POST_URL,post)
  }

  setaddpostcard(post:Ipost){
    this.addpostSub$.next(post)
  }

  removepostcard(post: string):Observable<any>{
    let REMOVE_URL:string = `${this.BASE_URL }/post/${post}.json`
    return this._http.delete<any>(REMOVE_URL)
  }

  setremovepostcard(post: string){
    this.removeSub$.next(post)
  }

  edtpostcard(card: Ipost){
    this.editSub$.next(card)
  }

  updatepostcard(card: Ipost):Observable<any>{
    let UPDATE_URL:string = `${this.BASE_URL}/post/${card.id}.json`
   return this._http.patch<any>(UPDATE_URL,card)
  }

  setupdatepost(card: Ipost){
    this.updatecardSub$.next(card)
  }
}
