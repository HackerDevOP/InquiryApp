import { Component, computed, OnInit } from '@angular/core';
import { InquiryTableComponent } from '../../shared/components/inquiry-table';
import { Root } from '../../shared/services/register-service';
import { httpResource } from '@angular/common/http';
import { ApiEndpoints, StorageKeys } from '../../core/const/api-consts';
import { extractUserFromStorage } from '../../shared/utils/extract-user';

@Component({
  selector: 'app-inquiry-list',
  template: ` <app-inquiry-table [inquiryList]="res()" /> `,
  imports: [InquiryTableComponent],
})
export class InquiryList {
  protected loggedInUserId = extractUserFromStorage(StorageKeys.loggedInUser)?.userId;

  protected getUserById = httpResource<Root>(()=> `${ApiEndpoints.register}/${this.loggedInUserId}`);
  res = computed(()=> this.getUserById.value()?.result.inquiries ?? [] );


  //  ngOnInit(): void {
  //   console.log("Logged in user ID:", this.loggedInUserId);
  //   console.log(this.res());
  // }
}