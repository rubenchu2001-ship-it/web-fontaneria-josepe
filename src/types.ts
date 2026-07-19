/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Review {
  id: string;
  name: string;
  neighborhood: string;
  rating: number;
  date: string;
  comment: string;
  serviceType: string;
  verified: boolean;
}
