import { Component } from '@angular/core';

@Component({
  selector: 'app-about-us',
  template: `<section class="bg-indigo-900 py-24 px-8 text-center rounded-bl-full rounded-tr-full text-white">
      <div class="max-w-4xl mx-auto">
        <h2 class="text-indigo-400 font-semibold tracking-widest uppercase text-sm mb-4">
          Our Story
        </h2>
        <h1 class="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
          Built by developers who hated messy spreadsheets.
        </h1>
        <p class="text-xl text-indigo-100 leading-relaxed">
          InquiryFlow started in 2024 when our founding team realized that 40% of small business
          leads were being lost simply because of human error and cluttered inboxes. We set out to
          build the "Goldilocks" of CRM tools: not too complex, not too simple—just right.
        </p>
      </div>
    </section>

    <section class="py-24 px-8 bg-white">
      <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 class="text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
          <p class="text-slate-600 text-lg mb-6">
            Our mission is to empower teams to build better relationships from the very first
            interaction. We believe that every inquiry represents a person looking for help, and
            that person deserves a fast, thoughtful response.
          </p>
          <ul class="space-y-4">
            <li class="flex items-start gap-3">
              <div class="mt-1 bg-indigo-100 text-indigo-600 rounded-full p-1">
                <i class="fas fa-check text-xs"></i>
              </div>
              <p class="text-slate-700">
                <strong>Transparency:</strong> Open communication is at our core.
              </p>
            </li>
            <li class="flex items-start gap-3">
              <div class="mt-1 bg-indigo-100 text-indigo-600 rounded-full p-1">
                <i class="fas fa-check text-xs"></i>
              </div>
              <p class="text-slate-700">
                <strong>Speed:</strong> We optimize for performance, both in our software and our
                support.
              </p>
            </li>
            <li class="flex items-start gap-3">
              <div class="mt-1 bg-indigo-100 text-indigo-600 rounded-full p-1">
                <i class="fas fa-check text-xs"></i>
              </div>
              <p class="text-slate-700">
                <strong>Simplicity:</strong> If a feature isn't easy to use, it's a bug.
              </p>
            </li>
          </ul>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-4">
            <div class="h-48 bg-slate-200 rounded-2xl overflow-hidden shadow-inner">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=400"
                alt="Team working"
                class="w-full h-full object-cover"
              />
            </div>
            <div
              class="h-64 bg-indigo-600 rounded-2xl flex items-center justify-center p-6 text-center shadow-lg"
            >
              <p class="text-white font-bold text-2xl italic">"The user comes first. Always."</p>
            </div>
          </div>
          <div class="space-y-4 pt-8">
            <div class="h-64 bg-slate-800 rounded-2xl flex flex-col justify-end p-6 shadow-lg">
              <p class="text-indigo-400 font-bold text-3xl">5,000+</p>
              <p class="text-slate-300 text-sm">Users globally</p>
            </div>
            <div class="h-48 bg-slate-200 rounded-2xl overflow-hidden shadow-inner">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400"
                alt="Office space"
                class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-24 px-8 bg-indigo-300 rounded-br-full rounded-tl-full mb-10">
      <div class="max-w-6xl mx-auto text-center mb-16">
        <h2 class="text-3xl font-bold text-slate-900 mb-4">Meet the makers</h2>
        <p class="text-slate-600">A remote-first team spread across 4 continents.</p>
      </div>

      <div class="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div class="text-center group">
          <div
            class="w-32 h-32 bg-slate-300 rounded-full mx-auto mb-4 overflow-hidden border-4 border-white shadow-md group-hover:border-indigo-500 transition-all"
          >
            <img
              src="https://i.pravatar.cc/150?u=1"
              alt="CEO"
              class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition"
            />
          </div>
          <h4 class="font-bold text-lg text-slate-900">Alex Rivers</h4>
          <p class="text-indigo-600 text-sm font-medium mb-2">Founder & CEO</p>
          <div class="flex justify-center gap-3 text-slate-400">
            <a href="#" class="hover:text-indigo-600"><i class="fab fa-twitter"></i></a>
            <a href="#" class="hover:text-indigo-600"><i class="fab fa-linkedin"></i></a>
          </div>
        </div>

        <div class="text-center group">
          <div
            class="w-32 h-32 bg-slate-300 rounded-full mx-auto mb-4 overflow-hidden border-4 border-white shadow-md group-hover:border-indigo-500 transition-all"
          >
            <img
              src="https://i.pravatar.cc/150?u=2"
              alt="CTO"
              class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition"
            />
          </div>
          <h4 class="font-bold text-lg text-slate-900">Jordan Chen</h4>
          <p class="text-indigo-600 text-sm font-medium mb-2">CTO</p>
          <div class="flex justify-center gap-3 text-slate-400">
            <a href="#" class="hover:text-indigo-600"><i class="fab fa-github"></i></a>
            <a href="#" class="hover:text-indigo-600"><i class="fab fa-linkedin"></i></a>
          </div>
        </div>

        <div class="text-center group">
          <div
            class="w-32 h-32 bg-slate-300 rounded-full mx-auto mb-4 overflow-hidden border-4 border-white shadow-md group-hover:border-indigo-500 transition-all"
          >
            <img
              src="https://i.pravatar.cc/150?u=3"
              alt="Design"
              class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition"
            />
          </div>
          <h4 class="font-bold text-lg text-slate-900">Sofia Martinez</h4>
          <p class="text-indigo-600 text-sm font-medium mb-2">Head of Design</p>
          <div class="flex justify-center gap-3 text-slate-400">
            <a href="#" class="hover:text-indigo-600"><i class="fab fa-dribbble"></i></a>
            <a href="#" class="hover:text-indigo-600"><i class="fab fa-linkedin"></i></a>
          </div>
        </div>

        <div class="text-center group">
          <div
            class="w-32 h-32 bg-slate-300 rounded-full mx-auto mb-4 overflow-hidden border-4 border-white shadow-md group-hover:border-indigo-500 transition-all"
          >
            <img
              src="https://i.pravatar.cc/150?u=4"
              alt="Success"
              class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition"
            />
          </div>
          <h4 class="font-bold text-lg text-slate-900">Marcus Wright</h4>
          <p class="text-indigo-600 text-sm font-medium mb-2">Customer Success</p>
          <div class="flex justify-center gap-3 text-slate-400">
            <a href="#" class="hover:text-indigo-600"><i class="fab fa-twitter"></i></a>
            <a href="#" class="hover:text-indigo-600"><i class="fab fa-linkedin"></i></a>
          </div>
        </div>
      </div>
    </section>`,
  imports: [],
})
export class AboutUs {}
