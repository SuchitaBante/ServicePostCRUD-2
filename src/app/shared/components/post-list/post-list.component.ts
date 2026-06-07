import { Component, OnInit, ViewChild } from '@angular/core';
import { Ipost } from '../../models/Ipost';
import { PostService } from '../../services/postservice.service';
import { config } from 'rxjs';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SnackBarService } from '../../services/snackBar';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-post-list',
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.scss']
})
export class PostListComponent implements OnInit {

  constructor(private _postservice: PostService, private _matDialog: MatDialog, private _snackBar: SnackBarService) {

  }
  ngOnInit(): void {
    this.getAll()
  }
  getAllPosts!: Ipost[]

  getAll() {
    this._postservice.fetchAllposts().subscribe({
      next: (data) => {
        this.getAllPosts = data
      }
    })

  }

  onEditpost(editObj: Ipost) {
    this._postservice.emiteditObj(editObj)

  }
  onRemove(removeId: string) {
   let config = new MatDialogConfig();
config.width = '400px';
config.disableClose = true;
config.data = `Are you sure you want to remove the post with id ${removeId}?`;

let _matRef = this._matDialog.open(GetConfirmComponent, config);

_matRef.afterClosed().subscribe((getConfirm) => {
  if (getConfirm) {
    this._postservice.removePostObj(removeId).subscribe({
      next: (data) => {
        this._snackBar.openSnackBar(data.msg);
      },
      error: (err) => {
        this._snackBar.openSnackBar(err);
      }
    });
  }
});
}
  TrackByFun(index: number, item: Ipost) {
    return item.serviceId
  }
}
