/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
}

export interface Review {
  id: string;
  name: string;
  neighborhood: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface ProjectPhoto {
  id: string;
  title: string;
  category: "reparacion" | "instalacion" | "taller" | "antes-despues";
  beforeUrl: string;
  afterUrl: string;
  description: string;
}

export interface BudgetRequest {
  name: string;
  phone: string;
  service: string;
  urgency: "normal" | "urgente";
  details: string;
  estimatedPriceRange: string;
}
