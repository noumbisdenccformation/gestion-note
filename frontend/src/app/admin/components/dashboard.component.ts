import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { User } from '../../shared/models/user.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <header class="bg-white shadow">
        <div class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 class="text-3xl font-bold text-gray-900">Administration</h1>
          <div class="flex items-center space-x-4">
            <span class="text-gray-700">{{ currentUser?.firstName }} {{ currentUser?.lastName }}</span>
            <button (click)="logout()" class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md">
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <!-- Statistiques globales -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="p-5">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <span class="text-white text-sm">👥</span>
                  </div>
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dl>
                    <dt class="text-sm font-medium text-gray-500 truncate">Étudiants</dt>
                    <dd class="text-lg font-medium text-gray-900">156</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="p-5">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <span class="text-white text-sm">👨‍🏫</span>
                  </div>
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dl>
                    <dt class="text-sm font-medium text-gray-500 truncate">Enseignants</dt>
                    <dd class="text-lg font-medium text-gray-900">12</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="p-5">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                    <span class="text-white text-sm">📚</span>
                  </div>
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dl>
                    <dt class="text-sm font-medium text-gray-500 truncate">Matières</dt>
                    <dd class="text-lg font-medium text-gray-900">24</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="p-5">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    <span class="text-white text-sm">📊</span>
                  </div>
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dl>
                    <dt class="text-sm font-medium text-gray-500 truncate">Moyenne générale</dt>
                    <dd class="text-lg font-medium text-gray-900">14.8/20</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Gestion des utilisateurs -->
          <div class="bg-white shadow rounded-lg">
            <div class="px-6 py-4 border-b border-gray-200">
              <h3 class="text-lg font-medium text-gray-900">Gestion des utilisateurs</h3>
            </div>
            <div class="p-6">
              <div class="space-y-4">
                <button class="w-full text-left px-4 py-3 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200">
                  <div class="flex items-center">
                    <span class="text-blue-600 mr-3">👤</span>
                    <div>
                      <div class="font-medium text-blue-900">Créer un nouvel utilisateur</div>
                      <div class="text-sm text-blue-600">Ajouter étudiant, enseignant ou admin</div>
                    </div>
                  </div>
                </button>
                
                <button class="w-full text-left px-4 py-3 bg-green-50 hover:bg-green-100 rounded-lg border border-green-200">
                  <div class="flex items-center">
                    <span class="text-green-600 mr-3">📋</span>
                    <div>
                      <div class="font-medium text-green-900">Gérer les comptes existants</div>
                      <div class="text-sm text-green-600">Modifier, désactiver ou supprimer</div>
                    </div>
                  </div>
                </button>

                <button class="w-full text-left px-4 py-3 bg-purple-50 hover:bg-purple-100 rounded-lg border border-purple-200">
                  <div class="flex items-center">
                    <span class="text-purple-600 mr-3">📊</span>
                    <div>
                      <div class="font-medium text-purple-900">Import/Export en masse</div>
                      <div class="text-sm text-purple-600">Fichiers CSV ou Excel</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <!-- Gestion académique -->
          <div class="bg-white shadow rounded-lg">
            <div class="px-6 py-4 border-b border-gray-200">
              <h3 class="text-lg font-medium text-gray-900">Gestion académique</h3>
            </div>
            <div class="p-6">
              <div class="space-y-4">
                <button class="w-full text-left px-4 py-3 bg-orange-50 hover:bg-orange-100 rounded-lg border border-orange-200">
                  <div class="flex items-center">
                    <span class="text-orange-600 mr-3">📚</span>
                    <div>
                      <div class="font-medium text-orange-900">Catalogue des matières</div>
                      <div class="text-sm text-orange-600">Créer et gérer les matières</div>
                    </div>
                  </div>
                </button>
                
                <button class="w-full text-left px-4 py-3 bg-teal-50 hover:bg-teal-100 rounded-lg border border-teal-200">
                  <div class="flex items-center">
                    <span class="text-teal-600 mr-3">📅</span>
                    <div>
                      <div class="font-medium text-teal-900">Gestion des semestres</div>
                      <div class="text-sm text-teal-600">Créer et configurer les périodes</div>
                    </div>
                  </div>
                </button>

                <button class="w-full text-left px-4 py-3 bg-red-50 hover:bg-red-100 rounded-lg border border-red-200">
                  <div class="flex items-center">
                    <span class="text-red-600 mr-3">📄</span>
                    <div>
                      <div class="font-medium text-red-900">Génération de relevés PDF</div>
                      <div class="text-sm text-red-600">Relevés individuels ou en masse</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Statistiques de réussite -->
        <div class="mt-8 bg-white shadow rounded-lg">
          <div class="px-6 py-4 border-b border-gray-200">
            <h3 class="text-lg font-medium text-gray-900">Statistiques de réussite par matière</h3>
          </div>
          <div class="p-6">
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Matière</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Enseignant</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Moyenne</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Taux de réussite</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nb étudiants</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Mathématiques</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Jean Martin</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">15.3/20</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-green-600">87%</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">156</td>
                  </tr>
                  <tr>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Physique</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Jean Martin</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-blue-600 font-semibold">13.8/20</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-blue-600">78%</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">156</td>
                  </tr>
                  <tr>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Français</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Marie Durand</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-purple-600 font-semibold">14.7/20</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-purple-600">82%</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">156</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  currentUser: User | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
  }

  logout(): void {
    this.authService.logout().subscribe();
  }
}