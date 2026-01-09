import { CommonModule, ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonicModule
} from '@ionic/angular';

type CategoryKey = 'all' | 'sneakers' | 'casual' | 'formal' | 'sport';

interface Category {
  key: CategoryKey;
  label: string;
  icon?: string;
}

interface Promo {
  kicker: string;
  title: string;
  desc: string;
  cta: string;
  icon: string;
}

interface Product {
  id: number;
  name: string;
  type: 'Sneakers' | 'Casual' | 'Formal' | 'Sport';
  color: string;
  price: string; // simple para UI
  rating: number;
  badge?: string;
  category: CategoryKey;
}

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
})
export class InicioPage {
  private router = inject(Router);
  private viewport = inject(ViewportScroller);

  query = '';
  selectedCategory: CategoryKey = 'all';

  slideOpts = {
    slidesPerView: 1.1,
    spaceBetween: 12,
    centeredSlides: false,
  };

  categories: Category[] = [
    { key: 'all', label: 'Todo', icon: 'apps-outline' },
    { key: 'sneakers', label: 'Sneakers', icon: 'walk-outline' },
    { key: 'casual', label: 'Casual', icon: 'shirt-outline' },
    { key: 'sport', label: 'Sport', icon: 'football-outline' },
    { key: 'formal', label: 'Formal', icon: 'briefcase-outline' },
  ];

  promos: Promo[] = [
    {
      kicker: 'Envío rápido',
      title: 'Entrega en 24–48h',
      desc: 'Recibe tus zapatos sin complicaciones.',
      cta: 'Explorar',
      icon: 'rocket-outline',
    },
    {
      kicker: 'Ofertas',
      title: 'Hasta 30% OFF',
      desc: 'Modelos seleccionados por temporada.',
      cta: 'Ver ofertas',
      icon: 'pricetag-outline',
    },
    {
      kicker: 'Nuevos',
      title: 'Drops semanales',
      desc: 'Sneakers nuevos cada semana.',
      cta: 'Ver novedades',
      icon: 'sparkles-outline',
    },
  ];

  featured: Product[] = [
    { id: 1, name: 'Urban Flex', type: 'Sneakers', color: 'Negro', price: '64.90', rating: 4.7, badge: 'Top', category: 'sneakers' },
    { id: 2, name: 'City Classic', type: 'Casual', color: 'Blanco', price: '49.90', rating: 4.5, category: 'casual' },
    { id: 3, name: 'Street Runner', type: 'Sport', color: 'Gris', price: '58.00', rating: 4.6, badge: 'Nuevo', category: 'sport' },
    { id: 4, name: 'Formal Edge', type: 'Formal', color: 'Café', price: '72.50', rating: 4.4, category: 'formal' },
    { id: 5, name: 'Metro Sneak', type: 'Sneakers', color: 'Azul', price: '60.00', rating: 4.8, badge: '🔥', category: 'sneakers' },
    { id: 6, name: 'Daily Walk', type: 'Casual', color: 'Beige', price: '45.00', rating: 4.3, category: 'casual' },
  ];

  get hasFilters(): boolean {
    return this.query.trim().length > 0 || this.selectedCategory !== 'all';
  }

  get filteredFeatured(): Product[] {
    const q = this.query.trim().toLowerCase();

    return this.featured.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q);

      const matchesCategory =
        this.selectedCategory === 'all' || p.category === this.selectedCategory;

      return matchesQuery && matchesCategory;
    });
  }

  onSearch(ev: any) {
    // ionInput devuelve event.detail.value
    this.query = (ev?.detail?.value ?? '').toString();
  }

  selectCategory(cat: CategoryKey) {
    this.selectedCategory = cat;
  }

  clearFilters() {
    this.query = '';
    this.selectedCategory = 'all';
  }

  goToStore() {
    // Ajusta la ruta si tu page se llama diferente (ej: /tienda)
    this.router.navigateByUrl('/store');
  }

  scrollTo(anchorId: string) {
    // Scroll simple al elemento con id
    const el = document.getElementById(anchorId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
