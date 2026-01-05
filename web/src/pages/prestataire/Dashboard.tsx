import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Star, Ticket, TrendingUp, Users, Clock, CheckCircle, AlertCircle, XCircle } from 'lucide-react';




interface Ticket {
  id?: string;
  userId: string;
  prestataireId: string;
  serviceId: string;
  statut: 'en_attente' | 'en_cours' | 'terminé' | 'annulé';
  createdAt: string;
  updatedAt: string,
  estimatedTime: number; 
  position: number;
  startedAt?: string;
  closedAt?: string;
  canceledAt?: string,
  secretKey: string
}



// Données de démonstration
const generateMockData = () => {
  const today = new Date();
  const ticketsParJour = [];
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    ticketsParJour.push({
      date: date.toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' }),
      tickets: Math.floor(Math.random() * 50) + 10,
      termines: Math.floor(Math.random() * 40) + 5,
      enCours: Math.floor(Math.random() * 15) + 2
    });
  }
  
  return { ticketsParJour };
};

const DashboardOverview: React.FC = () => {
  const [data, setData] = useState(generateMockData());
  const [selectedPeriod, setSelectedPeriod] = useState('30j');

  // Calculs des métriques
  const totalTickets = data.ticketsParJour.reduce((sum, day) => sum + day.tickets, 0);
  const ticketsTermines = data.ticketsParJour.reduce((sum, day) => sum + day.termines, 0);
  const ticketsEnCours = data.ticketsParJour.reduce((sum, day) => sum + day.enCours, 0);
  const tauxCompletion = Math.round((ticketsTermines / totalTickets) * 100);
  
  // Note globale simulée
  const noteGlobale = 4.6;
  const nombreAvis = 1248;
  
  // Données pour le graphique en secteurs
  const pieData = [
    { name: 'Terminés', value: ticketsTermines, color: '#10b981' },
    { name: 'En cours', value: ticketsEnCours, color: '#f59e0b' },
    { name: 'En attente', value: totalTickets - ticketsTermines - ticketsEnCours, color: '#6b7280' },
  ];

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    change?: string;
    icon: React.ReactNode;
    color: string;
  }> = ({ title, value, change, icon, color }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {change && (
            <p className="text-sm text-green-600 mt-1 flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" />
              {change}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );

  const RatingDisplay: React.FC<{ rating: number }> = ({ rating }) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-5 h-5 ${
              star <= rating
                ? 'text-yellow-400 fill-current'
                : star - rating < 1
                ? 'text-yellow-400 fill-current opacity-50'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Vue d'ensemble</h1>
          <p className="text-gray-600">Tableau de bord de votre entreprise</p>
        </div>

        {/* Cartes de statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Tickets"
            value={totalTickets.toLocaleString()}
            change="+12% ce mois"
            icon={<Ticket className="w-6 h-6 text-white" />}
            color="bg-blue-500"
          />
          
          <StatCard
            title="Tickets Terminés"
            value={ticketsTermines.toLocaleString()}
            change="+8% ce mois"
            icon={<CheckCircle className="w-6 h-6 text-white" />}
            color="bg-green-500"
          />
          
          <StatCard
            title="Taux de Completion"
            value={`${tauxCompletion}%`}
            change="+5% ce mois"
            icon={<TrendingUp className="w-6 h-6 text-white" />}
            color="bg-purple-500"
          />
          
          <StatCard
            title="Temps Moyen"
            value="2.4h"
            change="-15min ce mois"
            icon={<Clock className="w-6 h-6 text-white" />}
            color="bg-orange-500"
          />
        </div>

        {/* Note globale et graphiques */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Note globale */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Note Globale Entreprise</h3>
            <div className="text-center">
              <div className="text-5xl font-bold text-gray-900 mb-2">{noteGlobale}</div>
              <RatingDisplay rating={noteGlobale} />
              <p className="text-gray-600 mt-2">Basé sur {nombreAvis.toLocaleString()} avis</p>
              
              {/* Répartition des étoiles */}
              <div className="mt-6 space-y-2">
                {[5, 4, 3, 2, 1].map((stars) => {
                  const percentage = Math.random() * 30 + (stars === 5 ? 40 : stars === 4 ? 30 : 10);
                  return (
                    <div key={stars} className="flex items-center text-sm">
                      <span className="w-3 text-right">{stars}</span>
                      <Star className="w-4 h-4 text-yellow-400 mx-1" />
                      <div className="flex-1 bg-gray-200 rounded-full h-2 ml-2">
                        <div
                          className="bg-yellow-400 h-2 rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="ml-2 text-gray-600">{Math.round(percentage)}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Répartition des tickets */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Répartition des Tickets</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Métriques rapides */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Métriques Rapides</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Users className="w-5 h-5 text-blue-500 mr-2" />
                  <span className="text-gray-600">Clients Actifs</span>
                </div>
                <span className="font-semibold">1,247</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  <span className="text-gray-600">Services Actifs</span>
                </div>
                <span className="font-semibold">156</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <AlertCircle className="w-5 h-5 text-yellow-500 mr-2" />
                  <span className="text-gray-600">En Attente</span>
                </div>
                <span className="font-semibold">{totalTickets - ticketsTermines - ticketsEnCours}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <XCircle className="w-5 h-5 text-red-500 mr-2" />
                  <span className="text-gray-600">Annulés (7j)</span>
                </div>
                <span className="font-semibold">23</span>
              </div>
            </div>
          </div>
        </div>

        {/* Graphique des tickets par jour */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Tickets par Jour</h3>
            <div className="flex space-x-2">
              {['7j', '30j', '90j'].map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    selectedPeriod === period
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.ticketsParJour}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="date" 
                  stroke="#6b7280"
                  fontSize={12}
                />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="tickets" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: '#1d4ed8' }}
                  name="Total Tickets"
                />
                <Line 
                  type="monotone" 
                  dataKey="termines" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  dot={{ fill: '#10b981', strokeWidth: 2, r: 3 }}
                  name="Terminés"
                />
                <Line 
                  type="monotone" 
                  dataKey="enCours" 
                  stroke="#f59e0b" 
                  strokeWidth={2}
                  dot={{ fill: '#f59e0b', strokeWidth: 2, r: 3 }}
                  name="En Cours"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;