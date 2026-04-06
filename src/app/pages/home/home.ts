import { Component } from "@angular/core";

@Component({
    selector: 'app-home',
    template:`<section class="py-24 px-8 bg-slate-50">
        <div class="max-w-6xl mx-auto text-center mb-16">
            <h2 class="text-3xl font-bold text-slate-900 mb-4">Built for teams that scale</h2>
            <p class="text-slate-600">Everything you need to manage the customer journey from first click to final handshake.</p>
        </div>

        <div class="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            <div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
                <div class="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                    <i class="fas fa-inbox text-xl"></i>
                </div>
                <h3 class="text-xl font-bold mb-3">Unified Inbox</h3>
                <p class="text-slate-600">See every inquiry from your website, social media, and email in one clean, searchable feed.</p>
            </div>

            <div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
                <div class="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                    <i class="fas fa-bolt text-xl"></i>
                </div>
                <h3 class="text-xl font-bold mb-3">Instant Routing</h3>
                <p class="text-slate-600">Automatically assign inquiries to specific users based on their department or current workload.</p>
            </div>

            <div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
                <div class="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                    <i class="fas fa-history text-xl"></i>
                </div>
                <h3 class="text-xl font-bold mb-3">Audit Trails</h3>
                <p class="text-slate-600">Track the full history of every inquiry. Know exactly who responded and when the deal was closed.</p>
            </div>
        </div>
    </section>

    <section class="py-20 px-8">
        <div class="max-w-5xl mx-auto bg-indigo-600 rounded-3xl p-12 text-center text-white relative overflow-hidden shadow-2xl">
            <div class="relative z-10">
                <h2 class="text-4xl font-bold mb-6">Ready to streamline your workflow?</h2>
                <p class="text-indigo-100 mb-10 text-lg max-w-2xl mx-auto">
                    Join over 5,000 businesses that have improved their response time by 70% using InquiryFlow.
                </p>
                <button class="bg-white text-indigo-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition shadow-lg">
                    Get Started Today
                </button>
            </div>
            <div class="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500 rounded-full opacity-50"></div>
            <div class="absolute -bottom-24 -left-24 w-64 h-64 bg-indigo-700 rounded-full opacity-50"></div>
        </div>
    </section>`,
    imports: [] 
})
export class Home {

}