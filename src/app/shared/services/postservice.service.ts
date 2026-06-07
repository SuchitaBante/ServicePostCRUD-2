import { Injectable } from "@angular/core";
import { Ipost } from "../models/Ipost";
import { Observable, of, Subject } from "rxjs";
import { Ires } from "../models/Ipost";

@Injectable({
    providedIn: 'root'
})
export class PostService {

    private editObjSub$: Subject<Ipost> = new Subject<Ipost>();
    editObjects: Observable<Ipost> = this.editObjSub$.asObservable()

    postArr: Array<Ipost> = [

        {
            "serviceId": "S101",
            "serviceName": "Web Development",
            "provider": "Tech Solutions",
            "price": 15000,
            "status": "Active"
        },
        {
            "serviceId": "S102",
            "serviceName": "Mobile App Development",
            "provider": "App Masters",
            "price": 25000,
            "status": "Active"
        },
        {
            "serviceId": "S103",
            "serviceName": "UI/UX Design",
            "provider": "Creative Studio",
            "price": 10000,
            "status": "Active"
        },
        {
            "serviceId": "S104",
            "serviceName": "Digital Marketing",
            "provider": "Growth Agency",
            "price": 12000,
            "status": "Inactive"
        },
        {
            "serviceId": "S105",
            "serviceName": "Cloud Deployment",
            "provider": "Cloud Experts",
            "price": 18000,
            "status": "Active"
        }
    ]
    fetchAllposts(): Observable<Ipost[]> {
        return of(this.postArr)
    }
    createpost(newObj: Ipost): Observable<Ires<Ipost>> {
        this.postArr.unshift(newObj);
        return of({
            msg: `The post with id ${newObj.serviceId} is created Successfully...!!!`,
            data: newObj
        })
    }
    emiteditObj(editObj: Ipost) {
        this.editObjSub$.next(editObj)

    }
    updatedPost(updatedObj: Ipost): Observable<Ires<Ipost>> {
        let GETINDEX = this.postArr.findIndex((p) => p.serviceId === updatedObj.serviceId)
        this.postArr[GETINDEX] = updatedObj;
        return of({
            msg: `The post with id ${updatedObj.serviceId}is updated successfully...!! `,
            data: updatedObj
        })
    }
    removePostObj(removeId:string):Observable<Ires<Ipost>>{
        let GETINDEX= this.postArr.findIndex((p)=>p.serviceId===removeId)
        let arr= this.postArr.splice(GETINDEX,1);
        return of({
            msg:`The post with Id ${removeId}is removed Successfully...!!!`,
            data: arr[0]
        })

    }
}
