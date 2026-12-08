import type { Village } from '../types';
import { buildKundrathurIndicators } from './kundrathurVillages';

export interface KancheepuramDistrictGpMeta {
  id: string;
  lgdCode: number;
  name: string;
  block: 'Kancheepuram' | 'Sriperumbudur' | 'Uthiramerur' | 'Walajabad';
  paiScore: number;
  t1: number;
  t2: number;
  t3: number;
  t4: number;
  t5: number;
  t6: number;
  t7: number;
  t8: number;
  t9: number;
  totalFunds: number;
  allocatedFunds: number;
  spentFunds: number;
  lat: number;
  lng: number;
}

/**
 * Additional Kancheepuram District Gram Panchayats across
 * Kancheepuram, Sriperumbudur, Uthiramerur, and Walajabad blocks
 * with exact official Theme-wise PAI Scores (T1–T9).
 */
export const KANCHEEPURAM_DISTRICT_GPS: KancheepuramDistrictGpMeta[] = [
  { id: 'v-devariyambakkam-224474', lgdCode: 224474, name: 'Devariyambakkam', block: 'Walajabad', paiScore: 75.77, t1: 81.51, t2: 82.36, t3: 75.67, t4: 73.76, t5: 63.2, t6: 76.67, t7: 80.67, t8: 80.07, t9: 70.2, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.7905, lng: 79.8211 },
  { id: 'v-keelkadirpur-224008', lgdCode: 224008, name: 'Keelkadirpur', block: 'Kancheepuram', paiScore: 74.36, t1: 69.16, t2: 76, t3: 82.22, t4: 77.36, t5: 67.56, t6: 87.06, t7: 68.03, t8: 66.6, t9: 78, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-valarpuram-224270', lgdCode: 224270, name: 'Valarpuram', block: 'Sriperumbudur', paiScore: 72.71, t1: 81.94, t2: 81.37, t3: 70.38, t4: 74.9, t5: 49.88, t6: 77.59, t7: 83.72, t8: 75.22, t9: 66.29, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-thiruparuthikundram-224028', lgdCode: 224028, name: 'Thiruparuthikundram', block: 'Kancheepuram', paiScore: 71.22, t1: 72.81, t2: 68.32, t3: 77.38, t4: 69.48, t5: 59.52, t6: 82.35, t7: 82.53, t8: 70.59, t9: 61.72, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-vallakottai-224271', lgdCode: 224271, name: 'Vallakottai', block: 'Sriperumbudur', paiScore: 71.07, t1: 74.33, t2: 79.68, t3: 70.58, t4: 73.09, t5: 46.03, t6: 87.06, t7: 82.55, t8: 73.5, t9: 62.26, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-thammanur-224027', lgdCode: 224027, name: 'Thammanur', block: 'Kancheepuram', paiScore: 70.91, t1: 87.51, t2: 70.42, t3: 68.99, t4: 68, t5: 60, t6: 76.67, t7: 82.94, t8: 74.66, t9: 55.01, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-vishar-224033', lgdCode: 224033, name: 'Vishar', block: 'Kancheepuram', paiScore: 70.37, t1: 72.22, t2: 72.55, t3: 69.28, t4: 77.85, t5: 70.95, t6: 76.67, t7: 71.9, t8: 74.58, t9: 51.32, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-kandur-224227', lgdCode: 224227, name: 'Kandur', block: 'Sriperumbudur', paiScore: 70.31, t1: 80.38, t2: 85.81, t3: 57.02, t4: 77.66, t5: 51.69, t6: 82.22, t7: 84.34, t8: 71.11, t9: 53.97, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-keelperamanallur-224009', lgdCode: 224009, name: 'Keelperamanallur', block: 'Kancheepuram', paiScore: 70.26, t1: 64.37, t2: 83.22, t3: 69.82, t4: 66.91, t5: 72.12, t6: 77.78, t7: 70.45, t8: 66.59, t9: 63.35, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-musaravakkam-224017', lgdCode: 224017, name: 'Musaravakkam', block: 'Kancheepuram', paiScore: 70.01, t1: 72, t2: 77.16, t3: 74.36, t4: 73.42, t5: 49.7, t6: 83.15, t7: 79.54, t8: 67.31, t9: 60.18, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-panrutti-224248', lgdCode: 224248, name: 'Panrutti', block: 'Sriperumbudur', paiScore: 69.86, t1: 70.68, t2: 84.05, t3: 64.45, t4: 76.78, t5: 58.3, t6: 69.26, t7: 72.46, t8: 74.62, t9: 61.72, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-vadamangalam-224269', lgdCode: 224269, name: 'Vadamangalam', block: 'Sriperumbudur', paiScore: 69.85, t1: 79.51, t2: 80.83, t3: 46.96, t4: 73.78, t5: 58.16, t6: 80.29, t7: 87.18, t8: 74.53, t9: 58.56, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-manamathy-224425', lgdCode: 224425, name: 'Manamathy', block: 'Uthiramerur', paiScore: 69.84, t1: 87.49, t2: 70.28, t3: 72.69, t4: 72.32, t5: 48.48, t6: 84.71, t7: 58.73, t8: 74.49, t9: 68.04, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-muttavakkam-224019', lgdCode: 224019, name: 'Muttavakkam', block: 'Kancheepuram', paiScore: 69.72, t1: 72.23, t2: 83.7, t3: 62.78, t4: 77.71, t5: 54, t6: 82.22, t7: 75.78, t8: 74.63, t9: 52.58, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-mevalurkuppam-224244', lgdCode: 224244, name: 'Mevalurkuppam', block: 'Sriperumbudur', paiScore: 69.42, t1: 86.48, t2: 75.45, t3: 50.33, t4: 73.64, t5: 55.15, t6: 83.14, t7: 83, t8: 70.57, t9: 57.64, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-kottur-224235', lgdCode: 224235, name: 'Kottur', block: 'Sriperumbudur', paiScore: 69.31, t1: 69.66, t2: 69.17, t3: 66.05, t4: 74.92, t5: 69.32, t6: 84.12, t7: 69.27, t8: 70.93, t9: 54.02, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-putheri-224024', lgdCode: 224024, name: 'Putheri', block: 'Kancheepuram', paiScore: 69.29, t1: 63.42, t2: 73.06, t3: 62.52, t4: 77.88, t5: 67.67, t6: 81.11, t7: 71.5, t8: 74.54, t9: 55.76, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-kurumanjeri-224422', lgdCode: 224422, name: 'Kurumanjeri', block: 'Uthiramerur', paiScore: 69.19, t1: 73.92, t2: 68.89, t3: 79.52, t4: 71.26, t5: 53.82, t6: 84.44, t7: 67.86, t8: 67.73, t9: 60.28, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-vengadu-224273', lgdCode: 224273, name: 'Vengadu', block: 'Sriperumbudur', paiScore: 69, t1: 66.53, t2: 82.31, t3: 66.01, t4: 67.06, t5: 47.85, t6: 82.22, t7: 86.06, t8: 70.81, t9: 60.97, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-sogandy-224264', lgdCode: 224264, name: 'Sogandy', block: 'Sriperumbudur', paiScore: 68.99, t1: 78.81, t2: 82.63, t3: 56.88, t4: 73.77, t5: 44.62, t6: 82.22, t7: 87.88, t8: 74.86, t9: 53.68, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-thirupulivanam-224460', lgdCode: 224460, name: 'Thirupulivanam', block: 'Uthiramerur', paiScore: 68.91, t1: 74.01, t2: 69.16, t3: 72.61, t4: 74.42, t5: 52.84, t6: 85, t7: 73.51, t8: 71.62, t9: 53.56, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-punjarasanthangal-224023', lgdCode: 224023, name: 'Punjarasanthangal', block: 'Kancheepuram', paiScore: 68.91, t1: 56.24, t2: 67.22, t3: 71.23, t4: 77.85, t5: 65.27, t6: 87.06, t7: 66.14, t8: 70.67, t9: 62.9, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-eraiyur-224222', lgdCode: 224222, name: 'Eraiyur', block: 'Sriperumbudur', paiScore: 68.66, t1: 73.8, t2: 67.1, t3: 61.5, t4: 60.78, t5: 57.27, t6: 86.25, t7: 77.16, t8: 73.62, t9: 65.28, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-thiruppukuzhi-224030', lgdCode: 224030, name: 'Thiruppukuzhi', block: 'Kancheepuram', paiScore: 68.59, t1: 72.49, t2: 57.81, t3: 63.3, t4: 77.13, t5: 59.18, t6: 81.11, t7: 77.41, t8: 74.68, t9: 59.18, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-karuppadithattadai-224005', lgdCode: 224005, name: 'Karuppadithattadai', block: 'Kancheepuram', paiScore: 68.52, t1: 64.37, t2: 78.01, t3: 70.06, t4: 72.85, t5: 52.81, t6: 87.06, t7: 68.35, t8: 66.88, t9: 61.82, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-sivapuram-224263', lgdCode: 224263, name: 'Sivapuram', block: 'Sriperumbudur', paiScore: 68.51, t1: 83.17, t2: 81.8, t3: 48.23, t4: 77.99, t5: 48.88, t6: 82.22, t7: 88.02, t8: 70.48, t9: 52.14, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-nemili-224246', lgdCode: 224246, name: 'Nemili', block: 'Sriperumbudur', paiScore: 68.5, t1: 73.4, t2: 77.78, t3: 54.8, t4: 67.55, t5: 66.32, t6: 77.5, t7: 66.25, t8: 80.82, t9: 57.12, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-mathur-224241', lgdCode: 224241, name: 'Mathur', block: 'Sriperumbudur', paiScore: 68.45, t1: 75.19, t2: 73.33, t3: 57, t4: 77.89, t5: 48.77, t6: 81.18, t7: 75.42, t8: 74.07, t9: 60.95, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-pichivakkam-224252', lgdCode: 224252, name: 'Pichivakkam', block: 'Sriperumbudur', paiScore: 68.44, t1: 81.83, t2: 77.5, t3: 53.33, t4: 77.34, t5: 48.16, t6: 81.18, t7: 81.78, t8: 75.03, t9: 52.52, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-thimmasamudram-224029', lgdCode: 224029, name: 'Thimmasamudram', block: 'Kancheepuram', paiScore: 68.4, t1: 66.07, t2: 66.22, t3: 63.55, t4: 76.55, t5: 65.79, t6: 81.76, t7: 76.06, t8: 70.84, t9: 53.13, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-mahanyam-224238', lgdCode: 224238, name: 'Mahanyam', block: 'Sriperumbudur', paiScore: 68.31, t1: 74.32, t2: 81.57, t3: 58.01, t4: 77.25, t5: 59.46, t6: 76.67, t7: 67.4, t8: 66.83, t9: 58.03, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-damal-224000', lgdCode: 224000, name: 'Damal', block: 'Kancheepuram', paiScore: 68.21, t1: 80.18, t2: 72.83, t3: 58.93, t4: 75.09, t5: 55.25, t6: 81.53, t7: 79.36, t8: 70.37, t9: 49.15, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-muthavedu-224018', lgdCode: 224018, name: 'Muthavedu', block: 'Kancheepuram', paiScore: 68.19, t1: 74.43, t2: 68.48, t3: 82.09, t4: 61.87, t5: 51.15, t6: 87.78, t7: 77.74, t8: 70.68, t9: 49.89, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-kaliyaampoondi-224409', lgdCode: 224409, name: 'Kaliyaampoondi', block: 'Uthiramerur', paiScore: 68.19, t1: 80.65, t2: 70.24, t3: 66.69, t4: 70.19, t5: 48.69, t6: 77.22, t7: 71.26, t8: 70.71, t9: 63.46, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-katrampakkam-224230', lgdCode: 224230, name: 'Katrampakkam', block: 'Sriperumbudur', paiScore: 68.17, t1: 67.48, t2: 76.21, t3: 57.3, t4: 76.57, t5: 58.68, t6: 83.61, t7: 70.82, t8: 75.04, t9: 54.03, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-salavakkam-224450', lgdCode: 224450, name: 'Salavakkam', block: 'Uthiramerur', paiScore: 68.03, t1: 77.79, t2: 67.83, t3: 74.11, t4: 62.71, t5: 56.21, t6: 83.33, t7: 69.65, t8: 66.57, t9: 58.58, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-kaliyapettai-224410', lgdCode: 224410, name: 'Kaliyapettai', block: 'Uthiramerur', paiScore: 68, t1: 87.21, t2: 74.27, t3: 65.69, t4: 65.49, t5: 51.88, t6: 75.56, t7: 81.58, t8: 62.58, t9: 55.76, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-keelambi-224007', lgdCode: 224007, name: 'Keelambi', block: 'Kancheepuram', paiScore: 67.89, t1: 69.77, t2: 57.22, t3: 57.2, t4: 77.49, t5: 69.07, t6: 82.22, t7: 75.65, t8: 66.7, t9: 60.44, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-pennalur-224250', lgdCode: 224250, name: 'Pennalur', block: 'Sriperumbudur', paiScore: 67.87, t1: 75.76, t2: 80.83, t3: 44.96, t4: 76.07, t5: 57.86, t6: 81.18, t7: 81.03, t8: 74.39, t9: 51.55, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-thenneri-224512', lgdCode: 224512, name: 'Thenneri', block: 'Walajabad', paiScore: 67.69, t1: 63.35, t2: 67.59, t3: 67.57, t4: 77.86, t5: 61.69, t6: 83.61, t7: 65.46, t8: 66.52, t9: 58.95, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.7905, lng: 79.8211 },
  { id: 'v-kunnam-224236', lgdCode: 224236, name: 'Kunnam', block: 'Sriperumbudur', paiScore: 67.65, t1: 79.44, t2: 72.5, t3: 52, t4: 75.8, t5: 44.66, t6: 81.18, t7: 80.93, t8: 74.88, t9: 59.48, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-hanumanthandalam-224407', lgdCode: 224407, name: 'Hanumanthandalam', block: 'Uthiramerur', paiScore: 67.63, t1: 74.12, t2: 71.1, t3: 69.73, t4: 76.53, t5: 56.47, t6: 78.89, t7: 68.97, t8: 62.72, t9: 54.6, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-magaral-224014', lgdCode: 224014, name: 'Magaral', block: 'Kancheepuram', paiScore: 67.6, t1: 65.3, t2: 70.77, t3: 54.69, t4: 77.8, t5: 59.78, t6: 80, t7: 74.91, t8: 66.78, t9: 62.64, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-gunduperumbedu-224224', lgdCode: 224224, name: 'Gunduperumbedu', block: 'Sriperumbudur', paiScore: 67.53, t1: 73.81, t2: 70.94, t3: 57.34, t4: 74.71, t5: 56.35, t6: 78.24, t7: 75.41, t8: 70.76, t9: 55.36, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-varanavasi-224523', lgdCode: 224523, name: 'Varanavasi', block: 'Walajabad', paiScore: 67.51, t1: 69.81, t2: 76.25, t3: 58.31, t4: 73.81, t5: 51.22, t6: 76.67, t7: 74.84, t8: 74.7, t9: 57.88, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.7905, lng: 79.8211 },
  { id: 'v-olakkolpattu-224021', lgdCode: 224021, name: 'Olakkolpattu', block: 'Kancheepuram', paiScore: 67.46, t1: 68.88, t2: 68.01, t3: 49.53, t4: 77.58, t5: 68.51, t6: 82.22, t7: 76.9, t8: 66.87, t9: 55.47, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-pullalur-224501', lgdCode: 224501, name: 'Pullalur', block: 'Walajabad', paiScore: 67.44, t1: 58.71, t2: 67.77, t3: 65.81, t4: 77.12, t5: 52.49, t6: 80.37, t7: 66.77, t8: 76.42, t9: 66.36, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.7905, lng: 79.8211 },
  { id: 'v-rettamangalam-224449', lgdCode: 224449, name: 'Rettamangalam', block: 'Uthiramerur', paiScore: 67.43, t1: 70.47, t2: 69.6, t3: 66, t4: 63.46, t5: 57.16, t6: 72.22, t7: 76.63, t8: 74.67, t9: 59.37, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-gunagarampakkam-224223', lgdCode: 224223, name: 'Gunagarampakkam', block: 'Sriperumbudur', paiScore: 67.35, t1: 81.9, t2: 65.71, t3: 43.84, t4: 77.38, t5: 62.93, t6: 82.22, t7: 81.74, t8: 75.01, t9: 49.26, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-konerikuppam-224012', lgdCode: 224012, name: 'Konerikuppam', block: 'Kancheepuram', paiScore: 67.22, t1: 66.12, t2: 60.59, t3: 66.62, t4: 75.86, t5: 55.6, t6: 81.39, t7: 70.83, t8: 66.88, t9: 64.54, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-purisai-224502', lgdCode: 224502, name: 'Purisai', block: 'Walajabad', paiScore: 67.19, t1: 70.71, t2: 65.88, t3: 50.2, t4: 76.79, t5: 60.7, t6: 79.44, t7: 77.29, t8: 70.85, t9: 58.82, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.7905, lng: 79.8211 },
  { id: 'v-anambakkam-224398', lgdCode: 224398, name: 'Anambakkam', block: 'Uthiramerur', paiScore: 67.18, t1: 76.43, t2: 74.9, t3: 75.81, t4: 65.72, t5: 47.63, t6: 70, t7: 71.09, t8: 71.12, t9: 57.94, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-thandalam-224265', lgdCode: 224265, name: 'Thandalam', block: 'Sriperumbudur', paiScore: 67.11, t1: 78.3, t2: 80.83, t3: 51.11, t4: 65.22, t5: 48.3, t6: 76.47, t7: 81.79, t8: 74.49, t9: 58.13, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-valathottam-224031', lgdCode: 224031, name: 'Valathottam', block: 'Kancheepuram', paiScore: 67.1, t1: 63.03, t2: 70.54, t3: 58.88, t4: 75.3, t5: 68.11, t6: 76.67, t7: 70.79, t8: 74.72, t9: 50.64, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-kalakattoor-224002', lgdCode: 224002, name: 'Kalakattoor', block: 'Kancheepuram', paiScore: 67.03, t1: 69.47, t2: 75.57, t3: 55.32, t4: 76.25, t5: 53.4, t6: 82.69, t7: 72.25, t8: 70.52, t9: 54.82, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-elayanarvelur-224001', lgdCode: 224001, name: 'Elayanarvelur', block: 'Kancheepuram', paiScore: 67.01, t1: 61.01, t2: 77.91, t3: 48.79, t4: 77.29, t5: 70.4, t6: 82.22, t7: 64.02, t8: 74.86, t9: 54.76, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-madur-224423', lgdCode: 224423, name: 'Madur', block: 'Uthiramerur', paiScore: 67.01, t1: 73.48, t2: 68.99, t3: 80.73, t4: 64.32, t5: 48.5, t6: 76.47, t7: 68.38, t8: 66.33, t9: 61.56, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-thottanaval-224463', lgdCode: 224463, name: 'Thottanaval', block: 'Uthiramerur', paiScore: 66.98, t1: 78.02, t2: 70.65, t3: 66.9, t4: 68.5, t5: 52.38, t6: 74.44, t7: 69.09, t8: 71.1, t9: 56.11, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-edayarpakkam-224220', lgdCode: 224220, name: 'Edayarpakkam', block: 'Sriperumbudur', paiScore: 66.95, t1: 77.85, t2: 73.01, t3: 64.33, t4: 71.69, t5: 52.45, t6: 68.89, t7: 83.26, t8: 74.85, t9: 45.76, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-ravathanallur-224448', lgdCode: 224448, name: 'Ravathanallur', block: 'Uthiramerur', paiScore: 66.85, t1: 77.09, t2: 71.63, t3: 71.39, t4: 59.95, t5: 48.29, t6: 74.44, t7: 68.1, t8: 77.42, t9: 59.56, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-mambakkam-224239', lgdCode: 224239, name: 'Mambakkam', block: 'Sriperumbudur', paiScore: 66.84, t1: 79.8, t2: 52.5, t3: 44, t4: 78, t5: 54.83, t6: 86.25, t7: 88, t8: 74.75, t9: 59.55, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-chinnalambadi-224403', lgdCode: 224403, name: 'Chinnalambadi', block: 'Uthiramerur', paiScore: 66.73, t1: 75.1, t2: 73.9, t3: 77.41, t4: 73.33, t5: 48.51, t6: 71.67, t7: 68.25, t8: 66.66, t9: 52.62, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-thulasapuram-224268', lgdCode: 224268, name: 'Thulasapuram', block: 'Sriperumbudur', paiScore: 66.72, t1: 73.01, t2: 80.83, t3: 41.11, t4: 76.21, t5: 62.46, t6: 81.18, t7: 86.69, t8: 70.39, t9: 45.81, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-vedal-224524', lgdCode: 224524, name: 'Vedal', block: 'Walajabad', paiScore: 66.7, t1: 68.31, t2: 73.06, t3: 76.13, t4: 77.84, t5: 48.96, t6: 87.78, t7: 65.6, t8: 66.59, t9: 47.05, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.7905, lng: 79.8211 },
  { id: 'v-pondur-224255', lgdCode: 224255, name: 'Pondur', block: 'Sriperumbudur', paiScore: 66.65, t1: 60.94, t2: 77.57, t3: 55.66, t4: 77.09, t5: 52.32, t6: 77.78, t7: 70.69, t8: 71.48, t9: 62.19, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-thirumukudal-224461', lgdCode: 224461, name: 'Thirumukudal', block: 'Uthiramerur', paiScore: 66.64, t1: 73.59, t2: 67, t3: 75.66, t4: 66.78, t5: 48.25, t6: 73.21, t7: 70.95, t8: 70.6, t9: 58.81, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-menallur-224430', lgdCode: 224430, name: 'Menallur', block: 'Uthiramerur', paiScore: 66.55, t1: 77.29, t2: 72.96, t3: 72.99, t4: 62.88, t5: 46.39, t6: 70, t7: 69.35, t8: 73.66, t9: 59.61, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-arumbuliyur-224401', lgdCode: 224401, name: 'Arumbuliyur', block: 'Uthiramerur', paiScore: 66.53, t1: 85.19, t2: 67.56, t3: 69.3, t4: 74.79, t5: 41.91, t6: 81.11, t7: 75.87, t8: 54.66, t9: 60.74, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-sirunaiperugal-224026', lgdCode: 224026, name: 'Sirunaiperugal', block: 'Kancheepuram', paiScore: 66.52, t1: 60.17, t2: 66.22, t3: 62.67, t4: 77.88, t5: 62.69, t6: 82.22, t7: 68.82, t8: 70.61, t9: 52.39, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-sirukaveripakkam-224025', lgdCode: 224025, name: 'Sirukaveripakkam', block: 'Kancheepuram', paiScore: 66.5, t1: 79.96, t2: 56.42, t3: 52.04, t4: 76.73, t5: 58.73, t6: 82.22, t7: 77.41, t8: 66.56, t9: 56.78, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-kannanthangal-224228', lgdCode: 224228, name: 'Kannanthangal', block: 'Sriperumbudur', paiScore: 66.48, t1: 77.45, t2: 86.39, t3: 56.35, t4: 75.3, t5: 45.71, t6: 82.22, t7: 68.14, t8: 74.78, t9: 46.65, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-kolivakkam-224011', lgdCode: 224011, name: 'Kolivakkam', block: 'Kancheepuram', paiScore: 66.18, t1: 60.28, t2: 60.8, t3: 60.72, t4: 77.27, t5: 64.6, t6: 82.22, t7: 66.39, t8: 69.34, t9: 57.93, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-balnallur-224217', lgdCode: 224217, name: 'Balnallur', block: 'Sriperumbudur', paiScore: 66.17, t1: 75.42, t2: 64.92, t3: 55.06, t4: 66.58, t5: 53.92, t6: 85.1, t7: 73.1, t8: 75.66, t9: 53.42, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-keelottivakkam-224484', lgdCode: 224484, name: 'Keelottivakkam', block: 'Walajabad', paiScore: 66.12, t1: 67.86, t2: 64.74, t3: 61.96, t4: 77.24, t5: 55.41, t6: 81.39, t7: 67.78, t8: 66.92, t9: 56.18, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.7905, lng: 79.8211 },
  { id: 'v-karai-224481', lgdCode: 224481, name: 'Karai', block: 'Walajabad', paiScore: 66.08, t1: 65.73, t2: 56.77, t3: 70.44, t4: 76.05, t5: 48.93, t6: 76.67, t7: 71.53, t8: 71.03, t9: 63.09, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.7905, lng: 79.8211 },
  { id: 'v-sengadu-224260', lgdCode: 224260, name: 'Sengadu', block: 'Sriperumbudur', paiScore: 66.05, t1: 81.73, t2: 70, t3: 44.13, t4: 75.24, t5: 45.82, t6: 81.18, t7: 87.15, t8: 74.9, t9: 51.9, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-kunnavakkam-224487', lgdCode: 224487, name: 'Kunnavakkam', block: 'Walajabad', paiScore: 66, t1: 62.79, t2: 67.65, t3: 58.58, t4: 77.08, t5: 59.08, t6: 72.59, t7: 71.68, t8: 68.12, t9: 59.17, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.7905, lng: 79.8211 },
  { id: 'v-thiruvangaranai-224515', lgdCode: 224515, name: 'Thiruvangaranai', block: 'Walajabad', paiScore: 65.97, t1: 65.16, t2: 72.02, t3: 64.16, t4: 69.39, t5: 52.43, t6: 78.52, t7: 72.84, t8: 70.65, t9: 53.45, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.7905, lng: 79.8211 },
  { id: 'v-thirumangalam-224267', lgdCode: 224267, name: 'Thirumangalam', block: 'Sriperumbudur', paiScore: 65.96, t1: 79.78, t2: 76.85, t3: 42.22, t4: 77.45, t5: 48.52, t6: 77.25, t7: 75.7, t8: 74.48, t9: 55.75, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-kavanthandalam-224006', lgdCode: 224006, name: 'Kavanthandalam', block: 'Kancheepuram', paiScore: 65.92, t1: 64.16, t2: 75.89, t3: 50.05, t4: 77.58, t5: 69.4, t6: 80.37, t7: 59.86, t8: 73.4, t9: 50.76, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-ekanampettai-224475', lgdCode: 224475, name: 'Ekanampettai', block: 'Walajabad', paiScore: 65.86, t1: 77.01, t2: 71.08, t3: 57.95, t4: 70.16, t5: 57.51, t6: 66.67, t7: 69.04, t8: 66.55, t9: 59.47, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.7905, lng: 79.8211 },
  { id: 'v-ozhugarai-224436', lgdCode: 224436, name: 'Ozhugarai', block: 'Uthiramerur', paiScore: 65.85, t1: 79.09, t2: 71.01, t3: 72.71, t4: 64.07, t5: 47.14, t6: 74.44, t7: 68.84, t8: 71.52, t9: 51.51, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.6152, lng: 79.7547 },
  { id: 'v-arpaakkam-223996', lgdCode: 223996, name: 'Arpaakkam', block: 'Kancheepuram', paiScore: 65.85, t1: 71.91, t2: 62.84, t3: 56.21, t4: 77.7, t5: 48.65, t6: 76.67, t7: 75.35, t8: 70.95, t9: 59.13, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.8342, lng: 79.7036 },
  { id: 'v-perinjambakkam-224251', lgdCode: 224251, name: 'Perinjambakkam', block: 'Sriperumbudur', paiScore: 65.81, t1: 76.92, t2: 78.18, t3: 47.13, t4: 74.85, t5: 45.39, t6: 82.22, t7: 75.29, t8: 70.79, t9: 54.88, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
  { id: 'v-melmaduramangalam-224242', lgdCode: 224242, name: 'Melmaduramangalam', block: 'Sriperumbudur', paiScore: 65.7, t1: 77.87, t2: 74.17, t3: 38.92, t4: 77.95, t5: 60.05, t6: 81.18, t7: 80.29, t8: 71.23, t9: 46.71, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1150000, lat: 12.9674, lng: 79.9419 },
];

export function buildKancheepuramDistrictVillage(meta: KancheepuramDistrictGpMeta): Village {
  const gpEn = `${meta.name} Gram Panchayat`;
  const indicators = buildKundrathurIndicators(meta);
  const lowest = indicators.reduce((min, cur) => (cur.score < min.score ? cur : min), indicators[0]);

  return {
    id: meta.id,
    name: {
      en: gpEn,
      ta: `${meta.name} கிராம பஞ்சாயத்து`,
      hi: `${meta.name} ग्राम पंचायत`,
    },
    district: 'Kancheepuram',
    block: meta.block,
    state: 'Tamil Nadu',
    paiScore: meta.paiScore,
    totalFunds: meta.totalFunds,
    allocatedFunds: meta.allocatedFunds,
    spentFunds: meta.spentFunds,
    centerLat: meta.lat,
    centerLng: meta.lng,
    paiIndicators: indicators,
    nextSabha: {
      date: '2026-12-10',
      time: '10:30 AM',
      venue: {
        en: `${meta.name} Panchayat Office, ${meta.block} Block`,
        ta: `${meta.name} பஞ்சாயத்து அலுவலகம், ${meta.block} ஒன்றியம்`,
        hi: `${meta.name} पंचायत कार्यालय, ${meta.block} ब्लॉक`,
      },
      isTomorrow: false,
      lackingPaiArea: {
        en: `${lowest.label.en} (${lowest.score}/100) — LGD Code ${meta.lgdCode}`,
        ta: `${lowest.label.ta} (${lowest.score}/100) — LGD குறியீடு ${meta.lgdCode}`,
        hi: `${lowest.label.hi} (${lowest.score}/100) — LGD कोड ${meta.lgdCode}`,
      },
      manualMessage: {
        en: `${meta.name} residents: attend the upcoming Gram Sabha to review PAI indicators and local works.`,
        ta: `${meta.name} மக்கள் வரவிருக்கும் கிராம சபையில் கலந்து கொண்டு PAI குறியீடுகள் மற்றும் பணிகளை ஆய்வு செய்யவும்.`,
        hi: `${meta.name} निवासी आगामी ग्राम सभा में शामिल होकर PAI संकेतकों और स्थानीय कार्यों की समीक्षा करें।`,
      },
      publishedAt: '2026-12-01 09:00 AM',
    },
  };
}
