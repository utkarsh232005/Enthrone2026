import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="relative z-10 border-t border-[var(--accent-saffron)]/30 py-12 bg-[var(--bg-dark)]">
      <div class="container mx-auto px-6">
        <div class="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8">
          <div>
             <h4 class="font-bold text-3xl tracking-wider mb-2 text-white font-['Teko',_sans-serif]">ESS</h4>
             <div class="text-sm text-[var(--text-muted)]">
               <span>&copy; {{ currentYear }} Electrolitz Students Society. All Rights Reserved.</span>
             </div>
          </div>
          
          <div class="flex items-center gap-6">
             <div class="flex flex-col gap-2 text-sm text-center">
                <a href="mailto:electrolitz@rknec.edu" class="text-gray-400 hover:text-[var(--accent-saffron)] transition-colors">electrolitz@rknec.edu</a>
                <a href="tel:8767808075" class="text-gray-400 hover:text-[var(--accent-saffron)] transition-colors">8767808075</a>
             </div>
             <div class="flex gap-4">
                <a href="#" class="text-gray-400 hover:text-[var(--accent-saffron)] transition-colors">
                  <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.148 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.85s.012-3.584.07-4.85c.149-3.227 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163zm0 1.441c-3.171 0-3.546.012-4.784.069-2.776.126-3.951.983-4.169 3.242-.058 1.23-.069 1.597-.069 4.695s.012 3.465.069 4.695c.218 2.259 1.393 3.116 3.618 3.242 1.23.057 1.597.069 4.784.069s3.465-.012 4.695-.069c2.259-.218 3.116-1.393 3.242-3.618.057-1.23.069-1.597.069-4.784s-.012-3.465-.069-4.695c-.218-2.776-.983-3.951-3.242-4.169-1.23-.058-1.597-.069-4.695-.069zm0 3.375a4.032 4.032 0 100 8.064 4.032 4.032 0 000-8.064zm0 6.622a2.59 2.59 0 110-5.18 2.59 2.59 0 010 5.18zM16.965 6.57a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z"/></svg>
                </a>
                <a href="#" class="text-gray-400 hover:text-[var(--accent-saffron)] transition-colors">
                   <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.67.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98-3.54-.18-6.69-1.86-8.8-4.46-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.58-.7-.02-1.37-.22-1.95-.55v.05c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21c7.34 0 11.35-6.08 11.35-11.35 0-.17 0-.34-.01-.51.78-.57 1.45-1.28 1.98-2.08z"/></svg>
                </a>
             </div>
          </div>
        </div>
      </div>
    </footer>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}