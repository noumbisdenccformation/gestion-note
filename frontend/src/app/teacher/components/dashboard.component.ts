import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { User } from '../../shared/models/user.model';

@Component({
  selector: 'app-teacher-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <header class="bg-white shadow">
        <div class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 class="text-3xl font-bold text-gray-900">Interface Enseignant</h1>
          <div class="flex items-center space-x-4">
            <span class="text-gray-700">{{ currentUser?.firstName }} {{ currentUser?.lastName }}</span>
            <button (click)="logout()" class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md">
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Saisie des notes -->
          <div class="lg:col-span-2 bg-white shadow rounded-lg p-6">
            <h2 class="text-xl font-semibold mb-4">Saisie des notes</h2>
            <form class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <select class="border rounded-md px-3 py-2">
                  <option>Sélectionner une matière</option>
                  <option>Mathématiques</option>
                  <option>Physique</option>
                  <option>Informatique</option>
                </select>
                <select class="border rounded-md px-3 py-2">
                  <option>Sélectionner un étudiant</option>
                  <option>Pierre Dupont</option>
                  <option>Sophie Bernard</option>
                  <option>Lucas Moreau</option>
                </select>
              </div>
              <div class="grid grid-cols-3 gap-4">
                <input type="number" placeholder="Note /20" min="0" max="20" step="0.5" class="border rounded-md px-3 py-2">
                <select class="border rounded-md px-3 py-2">
                  <option>Type d'évaluation</option>
                  <option>Examen</option>
                  <option>Contrôle</option>
                  <option>Devoir</option>
                  <option>Projet</option>
                </select>
                <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                  Ajouter
                </button>
              </div>
              <textarea placeholder="Commentaire (optionnel)" class="w-full border rounded-md px-3 py-2" rows="2"></textarea>
            </form>
          </div>

          <!-- Statistiques -->
          <div class="space-y-6">
            <div class="bg-white shadow rounded-lg p-6">
              <h3 class="text-lg font-semibold mb-4">Mes matières</h3>
              <div class="space-y-3">
                <div class="flex justify-between items-center p-3 bg-blue-50 rounded">
                  <span>Mathématiques</span>
                  <span class="text-sm text-gray-600">24 notes</span>
                </div>
                <div class="flex justify-between items-center p-3 bg-green-50 rounded">
                  <span>Physique</span>
                  <span class="text-sm text-gray-600">18 notes</span>
                </div>
                <div class="flex justify-between items-center p-3 bg-purple-50 rounded">
                  <span>Informatique</span>
                  <span class="text-sm text-gray-600">15 notes</span>
                </div>
              </div>
            </div>

            <div class="bg-white shadow rounded-lg p-6">
              <h3 class="text-lg font-semibold mb-4">Actions rapides</h3>
              <div class="space-y-2">
                <button class="w-full text-left px-3 py-2 text-blue-600 hover:bg-blue-50 rounded">
                  📊 Voir les statistiques
                </button>
                <button class="w-full text-left px-3 py-2 text-green-600 hover:bg-green-50 rounded">
                  📥 Exporter les notes
                </button>
                <button class="w-full text-left px-3 py-2 text-purple-600 hover:bg-purple-50 rounded">
                  ⚙️ Gérer les coefficients
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Liste des notes récentes -->
        <div class="mt-8 bg-white shadow rounded-lg">
          <div class="px-6 py-4 border-b">
            <h3 class="text-lg font-semibold">Notes récemment saisies</h3>
          </div>
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Étudiant</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Matière</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Note</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Pierre Dupont</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Mathématiques</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">16/20</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Examen</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">18/09/2024</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button class="text-blue-600 hover:text-blue-900 mr-3">Modifier</button>
                    <button class="text-red-600 hover:text-red-900">Supprimer</button>
                  </td>
                </tr>
                <tr>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Sophie Bernard</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Physique</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">18/20</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Contrôle</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">17/09/2024</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button class="text-blue-600 hover:text-blue-900 mr-3">Modifier</button>
                    <button class="text-red-600 hover:text-red-900">Supprimer</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  `
})
export class TeacherDashboardComponent implements OnInit {
  currentUser: User | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
  }

  logout(): void {
    this.authService.logout().subscribe();
  }
}