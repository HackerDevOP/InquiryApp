import { CommonModule, JsonPipe } from "@angular/common";
import { Component, input } from "@angular/core";
import { extractUserFromStorage } from "../utils/extract-user";
import { StorageKeys } from "../../core/const/api-consts";
import { Inquiry } from "../services/register-service";
import { RouterLink } from "@angular/router";

@Component({
    selector: "app-inquiry-table",
    template:`<div class="flex flex-col">
  <div class="overflow-x-auto sm:-mx-6 lg:-mx-8">
    <div class="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
      <div class="overflow-hidden border border-gray-200 rounded-lg shadow">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th scope="col" class="px-4 py-3.5 text-left text-sm font-semibold text-gray-900">ID</th>
              <th scope="col" class="px-4 py-3.5 text-left text-sm font-semibold text-gray-900">Customer</th>
              <th scope="col" class="px-4 py-3.5 text-left text-sm font-semibold text-gray-900">Subject</th>
              <th scope="col" class="px-4 py-3.5 text-left text-sm font-semibold text-gray-900">Status</th>
              <th scope="col" class="px-4 py-3.5 text-left text-sm font-semibold text-gray-900">Assigned To</th>
              <th scope="col" class="px-4 py-3.5 text-left text-sm font-semibold text-gray-900">Created</th>
              <th scope="col" class="px-4 py-3.5 text-left text-sm font-semibold text-gray-900">Resolved</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            @for (item of inquiryList(); track $index) {
              @if (item.assignedToUserId === loggedInUserId) {}
                <tr class="hover:bg-gray-50 transition-colors">
              <td class="whitespace-nowrap px-4 py-4 text-sm font-medium text-gray-900">#{{$index+1}}</td>
              <td class="whitespace-nowrap px-4 py-4 text-sm">
                <div [routerLink]="['/inquiry', item.inquiryId]" class="font-medium hover:cursor-pointer hover:underline text-gray-900">{{item.customerName}}</div>
                <div class="text-gray-500">{{item.customerEmail}}</div>
              </td>
              <td class="px-4 py-4 text-sm text-gray-500">
                <div class="truncate max-w-xs font-semibold text-gray-700">{{item.subject}}</div>
                <div class="truncate max-w-xs text-xs">{{item.messageBody}}</div>
              </td>
              <td class="whitespace-nowrap px-4 py-4 text-sm">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  {{item.status}}
                </span>
              </td>
              <td class="whitespace-nowrap px-4 py-4 text-sm text-gray-500">
                <div class="flex items-center">
                  <div class="h-7 w-7 rounded-full bg-indigo-500 flex items-center justify-center text-white text-[10px] mr-2">{{userName?.charAt(0)?.toUpperCase()}}</div>
                  <span>{{userName?.toUpperCase()}}</span>
                </div>
              </td>
              <td class="whitespace-nowrap px-4 py-4 text-sm text-gray-500">
                {{item.createdAt|date:'MMM dd, yyyy'}}
              </td>
              <td class="whitespace-nowrap px-4 py-4 text-sm text-gray-500">
                {{item.resolvedAt|date:'MMM dd, yyyy'}}
              </td>
            </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>`,
imports: [CommonModule, RouterLink]
})
export class InquiryTableComponent {

  inquiryList = input<Inquiry[]>([]);
  protected loggedInUserId = extractUserFromStorage(StorageKeys.loggedInUser)?.userId;

  protected userName = extractUserFromStorage(StorageKeys.loggedInUser)?.fullName;
}