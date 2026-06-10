/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  title: string;
  price: string;
  image: string;
  category: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialImage {
  id: string;
  url: string;
  aspect: 'portrait' | 'square' | 'landscape';
}
