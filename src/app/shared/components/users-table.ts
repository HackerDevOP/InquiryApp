import { Component, input } from '@angular/core';
import { Result } from '../../core/models/model';

@Component({
  selector: 'app-users-table',
  template: `<div class="p-8 bg-gray-50 min-h-screen">
    <div class="max-w-7xl mx-auto">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-2xl font-bold text-slate-900">User Directory</h1>
          <p class="text-sm text-slate-500 mt-1">
            Manage team members and view their assigned inquiries.
          </p>
        </div>
        <button
          class="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-all"
        >
          Add New User
        </button>
      </div>

      <div class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <table class="w-full text-left border-collapse">
          <thead class="bg-slate-50 border-b border-slate-200">
            <tr>
              <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Full Name
              </th>
              <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Email
              </th>
              <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Role
              </th>
              <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Status
              </th>
              <th
                class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 text-right"
              >
                Inquiries
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            @for (item of usersList(); track $index) {
              <tr class="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                <td class="px-6 py-4">
                  <div class="flex items-center gap-3">
                    <div
                      class="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600"
                    >
                      {{item?.fullName?.charAt(0)?.toUpperCase()}}
                    </div>
                    <span class="text-sm font-medium text-slate-900">{{
                      item?.fullName
                    }}</span>
                  </div>
                </td>
                <td class="px-6 py-4 text-sm text-slate-600 font-mono">{{ item?.email }}</td>
                <td class="px-6 py-4">
                  <span
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 capitalize"
                  >
                    {{ item?.role }}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex items-center gap-1.5">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span class="text-sm text-slate-600">{{ item?.isActive ? 'Active' : 'Inactive'
                    }}</span>
                  </div>
                </td>
                <td
                  class="px-6 py-4 text-right text-sm font-medium text-slate-400 group-hover:text-black"
                >
                  {{ item?.inquiriesList?.length }} tickets →
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
      <!-- different component for inquiries list -->
      <div class="mt-8">
        <h3 class="text-sm font-bold text-slate-900 mb-4 px-1">Recent Inquiries for "John Doe"</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:border-black transition-all group"
          >
            <div class="flex justify-between items-start mb-3">
              <span
                class="text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-slate-900 transition-colors"
              >
                #INQ-4021
              </span>
              <span
                class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 uppercase"
              >
                Pending
              </span>
            </div>
            <h4 class="text-sm font-semibold text-slate-900 truncate">Login Issue on Mobile</h4>
            <p class="text-xs text-slate-500 mt-1 line-clamp-2">
              The customer is unable to access the dashboard...
            </p>
            <div
              class="mt-4 pt-4 border-t border-slate-50 flex justify-between items-center text-[11px] text-slate-400 font-medium"
            >
              <span>By Sarah Connor</span>
              <span>Mar 24, 2026</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`,
  imports: [],
})
export class UsersTableComponent {
  usersList = input<Result[]>([]);
}
